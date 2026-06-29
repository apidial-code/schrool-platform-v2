import type { Request, Response } from 'express';
import Stripe from 'stripe';
import { ENV } from '../_core/env';
import { 
  getUserByEmail, 
  createUser, 
  getTeachers,
  createEnrollment,
  getEnrollmentByStripeSubscription,
  updateEnrollment,
  getDb,
  generateMagicLinkToken
} from '../db';
import { createBulkZoomSessions } from '../_core/zoomScheduling';
import { zoomSessions, courses, emailCampaigns, emailSequences, emailQueue } from '../../drizzle/schema';
import { eq, and } from 'drizzle-orm';
import { sendMagicLinkEmail, sendWelcomeEmail } from '../emailService';

const stripe = new Stripe(ENV.stripeSecretKey, {
  apiVersion: '2025-12-15.clover',
});

/**
 * Stripe webhook handler
 * Handles payment success events and creates user accounts + enrollments
 */
export async function handleStripeWebhook(req: Request, res: Response) {
  const sig = req.headers['stripe-signature'];

  if (!sig) {
    console.error('[Webhook] Missing stripe-signature header');
    return res.status(400).json({ error: 'Missing signature' });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      ENV.stripeWebhookSecret
    );
  } catch (err: any) {
    console.error('[Webhook] Signature verification failed:', err.message);
    return res.status(400).json({ error: `Webhook signature verification failed: ${err.message}` });
  }

  console.log(`[Webhook] Received event: ${event.type} (${event.id})`);

  // CRITICAL: Handle test events
  if (event.id.startsWith('evt_test_')) {
    console.log('[Webhook] Test event detected, returning verification response');
    return res.json({
      verified: true,
    });
  }

  // Handle different event types
  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
        break;

      case 'invoice.paid':
        await handleInvoicePaid(event.data.object as Stripe.Invoice);
        break;

      case 'invoice.payment_failed':
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
        break;

      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
        break;

      default:
        console.log(`[Webhook] Unhandled event type: ${event.type}`);
    }

    return res.json({ received: true });
  } catch (error: any) {
    console.error(`[Webhook] Error processing ${event.type}:`, error);
    return res.status(500).json({ error: error.message });
  }
}

/**
 * Handle successful checkout session
 * Creates user accounts and enrollment records
 */
async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  console.log('[Webhook] Processing checkout.session.completed:', session.id);

  // Extract metadata
  const {
    studentName,
    studentEmail,
    studentAge, // Extract student age
    parentName,
    parentEmail,
    parentPhone, // Extract parent phone
    yearLevel,
    tier,
    paymentMethod,
  } = session.metadata || {};

  if (!studentName || !studentEmail || !studentAge || !parentName || !parentEmail || !parentPhone || !yearLevel || !tier || !paymentMethod) {
    console.error('[Webhook] Missing required metadata:', session.metadata);
    throw new Error('Missing required metadata in checkout session');
  }

  // Check if student user already exists
  let studentUser = await getUserByEmail(studentEmail);

  // Create student account if does not exist
  if (!studentUser) {
    console.log('[Webhook] Creating new student account:', studentEmail);
    
    // Generate temporary password (user should reset on first login)
    const tempPassword = Math.random().toString(36).slice(-12);

    studentUser = await createUser({
      email: studentEmail,
      name: studentName,
      role: 'student',
      openId: `student_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    });

    // TODO: Send welcome email with login instructions
    console.log(`[Webhook] Student account created. Temp password: ${tempPassword}`);
  }

  // Check if parent user already exists
  let parentUser = await getUserByEmail(parentEmail);

  // Create parent account if does not exist
  if (!parentUser) {
    console.log('[Webhook] Creating new parent account:', parentEmail);
    
    const tempPassword = Math.random().toString(36).slice(-12);

    parentUser = await createUser({
      email: parentEmail,
      name: parentName,
      role: 'parent',
      openId: `parent_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    });

    console.log(`[Webhook] Parent account created. Temp password: ${tempPassword}`);
  }

  // Verify both users exist
  if (!studentUser || !parentUser) {
    throw new Error('Failed to create or find user accounts');
  }

  // For payment plans, create subscription for 4 monthly payments
  let subscriptionId: string | null = null;
  
  if (paymentMethod === 'payment_plan') {
    const monthlyPriceId = session.metadata?.monthlyPriceId;
    
    if (!monthlyPriceId) {
      throw new Error('Missing monthlyPriceId in session metadata for payment plan');
    }
    
    console.log('[Webhook] Creating subscription for 4 monthly payments');
    
    // Create or retrieve customer
    let customerId = session.customer as string;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: parentEmail,
        name: parentName,
        metadata: {
          studentName,
          studentEmail,
        },
      });
      customerId = customer.id;
    }
    
    // Create subscription starting next month
    const subscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [{ price: monthlyPriceId }],
      metadata: {
        ...session.metadata,
        enrollmentType: 'payment_plan',
      },
      // Start billing next month
      billing_cycle_anchor: Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60),
      // Cancel after 4 payments
      cancel_at: Math.floor(Date.now() / 1000) + (5 * 30 * 24 * 60 * 60),
    });
    
    subscriptionId = subscription.id;
    console.log('[Webhook] Subscription created:', subscriptionId);
  }
  
  // Map year level string to course ID
  console.log('[Webhook] Looking up course ID for year level:', yearLevel);
  const { getCourseIdByYearLevel } = await import('../db');
  const courseId = await getCourseIdByYearLevel(yearLevel);
  
  if (!courseId) {
    console.error('[Webhook] Could not find course for year level:', yearLevel);
    throw new Error(`Invalid year level: ${yearLevel}`);
  }
  
  console.log('[Webhook] Found course ID:', courseId);
  
  // Create enrollment record
  console.log('[Webhook] Creating enrollment record');
  
  const enrollment = await createEnrollment({
    userId: studentUser.id, // Student user ID
    courseId: courseId, // Use mapped course ID (integer)
    studentName: studentName,
    studentAge: parseInt(studentAge), // Add student age (convert to number)
    parentName: parentName,
    parentEmail: parentEmail,
    parentPhone: parentPhone, // Add parent phone from metadata
    tier: tier as 'standard' | 'elite',
    paymentType: paymentMethod as 'upfront' | 'payment_plan',
    paymentStatus: paymentMethod === 'upfront' ? 'paid' : 'pending',
    status: 'active',
    paymentAmount: session.amount_total ? String(session.amount_total / 100) : '0',
    stripeCustomerId: session.customer as string,
    stripeSubscriptionId: subscriptionId,
    stripePaymentIntentId: session.payment_intent as string | null,
    enrolledAt: new Date(),
  });

  console.log('[Webhook] Enrollment created:', enrollment.id);

  // Assign teacher for Elite tier
  if (tier === 'elite') {
    const teachers = await getTeachers();

    if (teachers.length > 0) {
      // Simple round-robin assignment (TODO: implement intelligent matching)
      const assignedTeacher = teachers[0];
      
      await updateEnrollment(enrollment.id, {
        assignedTeacherId: assignedTeacher.id,
        updatedAt: new Date(),
      });
      
      console.log(`[Webhook] Assigned teacher ${assignedTeacher.name} to enrollment ${enrollment.id}`);
      
      // Generate 48 Zoom sessions (24 weeks × 2 sessions/week)
      await generateZoomSessions({
        enrollmentId: enrollment.id,
        studentId: studentUser.id,
        teacherId: assignedTeacher.id,
        studentEmail,
        teacherEmail: assignedTeacher.email || '',
        preferredDays: session.metadata?.preferred_days?.split(',') || ['Tuesday', 'Friday'],
      });
      
      // TODO: Send notification to teacher about new student
      // TODO: Send notification to student/parent about assigned teacher
    } else {
      console.warn('[Webhook] No teachers available for assignment');
    }
  }

  // Generate and send magic links to student and parent
  console.log('[Webhook] Generating magic links for student and parent');
  
  // Generate magic link for student
  const studentToken = await generateMagicLinkToken(studentUser.id, 'student');
  if (studentToken) {
    await sendMagicLinkEmail({
      email: studentEmail,
      name: studentName,
      token: studentToken,
      userType: 'student',
    });
    console.log(`[Webhook] Magic link sent to student: ${studentEmail}`);
  }
  
  // Generate magic link for parent
  const parentToken = await generateMagicLinkToken(parentUser.id, 'parent');
  if (parentToken) {
    await sendMagicLinkEmail({
      email: parentEmail,
      name: parentName,
      token: parentToken,
      userType: 'parent',
    });
    console.log(`[Webhook] Magic link sent to parent: ${parentEmail}`);
  }
  
  // Send welcome emails
  const course = await getDb().then(db => 
    db?.select().from(courses).where(eq(courses.id, courseId)).limit(1)
  );
  const courseName = course?.[0]?.yearLevel ? `Year ${course[0].yearLevel} Mathematics` : `Year ${yearLevel} Mathematics`;
  
  await sendWelcomeEmail({
    email: studentEmail,
    name: studentName,
    tier: tier as 'standard' | 'elite',
    courseName,
  });
  
  await sendWelcomeEmail({
    email: parentEmail,
    name: parentName,
    tier: tier as 'standard' | 'elite',
    courseName,
  });
  
  console.log('[Webhook] Confirmation emails sent to student and parent');
  
  // Trigger 7-email onboarding sequence
  console.log('[Webhook] Triggering enrollment email sequence');
  try {
    const db = await getDb();
    if (db) {
      // Get enrollment campaign
      const campaign = await db
        .select()
        .from(emailCampaigns)
        .where(eq(emailCampaigns.triggerEvent, 'enrollment_completed'))
        .limit(1);

      if (campaign.length > 0) {
        // Get all sequences for this campaign
        const sequences = await db
          .select()
          .from(emailSequences)
          .where(
            and(
              eq(emailSequences.campaignId, campaign[0].id),
              eq(emailSequences.enabled, 1)
            )
          )
          .orderBy(emailSequences.sequenceOrder);

        // Queue all emails
        const now = new Date();
        let queuedCount = 0;

        for (const sequence of sequences) {
          const sendAt = new Date(now);
          sendAt.setDate(sendAt.getDate() + sequence.delayDays);
          sendAt.setHours(9, 0, 0, 0);

          // Personalize email content
          let subject = sequence.subject
            .replace(/\{\{studentName\}\}/g, studentName)
            .replace(/\{\{parentName\}\}/g, parentName);

          let bodyHtml = sequence.bodyHtml
            .replace(/\{\{studentName\}\}/g, studentName)
            .replace(/\{\{parentName\}\}/g, parentName)
            .replace(/\{\{preferredDays\}\}/g, session.metadata?.preferred_days || 'TBD')
            .replace(/\{\{nextSessionDate\}\}/g, session.metadata?.next_session_date || 'TBD');

          let bodyText = sequence.bodyText
            .replace(/\{\{studentName\}\}/g, studentName)
            .replace(/\{\{parentName\}\}/g, parentName)
            .replace(/\{\{preferredDays\}\}/g, session.metadata?.preferred_days || 'TBD')
            .replace(/\{\{nextSessionDate\}\}/g, session.metadata?.next_session_date || 'TBD');

          // Insert into email queue
          await db.insert(emailQueue).values({
            sequenceId: sequence.id,
            recipientId: studentUser.id,
            recipientEmail: parentEmail,
            recipientName: parentName,
            subject,
            bodyHtml,
            bodyText,
            scheduledFor: sendAt,
            status: 'pending',
            metadata: JSON.stringify({
              enrollmentId: enrollment.id,
              studentId: studentUser.id,
              studentName: studentName,
              type: 'enrollment',
            }),
          });

          queuedCount++;
        }

        console.log(`[Webhook] Email sequence triggered: ${queuedCount} emails queued`);
      } else {
        console.warn('[Webhook] No enrollment campaign found');
      }
    }
  } catch (emailError) {
    console.error('[Webhook] Error triggering email sequence:', emailError);
  }
  
  console.log('[Webhook] Checkout session processing complete');
}

/**
 * Handle successful invoice payment (for payment plans)
 */
async function handleInvoicePaid(invoice: Stripe.Invoice) {
  console.log('[Webhook] Processing invoice.paid:', invoice.id);

  // Update enrollment payment status
  const subscriptionId = typeof (invoice as any).subscription === 'string' 
    ? (invoice as any).subscription 
    : (invoice as any).subscription?.id;
  
  if (subscriptionId) {
    const enrollment = await getEnrollmentByStripeSubscription(subscriptionId);

    if (enrollment) {
      // Increment installments paid
      const newInstallmentsPaid = (enrollment.installmentsPaid || 0) + 1;
      
      await updateEnrollment(enrollment.id, {
        installmentsPaid: newInstallmentsPaid,
        paymentStatus: newInstallmentsPaid >= (enrollment.installmentsTotal || 0) ? 'paid' : 'pending',
        updatedAt: new Date(),
      });

      console.log(`[Webhook] Updated enrollment ${enrollment.id}: ${newInstallmentsPaid}/${enrollment.installmentsTotal} installments paid`);
    }
  }
}

/**
 * Handle failed invoice payment
 */
async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  console.log('[Webhook] Processing invoice.payment_failed:', invoice.id);

  // Update enrollment status to payment_failed
  const subscriptionId = typeof (invoice as any).subscription === 'string' 
    ? (invoice as any).subscription 
    : (invoice as any).subscription?.id;
  
  if (subscriptionId) {
    const enrollment = await getEnrollmentByStripeSubscription(subscriptionId);

    if (enrollment) {
      await updateEnrollment(enrollment.id, {
        paymentStatus: 'failed',
        updatedAt: new Date(),
      });

      console.log(`[Webhook] Marked enrollment ${enrollment.id} payment as failed`);

      // TODO: Send payment failure notification to parent
    }
  }
}

/**
 * Handle subscription cancellation/deletion
 */
async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  console.log('[Webhook] Processing customer.subscription.deleted:', subscription.id);

  // Update enrollment status to cancelled
  const enrollment = await getEnrollmentByStripeSubscription(subscription.id);

  if (enrollment) {
    await updateEnrollment(enrollment.id, {
      status: 'cancelled',
      updatedAt: new Date(),
    });

    console.log(`[Webhook] Marked enrollment ${enrollment.id} as cancelled`);

    // TODO: Send cancellation notification
  }
}

/**
 * Generate 8 Zoom sessions initially for Elite enrollment
 * Uses a rolling window approach: as each session is completed, a new one is generated
 * Sessions scheduled on preferred days (e.g., Tuesday & Friday) at 4:00 PM
 * First session starts on the 5th weekday from enrollment date
 * Total of 48 sessions will be generated over time (24 weeks × 2 sessions/week)
 */
async function generateZoomSessions(params: {
  enrollmentId: number;
  studentId: number;
  teacherId: number;
  studentEmail: string;
  teacherEmail: string;
  preferredDays: string[];
}) {
  const { enrollmentId, studentId, teacherId, studentEmail, teacherEmail, preferredDays } = params;
  
  console.log('[Webhook] Generating initial 8 Zoom sessions for enrollment:', enrollmentId);
  console.log('[Webhook] Preferred days:', preferredDays);
  console.log('[Webhook] Additional sessions will be generated as sessions are completed (rolling window approach)');

  // Map day names to day numbers (0 = Sunday, 1 = Monday, etc.)
  const dayMap: Record<string, number> = {
    'Sunday': 0,
    'Monday': 1,
    'Tuesday': 2,
    'Wednesday': 3,
    'Thursday': 4,
    'Friday': 5,
    'Saturday': 6,
  };

  // Get day numbers for preferred days
  const day1 = dayMap[preferredDays[0]] ?? 2; // Default to Tuesday
  const day2 = dayMap[preferredDays[1]] ?? 5; // Default to Friday

  // Calculate first session date: 1 week from enrollment date
  const today = new Date();
  let firstSessionDate = new Date(today);
  firstSessionDate.setDate(firstSessionDate.getDate() + 7); // Start 1 week from now

  // Find the first occurrence of day1 on or after 1 week from now
  while (firstSessionDate.getDay() !== day1) {
    firstSessionDate.setDate(firstSessionDate.getDate() + 1);
  }

  const sessions = [];

  // Generate ONLY 8 sessions initially (rolling window approach)
  // This provides 4 weeks of sessions in advance (2 sessions per week)
  for (let week = 0; week < 4; week++) {
    // Session 1 (first preferred day)
    const session1Date = new Date(firstSessionDate);
    session1Date.setDate(firstSessionDate.getDate() + (week * 7));
    session1Date.setHours(16, 0, 0, 0); // 4:00 PM

    sessions.push({
      enrollmentId,
      studentId,
      teacherId,
      sessionNumber: (week * 2) + 1,
      scheduledAt: session1Date,
      duration: 60,
      zoomMeetingId: null,
      zoomLink: `https://zoom.us/j/demo-${enrollmentId}-${(week * 2) + 1}`, // Placeholder
      zoomPassword: null,
      status: 'scheduled' as const,
      completedAt: null,
      cancelledAt: null,
      cancellationReason: null,
      createdAt: new Date(),
    });

    // Session 2 (second preferred day)
    const session2Date = new Date(firstSessionDate);
    session2Date.setDate(firstSessionDate.getDate() + (week * 7) + (day2 - day1));
    session2Date.setHours(16, 0, 0, 0); // 4:00 PM

    sessions.push({
      enrollmentId,
      studentId,
      teacherId,
      sessionNumber: (week * 2) + 2,
      scheduledAt: session2Date,
      duration: 60,
      zoomMeetingId: null,
      zoomLink: `https://zoom.us/j/demo-${enrollmentId}-${(week * 2) + 2}`, // Placeholder
      zoomPassword: null,
      status: 'scheduled' as const,
      completedAt: null,
      cancelledAt: null,
      cancellationReason: null,
      createdAt: new Date(),
    });
  }

  // Insert initial 8 sessions into database
  const db = await getDb();
  if (!db) {
    throw new Error('Database not available');
  }
  await db.insert(zoomSessions).values(sessions);

  console.log(`[Webhook] Created ${sessions.length} initial Zoom sessions for enrollment ${enrollmentId}`);
  console.log('[Webhook] First session:', sessions[0].scheduledAt.toISOString());
  console.log('[Webhook] Last session:', sessions[sessions.length - 1].scheduledAt.toISOString());
  console.log('[Webhook] Session schedule:', sessions.map(s => `Session ${s.sessionNumber}: ${s.scheduledAt.toISOString()}`));
  console.log('[Webhook] Rolling window: Additional sessions will be auto-generated when sessions are completed');

  // Create actual Zoom meetings via Zoom API
  try {
    console.log('[Webhook] Creating real Zoom meetings for 8 sessions...');
    const sessionIds = await createBulkZoomSessions(
      enrollmentId,
      studentId,
      teacherId,
      sessions[0].scheduledAt,
      8,
      'UTC'
    );
    console.log(`[Webhook] Successfully created ${sessionIds.length} real Zoom meetings`);
  } catch (error) {
    console.error('[Webhook] Failed to create Zoom meetings:', error);
    // Don't fail the entire enrollment if Zoom creation fails
    // Sessions will still be created with placeholder links
  }
  
  // TODO: Send calendar invites to student, parent, and teacher
  // TODO: Implement session completion handler to generate next session
}

/**
 * Generate the next session in the rolling window when a session is completed
 * This maintains the rolling window of 8 sessions
 * Called when a session status changes to 'completed'
 */
export async function generateNextSessionInWindow(enrollmentId: number) {
  console.log('[Webhook] Generating next session for rolling window, enrollment:', enrollmentId);
  
  try {
    const db = await getDb();
    if (!db) {
      throw new Error('Database not available');
    }

    // Get enrollment details from database
    const { enrollments } = await import('../../drizzle/schema');
    const enrollmentRecords = await db.select().from(enrollments).where(eq(enrollments.id, enrollmentId));
    const enrollment = enrollmentRecords[0];
    
    if (!enrollment) {
      console.error('[Webhook] Enrollment not found:', enrollmentId);
      return;
    }

    // Count total sessions created for this enrollment
    const allSessions = await db.select().from(zoomSessions).where(eq(zoomSessions.enrollmentId, enrollmentId)).orderBy(zoomSessions.scheduledAt);
    const totalSessionsCreated = allSessions.length;
    
    // Do not generate more than 48 sessions total
    if (totalSessionsCreated >= 48) {
      console.log('[Webhook] All 48 sessions have been generated for enrollment:', enrollmentId);
      return;
    }

    // Get the last scheduled session to calculate the next one
    const lastSession = allSessions[allSessions.length - 1];

    if (!lastSession) {
      console.error('[Webhook] No sessions found for enrollment:', enrollmentId);
      return;
    }

    // Calculate next session date (7 days after the last scheduled session)
    const nextSessionDate = new Date(lastSession.scheduledAt);
    nextSessionDate.setDate(nextSessionDate.getDate() + 7);

    // Determine if this should be day1 or day2 of the week
    // Alternate between the two preferred days
    const sessionNumberOffset = totalSessionsCreated % 2;

    const newSession = {
      enrollmentId,
      studentId: enrollment.userId || 0,
      teacherId: enrollment.assignedTeacherId || 0,
      sessionNumber: totalSessionsCreated + 1,
      scheduledAt: nextSessionDate,
      duration: 60,
      zoomMeetingId: null,
      zoomLink: `https://zoom.us/j/demo-${enrollmentId}-${totalSessionsCreated + 1}`,
      zoomPassword: null,
      status: 'scheduled' as const,
      completedAt: null,
      cancelledAt: null,
      cancellationReason: null,
      createdAt: new Date(),
    };

    await db.insert(zoomSessions).values(newSession);
    
    console.log(`[Webhook] Generated next session for enrollment ${enrollmentId}: Session #${totalSessionsCreated + 1} on ${nextSessionDate.toISOString()}`);
  } catch (error: any) {
    console.error('[Webhook] Error generating next session: ', error.message);
  }
}
