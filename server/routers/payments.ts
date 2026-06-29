import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import {
  createCheckoutSession,
  createPaymentPlanSubscription,
  getPaymentHistory,
} from "../_core/stripePayment";
import {
  generateInvoicePDF,
  generateInvoiceNumber,
  calculateDueDate,
  formatCurrency,
} from "../_core/invoiceGeneration";
import { storagePut } from "../storage";
import { getDb } from "../db";
import { enrollments, courses, users } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export const paymentsRouter = router({
  /**
   * Create checkout session for enrollment payment
   */
  createCheckoutSession: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        courseTitle: z.string(),
        amount: z.number(), // in cents
        paymentType: z.enum(["upfront", "payment_plan"]),
        successUrl: z.string(),
        cancelUrl: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "User not authenticated",
          });
        }

        // Verify enrollment belongs to user
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        const enrollment = await db.query.enrollments.findFirst({
          where: eq(enrollments.id, input.enrollmentId),
        });

        if (!enrollment || enrollment.userId !== ctx.user.id) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Enrollment not found or access denied",
          });
        }

        // Create checkout session
        const checkoutUrl = await createCheckoutSession({
          enrollmentId: input.enrollmentId,
          userId: ctx.user.id,
          courseTitle: input.courseTitle,
          amount: input.amount,
          paymentType: input.paymentType,
          successUrl: input.successUrl,
          cancelUrl: input.cancelUrl,
        });

        return {
          success: true,
          checkoutUrl,
        };
      } catch (error) {
        console.error("[Payments] Checkout session creation error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to create checkout session",
        });
      }
    }),

  /**
   * Create payment plan subscription
   */
  createPaymentPlanSubscription: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        courseTitle: z.string(),
        amount: z.number(), // Deposit amount in cents
        monthlyAmount: z.number(), // Monthly installment in cents
        installments: z.number(),
        successUrl: z.string(),
        cancelUrl: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "User not authenticated",
          });
        }

        // Verify enrollment belongs to user
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        const enrollment = await db.query.enrollments.findFirst({
          where: eq(enrollments.id, input.enrollmentId),
        });

        if (!enrollment || enrollment.userId !== ctx.user.id) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Enrollment not found or access denied",
          });
        }

        // Create payment plan subscription
        const checkoutUrl = await createPaymentPlanSubscription({
          enrollmentId: input.enrollmentId,
          userId: ctx.user.id,
          courseTitle: input.courseTitle,
          amount: input.amount,
          monthlyAmount: input.monthlyAmount,
          installments: input.installments,
          paymentType: "payment_plan",
          successUrl: input.successUrl,
          cancelUrl: input.cancelUrl,
        });

        return {
          success: true,
          checkoutUrl,
        };
      } catch (error) {
        console.error("[Payments] Payment plan creation error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to create payment plan",
        });
      }
    }),

  /**
   * Get payment history for an enrollment
   */
  getPaymentHistory: protectedProcedure
    .input(z.object({ enrollmentId: z.number() }))
    .query(async ({ input, ctx }) => {
      try {
        if (!ctx.user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "User not authenticated",
          });
        }

        // Verify enrollment belongs to user
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        const enrollment = await db.query.enrollments.findFirst({
          where: eq(enrollments.id, input.enrollmentId),
        });

        if (!enrollment || enrollment.userId !== ctx.user.id) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Enrollment not found or access denied",
          });
        }

        // Get payment history from Stripe
        const payments = await getPaymentHistory(input.enrollmentId);

        return {
          enrollmentId: input.enrollmentId,
          paymentStatus: enrollment.paymentStatus,
          paymentType: enrollment.paymentType,
          paymentAmount: enrollment.paymentAmount,
          installmentsPaid: enrollment.installmentsPaid || 0,
          installmentsTotal: enrollment.installmentsTotal || 0,
          payments: payments.map((p) => ({
            id: p.id,
            amount: p.amount,
            currency: p.currency,
            status: p.status,
            created: new Date(p.created * 1000),
            receiptUrl: p.receipt_url,
          })),
        };
      } catch (error) {
        console.error("[Payments] Payment history retrieval error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to retrieve payment history",
        });
      }
    }),

  /**
   * Generate and download invoice PDF
   */
  generateInvoice: protectedProcedure
    .input(z.object({ enrollmentId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "User not authenticated",
          });
        }

        // Verify enrollment belongs to user
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        const enrollment = await db.query.enrollments.findFirst({
          where: eq(enrollments.id, input.enrollmentId),
        });

        if (!enrollment || enrollment.userId !== ctx.user.id) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Enrollment not found or access denied",
          });
        }

        // Generate invoice
        const invoiceNumber = generateInvoiceNumber();
        const invoiceDate = new Date();
        const dueDate = calculateDueDate(invoiceDate);

        const pdfBuffer = await generateInvoicePDF({
          enrollmentId: input.enrollmentId,
          invoiceNumber,
          invoiceDate,
          dueDate,
          amount: parseInt(enrollment.paymentAmount.toString()) * 100,
          description: `SCHROOL ${enrollment.tier.toUpperCase()} Enrollment`,
        });

        // Upload to S3
        const invoiceKey = `invoices/${input.enrollmentId}-${invoiceNumber}.pdf`;
        const { url } = await storagePut(
          invoiceKey,
          pdfBuffer,
          "application/pdf"
        );

        return {
          success: true,
          invoiceNumber,
          invoiceUrl: url,
          invoiceDate: invoiceDate.toISOString(),
          dueDate: dueDate.toISOString(),
          amount: formatCurrency(
            parseInt(enrollment.paymentAmount.toString()) * 100
          ),
        };
      } catch (error) {
        console.error("[Payments] Invoice generation error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to generate invoice",
        });
      }
    }),

  /**
   * Get enrollment payment details
   */
  getEnrollmentPaymentDetails: protectedProcedure
    .input(z.object({ enrollmentId: z.number() }))
    .query(async ({ input, ctx }) => {
      try {
        if (!ctx.user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "User not authenticated",
          });
        }

        // Verify enrollment belongs to user
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        const enrollment = await db.query.enrollments.findFirst({
          where: eq(enrollments.id, input.enrollmentId),
        });

        if (!enrollment || enrollment.userId !== ctx.user.id) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Enrollment not found or access denied",
          });
        }

        // Get course details
        const course = await db.query.courses.findFirst({
          where: eq(courses.id, enrollment.courseId),
        });

        return {
          enrollmentId: input.enrollmentId,
          courseTitle: course?.yearLevel ? `Year ${course.yearLevel} Mathematics` : "Course",
          tier: enrollment.tier,
          paymentType: enrollment.paymentType,
          paymentStatus: enrollment.paymentStatus,
          paymentAmount: formatCurrency(
            parseInt(enrollment.paymentAmount.toString()) * 100
          ),
          depositAmount: enrollment.depositAmount
            ? formatCurrency(parseInt(enrollment.depositAmount.toString()) * 100)
            : null,
          monthlyAmount: enrollment.monthlyAmount
            ? formatCurrency(parseInt(enrollment.monthlyAmount.toString()) * 100)
            : null,
          installmentsPaid: enrollment.installmentsPaid || 0,
          installmentsTotal: enrollment.installmentsTotal || 0,
          enrolledAt: enrollment.enrolledAt,
          startDate: enrollment.startDate,
          endDate: enrollment.endDate,
        };
      } catch (error) {
        console.error("[Payments] Payment details retrieval error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to retrieve payment details",
        });
      }
    }),
});
