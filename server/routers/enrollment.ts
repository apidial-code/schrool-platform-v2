import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { courses, enrollments } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { findBestTeacher, assignTeacherToEnrollment } from "../teacherMatching";
import { ENV } from '../_core/env';
import Stripe from 'stripe';
import { sendEnrollmentConfirmationEmail } from '../emailService';
import { generateEnrollmentVerificationToken } from '../routes/enrollmentVerification';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const stripe = new Stripe(ENV.stripeSecretKey, {
  apiVersion: '2024-06-20',
});

export const enrollmentRouter = router({
  // Get all available courses
  getCourses: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    const allCourses = await db
      .select()
      .from(courses)
      .where(eq(courses.isActive, 1));
    
    return allCourses;
  }),

  // Get course by ID
  getCourseById: publicProcedure
    .input(z.object({ courseId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      const course = await db
        .select()
        .from(courses)
        .where(eq(courses.id, input.courseId))
        .limit(1);
      
      return course[0] || null;
    }),

  // Create enrollment (Standard or Elite)
  createEnrollment: protectedProcedure
    .input(
      z.object({
        courseId: z.number(),
        tier: z.enum(["standard", "elite"]),
        preferredDays: z.array(z.string()).optional(),
        preferredTimes: z.array(z.string()).optional(),
        timezone: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Get course details for pricing
      const course = await db
        .select()
        .from(courses)
        .where(eq(courses.id, input.courseId))
        .limit(1);

      if (!course[0]) {
        throw new Error("Course not found");
      }

      const paymentAmount =
        input.tier === "elite"
          ? course[0].elitePrice
          : course[0].standardPrice;

      // Create enrollment
      const [result] = await db.insert(enrollments).values({
        userId: ctx.user.id,
        courseId: input.courseId,
        tier: input.tier,
        status: "pending",
        paymentStatus: "pending",
        paymentType: "upfront", // Default to upfront, will be updated by Stripe checkout
        paymentAmount,
        preferredDays: input.preferredDays
          ? JSON.stringify(input.preferredDays)
          : null,
        preferredTimes: input.preferredTimes
          ? JSON.stringify(input.preferredTimes)
          : null,
        timezone: input.timezone || null,
      });

      const enrollmentId = Number(result.insertId);

      // For Elite tier, automatically assign a teacher
      let teacherAssigned = false;
      let teacherMatchInfo = null;

      if (input.tier === "elite" && input.timezone) {
        try {
          const match = await findBestTeacher({
            courseId: input.courseId,
            preferredDays: input.preferredDays,
            preferredTimes: input.preferredTimes,
            timezone: input.timezone,
          });

          if (match) {
            await assignTeacherToEnrollment(enrollmentId, match.teacherId);
            teacherAssigned = true;
            teacherMatchInfo = {
              teacherId: match.teacherId,
              matchScore: match.matchScore,
              reason: match.reason,
            };
          }
        } catch (error) {
          console.error("Teacher matching failed:", error);
          // Continue without teacher assignment - admin can assign manually
        }
      }

      return {
        success: true,
        message: "Enrollment created successfully",
        enrollmentId,
        teacherAssigned,
        teacherMatchInfo,
      };
    }),

  // Get user's enrollments
  getMyEnrollments: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const userEnrollments = await db
      .select({
        enrollment: enrollments,
        course: courses,
      })
      .from(enrollments)
      .leftJoin(courses, eq(enrollments.courseId, courses.id))
      .where(eq(enrollments.userId, ctx.user.id));

    return userEnrollments;
  }),

  // Get enrollment by ID
  getEnrollmentById: protectedProcedure
    .input(z.object({ enrollmentId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const enrollment = await db
        .select({
          enrollment: enrollments,
          course: courses,
        })
        .from(enrollments)
        .leftJoin(courses, eq(enrollments.courseId, courses.id))
        .where(eq(enrollments.id, input.enrollmentId))
        .limit(1);

      if (!enrollment[0]) {
        throw new Error("Enrollment not found");
      }

      // Check if user owns this enrollment or is admin
      if (
        enrollment[0].enrollment.userId !== ctx.user.id &&
        ctx.user.role !== "admin"
      ) {
        throw new Error("Unauthorized");
      }

      return enrollment[0];
    }),

  // Update enrollment status (admin only)
  updateEnrollmentStatus: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        status: z.enum(["pending", "active", "completed", "cancelled"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized: Admin access required");
      }

      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(enrollments)
        .set({ status: input.status })
        .where(eq(enrollments.id, input.enrollmentId));

      return { success: true };
    }),

  // Update payment status (admin only or payment webhook)
  updatePaymentStatus: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        paymentStatus: z.enum(["pending", "paid", "failed", "refunded"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized: Admin access required");
      }

      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(enrollments)
        .set({ paymentStatus: input.paymentStatus })
        .where(eq(enrollments.id, input.enrollmentId));

      return { success: true };
    }),

  // PUBLIC ENROLLMENT FORM - Create checkout session for new enrollments
  createPublicCheckout: publicProcedure
    .input(
      z.object({
        studentName: z.string().min(1),
        studentAge: z.string().min(1).transform(val => parseInt(val, 10)).refine(val => val >= 5 && val <= 18, 'Age must be between 5 and 18'),
        studentGrade: z.string(),
        parentName: z.string().min(1),
        parentEmail: z.string().email(),
        parentPhone: z.string().min(1),
        addressStreet: z.string().optional(),
        addressCity: z.string().optional(),
        addressState: z.string().optional(),
        addressPostcode: z.string().optional(),
        diagnosticTestScore: z.number().optional().nullable(),
        suggestedEnrollmentDate: z.string().optional(),
        paymentType: z.enum(['upfront', 'payment_plan']),
        courseId: z.number(),
        tier: z.enum(['standard', 'elite']),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Get course details
      const course = await db
        .select()
        .from(courses)
        .where(eq(courses.id, input.courseId))
        .limit(1);

      if (!course[0]) {
        throw new Error('Course not found');
      }

      // Calculate pricing
      const isUpfront = input.paymentType === 'upfront';
      const basePrice = typeof course[0].standardPrice === 'string' ? parseFloat(course[0].standardPrice) : course[0].standardPrice;
      const elitePrice = typeof course[0].elitePrice === 'string' ? parseFloat(course[0].elitePrice) : course[0].elitePrice;
      const tierPrice = input.tier === 'standard' ? basePrice : elitePrice;
      const totalAmount = isUpfront ? tierPrice : tierPrice + 121; // Add $121 for payment plan
      const depositAmount = isUpfront ? totalAmount : Math.round(totalAmount * 0.3 * 100) / 100;
      const monthlyAmount = isUpfront ? 0 : Math.round(((totalAmount - depositAmount) / 5) * 100) / 100;

      // Create enrollment record (pending payment)
      const [result] = await db.insert(enrollments).values({
        userId: null, // No user account yet
        courseId: input.courseId,
        studentName: input.studentName,
        studentAge: input.studentAge,
        studentGrade: input.studentGrade,
        parentName: input.parentName,
        parentEmail: input.parentEmail,
        parentPhone: input.parentPhone,
        addressStreet: input.addressStreet || null,
        addressCity: input.addressCity || null,
        addressState: input.addressState || null,
        addressPostcode: input.addressPostcode || null,
        diagnosticTestScore: input.diagnosticTestScore || null,
        suggestedEnrollmentDate: input.suggestedEnrollmentDate || null,
        termsAccepted: true,
        tier: input.tier,
        status: 'pending',
        paymentStatus: 'pending',
        paymentType: input.paymentType,
        paymentAmount: totalAmount.toString(),
        depositAmount: depositAmount.toString(),
        monthlyAmount: monthlyAmount.toString(),
        installmentsTotal: isUpfront ? 0 : 5,
        installmentsPaid: 0,
      });

      const enrollmentId = Number(result.insertId);

      // Create Stripe customer
      const customer = await stripe.customers.create({
        email: input.parentEmail,
        name: input.parentName,
        metadata: {
          enrollmentId: enrollmentId.toString(),
          studentName: input.studentName,
          parentName: input.parentName,
        },
      });

      // Update enrollment with Stripe customer ID
      await db.update(enrollments)
        .set({ stripeCustomerId: customer.id })
        .where(eq(enrollments.id, enrollmentId));

      // Create Stripe checkout session
      const origin = (ctx.req.headers.origin as string) || 'http://localhost:3000';
      
      console.log('[Stripe] Creating checkout session for enrollment:', enrollmentId);
      console.log('[Stripe] Origin:', origin);
      console.log('[Stripe] Amount:', totalAmount, 'AUD');
      
      if (isUpfront) {
        // One-time payment
        try {
          console.log('[Stripe] Creating one-time payment session...');
          const session = await stripe.checkout.sessions.create({
            customer: customer.id,
            mode: 'payment',
            line_items: [
              {
                price_data: {
                  currency: 'aud',
                  product_data: {
                    name: `SCHROOL ${input.tier === 'standard' ? 'Standard' : 'Elite'} Course - Year 5/6`,
                    description: '24 lessons, self-paced learning, 12-month access',
                  },
                  unit_amount: Math.round(totalAmount * 100), // Convert to cents
                },
                quantity: 1,
              },
            ],
            success_url: `${origin}/enrollment/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/enroll`,
            metadata: {
              enrollmentId: enrollmentId.toString(),
              paymentType: 'upfront',
            },
          });

          console.log('[Stripe] Checkout session created successfully:', session.id);
          if (!session.url) {
            throw new Error('Stripe session URL is missing');
          }
          return { url: session.url };
        } catch (error) {
          console.error('[Stripe] Error creating checkout session:', error);
          throw error;
        }
      } else {
        // Payment plan (subscription)
        try {
          console.log('[Stripe] Creating payment plan subscription...');
          console.log('[Stripe] Deposit amount:', depositAmount, 'Monthly:', monthlyAmount);
          
          // Create Stripe product and price for payment plan
          const product = await stripe.products.create({
            name: `SCHROOL ${input.tier === 'standard' ? 'Standard' : 'Elite'} Course - Payment Plan`,
            description: '30% deposit + 5 monthly payments',
          });

          const price = await stripe.prices.create({
            product: product.id,
            currency: 'aud',
            unit_amount: Math.round(monthlyAmount * 100),
            recurring: {
              interval: 'month',
              interval_count: 1,
            },
          });

          const session = await stripe.checkout.sessions.create({
            customer: customer.id,
            mode: 'subscription',
            line_items: [
              {
                price: price.id,
                quantity: 1,
              },
            ],
            subscription_data: {
              metadata: {
                enrollmentId: enrollmentId.toString(),
                installmentsTotal: '5',
              },
            },
            success_url: `${origin}/enrollment/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/enroll`,
            metadata: {
              enrollmentId: enrollmentId.toString(),
              paymentType: 'payment_plan',
              depositAmount: depositAmount.toString(),
            },
          });

          console.log('[Stripe] Payment plan session created successfully:', session.id);
          if (!session.url) {
            throw new Error('Stripe session URL is missing');
          }

          // Update enrollment with subscription ID
          await db.update(enrollments)
            .set({ stripeSubscriptionId: session.subscription as string })
            .where(eq(enrollments.id, enrollmentId));

          return { url: session.url };
        } catch (error) {
          console.error('[Stripe] Error creating payment plan session:', error);
          throw error;
        }
      }
    }),

  // Get enrollment details after successful payment
  getEnrollmentBySessionId: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      const session = await stripe.checkout.sessions.retrieve(input.sessionId);
      
      console.log('[Success Page] Session ID:', input.sessionId);
      console.log('[Success Page] Payment Intent:', session.payment_intent);
      console.log('[Success Page] Subscription:', session.subscription);
      console.log('[Success Page] Customer:', session.customer);
      
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Query enrollment by Stripe payment intent or subscription ID
      let enrollment;
      
      if (session.payment_intent) {
        // For upfront payments and payment plan deposits
        console.log('[Success Page] Querying by payment intent:', session.payment_intent);
        const result = await db
          .select()
          .from(enrollments)
          .where(eq(enrollments.stripePaymentIntentId, session.payment_intent as string))
          .limit(1);
        enrollment = result[0];
        console.log('[Success Page] Found enrollment:', enrollment?.id);
      } else if (session.subscription) {
        // For payment plans (fallback)
        console.log('[Success Page] Querying by subscription:', session.subscription);
        const result = await db
          .select()
          .from(enrollments)
          .where(eq(enrollments.stripeSubscriptionId, session.subscription as string))
          .limit(1);
        enrollment = result[0];
        console.log('[Success Page] Found enrollment:', enrollment?.id);
      }

      if (!enrollment) {
        console.error('[Success Page] Enrollment not found for session:', input.sessionId);
        throw new Error('Enrollment not found');
      }

      // Generate verification token and send confirmation email if not already done
      if (!enrollment.verificationToken) {
        try {
          console.log('[Success Page] Generating verification token for enrollment:', enrollment.id);
          const verificationToken = await generateEnrollmentVerificationToken(
            enrollment.id,
            enrollment.parentEmail,
            enrollment.studentName
          );

          // Save verification token to database
          await db
            .update(enrollments)
            .set({ verificationToken })
            .where(eq(enrollments.id, enrollment.id));

          console.log('[Success Page] Verification token generated and saved');

          // Send confirmation email with verification link
          console.log('[Success Page] Sending enrollment confirmation email to:', enrollment.parentEmail);
          const emailResult = await sendEnrollmentConfirmationEmail({
            parentEmail: enrollment.parentEmail,
            parentName: enrollment.parentName,
            studentName: enrollment.studentName,
            studentGrade: enrollment.studentGrade || 'Not specified',
            courseName: `SCHROOL ${enrollment.tier === 'standard' ? 'Standard' : 'Elite'} Course`,
            verificationToken,
            tier: enrollment.tier as 'standard' | 'elite',
          });

          if (emailResult.success) {
            console.log('[Success Page] Confirmation email sent successfully');
          } else {
            console.error('[Success Page] Failed to send confirmation email:', emailResult.error);
          }
        } catch (error: any) {
          console.error('[Success Page] Error sending confirmation email:', error);
        }
      }

      return enrollment;
    }),

  // Create Elite enrollment with tutor assignment and 48 sessions
  createEliteEnrollment: publicProcedure
    .input(z.object({
      enrollmentId: z.number(),
      teacherId: z.number(),
      preferredDays: z.array(z.string()), // ["Tuesday", "Friday"]
      preferredTime: z.string(), // "16:00"
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      try {
        // Get enrollment
        const enrollment = await db.query.enrollments.findFirst({
          where: eq(enrollments.id, input.enrollmentId),
        });

        if (!enrollment) {
          throw new Error(`Enrollment ${input.enrollmentId} not found`);
        }

        // Import helper function
        const { calculateFirstSessionDate, generateTutorSessions } = await import('../eliteEnrollmentHelper');

        // Calculate first session date (5th weekday from enrollment)
        const firstSessionDate = calculateFirstSessionDate(
          enrollment.enrolledAt || new Date(),
          input.preferredDays
        );

        console.log('[Elite Enrollment] First session date calculated:', firstSessionDate);
        console.log('[Elite Enrollment] Preferred days:', input.preferredDays);
        console.log('[Elite Enrollment] Preferred time:', input.preferredTime);

        // Generate 48 sessions
        const sessionsList = generateTutorSessions(
          firstSessionDate,
          input.preferredDays,
          input.preferredTime,
          48
        );

        console.log('[Elite Enrollment] Generated', sessionsList.length, 'sessions');

        // Import zoomSessions table
        const { zoomSessions } = await import('../../drizzle/schema');

        // Create zoom sessions in database
        for (const session of sessionsList) {
          await db.insert(zoomSessions).values({
            enrollmentId: input.enrollmentId,
            studentId: enrollment.userId || 0,
            teacherId: input.teacherId,
            sessionNumber: session.sessionNumber,
            scheduledAt: session.scheduledAt,
            duration: 60,
            status: 'scheduled',
          });
        }

        // Update enrollment with teacher assignment
        await db
          .update(enrollments)
          .set({
            assignedTeacherId: input.teacherId,
            preferredDays: JSON.stringify(input.preferredDays),
            preferredTimes: JSON.stringify([input.preferredTime]),
            status: 'active',
          })
          .where(eq(enrollments.id, input.enrollmentId));

        console.log('[Elite Enrollment] Elite enrollment created successfully');
        console.log('[Elite Enrollment] Teacher ID:', input.teacherId);
        console.log('[Elite Enrollment] Sessions created:', sessionsList.length);

        return {
          success: true,
          enrollmentId: input.enrollmentId,
          teacherId: input.teacherId,
          firstSessionDate,
          sessionCount: sessionsList.length,
          sessions: sessionsList.slice(0, 5), // Return first 5 sessions as preview
        };
      } catch (error) {
        console.error('[Elite Enrollment] Error:', error);
        throw error;
      }
    }),
});
