/**
 * Email Management tRPC Router
 * Handles email campaign management, queue status, and preferences
 */

import { router, protectedProcedure, adminProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import {
  emailCampaigns,
  emailSequences,
  emailQueue,
  emailLogs,
  users,
} from "../../drizzle/schema";
import { eq, and, desc, lte } from "drizzle-orm";
import {
  triggerDiagnosticTestSequence,
  getEmailQueueStatus,
} from "../emailAutomation";

export const emailManagementRouter = router({
  /**
   * Trigger enrollment email sequence
   * Called when a student enrolls (from Stripe webhook)
   */
  triggerEnrollmentSequence: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        studentId: z.number(),
        studentName: z.string(),
        parentName: z.string(),
        parentEmail: z.string().email(),
        preferredDays: z.string().optional(),
        nextSessionDate: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        // Create enrollment campaign if it doesn't exist
        const enrollmentCampaign = await db
          .select()
          .from(emailCampaigns)
          .where(eq(emailCampaigns.triggerEvent, "enrollment_completed"))
          .limit(1);

        if (enrollmentCampaign.length === 0) {
          // Create the campaign
          await db.insert(emailCampaigns).values({
            name: "Student Enrollment Welcome",
            description: "Welcome and onboarding emails for new students",
            triggerEvent: "enrollment_completed",
            enabled: 1,
          });
        }

        // Get all sequences for enrollment campaign
        const campaign = await db
          .select()
          .from(emailCampaigns)
          .where(eq(emailCampaigns.triggerEvent, "enrollment_completed"))
          .limit(1);

        if (campaign.length === 0) {
          throw new Error("Enrollment campaign not found");
        }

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

        if (sequences.length === 0) {
          throw new Error("No email sequences found for enrollment");
        }

        // Schedule all emails in queue
        const now = new Date();
        const queuedEmails = [];

        for (const sequence of sequences) {
          const sendAt = new Date(now);
          sendAt.setDate(sendAt.getDate() + sequence.delayDays);
          sendAt.setHours(9, 0, 0, 0);

          // Personalize email content
          let subject = sequence.subject
            .replace(/\{\{studentName\}\}/g, input.studentName)
            .replace(/\{\{parentName\}\}/g, input.parentName);

          let bodyHtml = sequence.bodyHtml
            .replace(/\{\{studentName\}\}/g, input.studentName)
            .replace(/\{\{parentName\}\}/g, input.parentName)
            .replace(/\{\{preferredDays\}\}/g, input.preferredDays || "TBD")
            .replace(
              /\{\{nextSessionDate\}\}/g,
              input.nextSessionDate || "TBD"
            );

          let bodyText = sequence.bodyText
            .replace(/\{\{studentName\}\}/g, input.studentName)
            .replace(/\{\{parentName\}\}/g, input.parentName)
            .replace(/\{\{preferredDays\}\}/g, input.preferredDays || "TBD")
            .replace(
              /\{\{nextSessionDate\}\}/g,
              input.nextSessionDate || "TBD"
            );

          // Insert into email queue
          await db.insert(emailQueue).values({
            sequenceId: sequence.id,
            recipientId: input.studentId,
            recipientEmail: input.parentEmail,
            recipientName: input.parentName,
            subject,
            bodyHtml,
            bodyText,
            scheduledFor: sendAt,
            status: "pending",
            metadata: JSON.stringify({
              enrollmentId: input.enrollmentId,
              studentId: input.studentId,
              studentName: input.studentName,
              type: "enrollment",
            }),
          });

          queuedEmails.push({
            sequenceOrder: sequence.sequenceOrder,
            subject,
            scheduledFor: sendAt,
          });
        }

        return {
          success: true,
          enrollmentId: input.enrollmentId,
          emailsQueued: queuedEmails.length,
          emails: queuedEmails,
        };
      } catch (error) {
        console.error("Error triggering enrollment sequence:", error);
        throw error;
      }
    }),

  /**
   * Get email queue status for an enrollment
   */
  getEmailQueueStatus: protectedProcedure
    .input(z.object({ enrollmentId: z.number() }))
    .query(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) return [];

        // Get all emails for this enrollment
        const emails = await db
          .select()
          .from(emailQueue)
          .orderBy(desc(emailQueue.scheduledFor))
          .limit(100);

        // Filter by enrollmentId in metadata
        return emails
          .filter((email) => {
            try {
              const metadata = JSON.parse(email.metadata || "{}");
              return metadata.enrollmentId === input.enrollmentId;
            } catch {
              return false;
            }
          })
          .map((email) => ({
            id: email.id,
            subject: email.subject,
            scheduledFor: email.scheduledFor,
            status: email.status,
            sentAt: email.sentAt,
            attempts: email.attempts,
            lastError: email.lastError,
          }));
      } catch (error) {
        console.error("Error getting email queue status:", error);
        return [];
      }
    }),

  /**
   * Get email logs for an enrollment
   */
  getEmailLogs: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        limit: z.number().default(50),
      })
    )
    .query(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) return [];

        // Get queue emails for this enrollment
        const queueEmails = await db
          .select()
          .from(emailQueue)
          .orderBy(desc(emailQueue.createdAt))
          .limit(input.limit);

        const enrollmentQueueIds = queueEmails
          .filter((email) => {
            try {
              const metadata = JSON.parse(email.metadata || "{}");
              return metadata.enrollmentId === input.enrollmentId;
            } catch {
              return false;
            }
          })
          .map((email) => email.id);

        if (enrollmentQueueIds.length === 0) {
          return [];
        }

        // Get logs for these queue emails
        const logs = await db
          .select()
          .from(emailLogs)
          .where(
            emailLogs.queueId.inArray(enrollmentQueueIds as any)
          )
          .orderBy(desc(emailLogs.sentAt));

        return logs.map((log) => ({
          id: log.id,
          recipientEmail: log.recipientEmail,
          subject: log.subject,
          sentAt: log.sentAt,
          opened: log.opened === 1,
          openedAt: log.openedAt,
          clicked: log.clicked === 1,
          clickedAt: log.clickedAt,
          bounced: log.bounced === 1,
          bouncedReason: log.bouncedReason,
        }));
      } catch (error) {
        console.error("Error getting email logs:", error);
        return [];
      }
    }),

  /**
   * Resend a failed email
   */
  resendEmail: protectedProcedure
    .input(z.object({ queueId: z.number() }))
    .mutation(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        // Get the email
        const email = await db
          .select()
          .from(emailQueue)
          .where(eq(emailQueue.id, input.queueId))
          .limit(1);

        if (email.length === 0) {
          throw new Error("Email not found");
        }

        // Reset status to pending for reprocessing
        await db
          .update(emailQueue)
          .set({
            status: "pending",
            attempts: 0,
            lastError: null,
          })
          .where(eq(emailQueue.id, input.queueId));

        return {
          success: true,
          message: "Email queued for resend",
          queueId: input.queueId,
        };
      } catch (error) {
        console.error("Error resending email:", error);
        throw error;
      }
    }),

  /**
   * Update user email preferences
   */
  updateEmailPreferences: protectedProcedure
    .input(
      z.object({
        userId: z.number(),
        emailNotifications: z.number(), // 1 = enabled, 0 = disabled
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        // Only allow users to update their own preferences
        if (ctx.user.id !== input.userId) {
          throw new Error("Unauthorized");
        }

        await db
          .update(users)
          .set({ emailNotifications: input.emailNotifications })
          .where(eq(users.id, input.userId));

        return {
          success: true,
          userId: input.userId,
          emailNotifications: input.emailNotifications === 1,
        };
      } catch (error) {
        console.error("Error updating email preferences:", error);
        throw error;
      }
    }),

  /**
   * Get all email campaigns (admin only)
   */
  getEmailCampaigns: adminProcedure.query(async () => {
    try {
      const db = await getDb();
      if (!db) return [];

      const campaigns = await db
        .select()
        .from(emailCampaigns)
        .orderBy(desc(emailCampaigns.createdAt));

      // Get sequence count for each campaign
      const campaignsWithStats = await Promise.all(
        campaigns.map(async (campaign) => {
          const sequences = await db
            .select()
            .from(emailSequences)
            .where(eq(emailSequences.campaignId, campaign.id));

          const queuedEmails = await db
            .select()
            .from(emailQueue)
            .where(eq(emailQueue.sequenceId, sequences[0]?.id || -1));

          return {
            ...campaign,
            sequenceCount: sequences.length,
            queuedCount: queuedEmails.length,
            enabled: campaign.enabled === 1,
          };
        })
      );

      return campaignsWithStats;
    } catch (error) {
      console.error("Error getting email campaigns:", error);
      return [];
    }
  }),

  /**
   * Update email template (admin only)
   */
  updateEmailTemplate: adminProcedure
    .input(
      z.object({
        sequenceId: z.number(),
        subject: z.string(),
        bodyHtml: z.string(),
        bodyText: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        await db
          .update(emailSequences)
          .set({
            subject: input.subject,
            bodyHtml: input.bodyHtml,
            bodyText: input.bodyText,
          })
          .where(eq(emailSequences.id, input.sequenceId));

        return {
          success: true,
          sequenceId: input.sequenceId,
          message: "Email template updated",
        };
      } catch (error) {
        console.error("Error updating email template:", error);
        throw error;
      }
    }),

  /**
   * Get email template details
   */
  getEmailTemplate: adminProcedure
    .input(z.object({ sequenceId: z.number() }))
    .query(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) return null;

        const template = await db
          .select()
          .from(emailSequences)
          .where(eq(emailSequences.id, input.sequenceId))
          .limit(1);

        if (template.length === 0) {
          return null;
        }

        return template[0];
      } catch (error) {
        console.error("Error getting email template:", error);
        return null;
      }
    }),

  /**
   * Get email queue for admin monitoring
   */
  getEmailQueueAdmin: adminProcedure
    .input(
      z.object({
        status: z.enum(["pending", "sent", "failed", "cancelled"]).optional(),
        limit: z.number().default(100),
      })
    )
    .query(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) return [];

        let query = db.select().from(emailQueue);

        if (input.status) {
          query = query.where(eq(emailQueue.status, input.status));
        }

        const emails = await query
          .orderBy(desc(emailQueue.scheduledFor))
          .limit(input.limit);

        return emails.map((email) => ({
          id: email.id,
          recipientEmail: email.recipientEmail,
          subject: email.subject,
          status: email.status,
          scheduledFor: email.scheduledFor,
          sentAt: email.sentAt,
          attempts: email.attempts,
          lastError: email.lastError,
        }));
      } catch (error) {
        console.error("Error getting email queue:", error);
        return [];
      }
    }),
});
