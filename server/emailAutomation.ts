/**
 * Email Automation Service
 * Handles diagnostic test follow-up email sequences
 */

import { getDb } from "./db";
import {
  emailCampaigns,
  emailSequences,
  emailQueue,
  emailLogs,
  diagnosticTestResults,
} from "../drizzle/schema";
import { eq, and, lte } from "drizzle-orm";
import { sendEmail } from "./emailService";

/**
 * Determine performance tier based on test score
 */
export function getPerformanceTier(score: number): 1 | 2 | 3 | 4 {
  if (score >= 85) return 1; // Excellent (85%+)
  if (score >= 70) return 2; // Good (70-84%)
  if (score >= 55) return 3; // Needs Improvement (55-69%)
  return 4; // Critical (<55%)
}

/**
 * Trigger email sequence when diagnostic test is completed
 */
export async function triggerDiagnosticTestSequence(params: {
  testResultId: number;
  studentId: number;
  studentName: string;
  parentName: string;
  parentEmail: string;
  testScore: number;
  weakTopics?: string; // Comma-separated list
}) {
  const {
    testResultId,
    studentId,
    studentName,
    parentName,
    parentEmail,
    testScore,
    weakTopics,
  } = params;

  // Get the diagnostic test follow-up campaign
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const campaign = await db
    .select()
    .from(emailCampaigns)
    .where(
      and(
        eq(emailCampaigns.triggerEvent, "diagnostic_test_completed"),
        eq(emailCampaigns.enabled, 1)
      )
    )
    .limit(1);

  if (campaign.length === 0) {
    console.error("No diagnostic test email campaign found");
    return { success: false, error: "Campaign not found" };
  }

  const campaignId = campaign[0].id;

  // Get all email sequences for this campaign
  const sequences = await db
    .select()
    .from(emailSequences)
    .where(
      and(
        eq(emailSequences.campaignId, campaignId),
        eq(emailSequences.enabled, 1)
      )
    )
    .orderBy(emailSequences.sequenceOrder);

  if (sequences.length === 0) {
    console.error("No email sequences found for campaign");
    return { success: false, error: "No sequences found" };
  }

  // Determine performance tier
  const tier = getPerformanceTier(testScore);

  // Use all enabled sequences (1-7 for complete 7-email sequence)
  const tierSequences = sequences.filter((seq: any) =>
    seq.enabled === 1
  );

  if (tierSequences.length === 0) {
    console.error(`No sequences found for tier ${tier}`);
    return { success: false, error: "No tier sequences" };
  }

  // Schedule emails in queue
  const now = new Date();
  const queuedEmails = [];

  for (const sequence of tierSequences) {
    // Calculate send time based on delay
    const sendAt = new Date(now);
    sendAt.setDate(sendAt.getDate() + sequence.delayDays);
    sendAt.setHours(9, 0, 0, 0); // Send at 9 AM

    // Personalize email content
    const personalizedSubject = personalizeTemplate(sequence.subject, {
      studentName,
      parentName,
      testScore: testScore.toString(),
    });

    const personalizedBodyHtml = personalizeTemplate(sequence.bodyHtml, {
      studentName,
      parentName,
      testScore: testScore.toString(),
      weakTopics: weakTopics || "",
      unsubscribeLink: `https://schrool.com/unsubscribe?email=${encodeURIComponent(parentEmail)}`,
    });

    const personalizedBodyText = personalizeTemplate(sequence.bodyText, {
      studentName,
      parentName,
      testScore: testScore.toString(),
      weakTopics: weakTopics || "",
      unsubscribeLink: `https://schrool.com/unsubscribe?email=${encodeURIComponent(parentEmail)}`,
    });

    // Insert into email queue
    const queueResult = await db.insert(emailQueue).values({
      sequenceId: sequence.id,
      recipientId: 0, // 0 for non-users (parent not yet in system)
      recipientEmail: parentEmail,
      recipientName: parentName,
      subject: personalizedSubject,
      bodyHtml: personalizedBodyHtml,
      bodyText: personalizedBodyText,
      scheduledFor: sendAt,
      status: "pending",
      metadata: JSON.stringify({
        testResultId,
        studentId,
        studentName,
        testScore,
        tier,
        weakTopics,
      }),
    });

    queuedEmails.push({
      sequenceOrder: sequence.sequenceOrder,
      subject: personalizedSubject,
      scheduledFor: sendAt,
    });
  }

  // Mark test result as having triggered email sequence
  await db
    .update(diagnosticTestResults)
    .set({ emailSequenceTriggered: 1 })
    .where(eq(diagnosticTestResults.id, testResultId));

  return {
    success: true,
    campaignId,
    tier,
    emailsQueued: queuedEmails.length,
    emails: queuedEmails,
  };
}

/**
 * Simple template personalization
 * Replaces {{variable}} with actual values
 * Handles conditional blocks: {{#if variable}}content{{/if}}
 */
function personalizeTemplate(
  template: string,
  variables: Record<string, string>
): string {
  let result = template;

  // Replace simple variables
  for (const [key, value] of Object.entries(variables)) {
    const regex = new RegExp(`\\{\\{${key}\\}\\}`, "g");
    result = result.replace(regex, value);
  }

  // Handle conditional blocks: {{#if weakTopics}}...{{/if}}
  // Simple implementation: show content if variable is non-empty
  const conditionalRegex = /\{\{#if (\w+)\}\}([\s\S]*?)\{\{\/if\}\}/g;
  result = result.replace(conditionalRegex, (match, varName, content) => {
    const value = variables[varName];
    return value && value.trim() !== "" ? content : "";
  });

  return result;
}

/**
 * Process pending emails in queue
 * This should be called by a cron job or scheduled task
 */
export async function processPendingEmails() {
  const now = new Date();
  const db = await getDb();
  if (!db) {
    console.error("Database not available");
    return { processed: 0, timestamp: now };
  }

  // Get pending emails that are due to be sent
  const pendingEmails = await db
    .select()
    .from(emailQueue)
    .where(
      and(
        eq(emailQueue.status, "pending"),
        lte(emailQueue.scheduledFor, now)
      )
    )
    .limit(50); // Process 50 at a time

  console.log(`Processing ${pendingEmails.length} pending emails`);

  for (const email of pendingEmails) {
    try {
      // Send via Brevo
      const sendResult = await sendEmailViaBrevo({
        to: email.recipientEmail,
        toName: email.recipientName || undefined,
        subject: email.subject,
        html: email.bodyHtml,
        text: email.bodyText,
      });

      if (sendResult.success) {
        // Update queue status
        await db
          .update(emailQueue)
          .set({
            status: "sent",
            sentAt: new Date(),
            attempts: email.attempts + 1,
          })
          .where(eq(emailQueue.id, email.id));

        // Log successful send
        await db.insert(emailLogs).values({
          queueId: email.id,
          recipientEmail: email.recipientEmail,
          subject: email.subject,
          sentAt: new Date(),
          opened: 0,
          openedAt: null,
          clicked: 0,
          clickedAt: null,
          bounced: 0,
          bouncedReason: null,
        });

        console.log(`✅ Email sent to ${email.recipientEmail}: ${email.subject} (Message ID: ${sendResult.messageId})`);
      } else {
        throw new Error(sendResult.error || "Unknown error");
      }
    } catch (error) {
      console.error(`❌ Failed to send email to ${email.recipientEmail}:`, error);

      // Update attempts and status
      const newAttempts = email.attempts + 1;
      const newStatus = newAttempts >= 5 ? "failed" : "pending"; // Increased to 5 attempts
      const errorMessage = error instanceof Error ? error.message : "Unknown error";

      await db
        .update(emailQueue)
        .set({
          attempts: newAttempts,
          status: newStatus,
          lastError: errorMessage,
        })
        .where(eq(emailQueue.id, email.id));

      // Log failed attempt
      await db.insert(emailLogs).values({
        queueId: email.id,
        recipientEmail: email.recipientEmail,
        subject: email.subject,
        sentAt: new Date(),
        opened: 0,
        openedAt: null,
        clicked: 0,
        clickedAt: null,
        bounced: 1,
        bouncedReason: errorMessage,
      });

      console.error(`❌ Failed attempt ${newAttempts}/5 for ${email.recipientEmail}:`, errorMessage);
    }
  }

  return {
    processed: pendingEmails.length,
    timestamp: now,
  };
}

/**
 * Send email via Brevo service
 * Integrates with Brevo API for reliable email delivery
 */
export async function sendEmailViaBrevo(params: {
  to: string;
  toName?: string;
  subject: string;
  html: string;
  text: string;
}): Promise<{ success: boolean; error?: string; messageId?: string }> {
  try {
    const result = await sendEmail({
      to: params.to,
      toName: params.toName,
      subject: params.subject,
      htmlContent: params.html,
      textContent: params.text,
    });

    if (result.success) {
      console.log(`✅ Email sent via Brevo to ${params.to}: ${params.subject}`);
      return { success: true, messageId: result.messageId };
    } else {
      console.error(`❌ Brevo email failed for ${params.to}:`, result.error);
      return { success: false, error: result.error };
    }
  } catch (error) {
    console.error(`❌ Error sending email via Brevo:`, error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Start email processor cron job
 * Runs every 5 minutes to process pending emails
 */
export function startEmailProcessor() {
  console.log("[Email Processor] Starting email processor cron job (every 5 minutes)");

  // Run immediately on startup
  processPendingEmails().catch((error) => {
    console.error("[Email Processor] Error on startup:", error);
  });

  // Then run every 5 minutes
  setInterval(() => {
    processPendingEmails().catch((error) => {
      console.error("[Email Processor] Error in cron job:", error);
    });
  }, 5 * 60 * 1000); // 5 minutes
}

/**
 * Get email queue status for a specific test result
 */
export async function getEmailQueueStatus(testResultId: number) {
  const db = await getDb();
  if (!db) return [];
  
  // Query all emails and filter by metadata in memory
  const allEmails = await db
    .select()
    .from(emailQueue);
  
  const emails = allEmails.filter((email: any) => {
    try {
      const metadata = JSON.parse(email.metadata || '{}');
      return metadata.testResultId === testResultId;
    } catch {
      return false;
    }
  });

  return emails.map((email: any) => ({
    id: email.id,
    subject: email.subject,
    scheduledFor: email.scheduledFor,
    status: email.status,
    sentAt: email.sentAt,
    attempts: email.attempts,
  }));
}
