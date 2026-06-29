import { getDb } from './db';
import { eq, and, gte, lte } from 'drizzle-orm';
import { enrollments, users } from '../drizzle/schema';
import { generateAndStoreProgressReport } from './reportService';
import { invokeLLM } from './_core/llm';
import { sendEmailViaBrevo } from './emailAutomation';

/**
 * Email Report Scheduler
 * Handles automatic monthly email delivery of progress reports to parents
 */

interface MonthlyReportJob {
  enrollmentId: string;
  studentName: string;
  parentEmail: string;
  parentName: string;
  reportUrl: string;
  reportDate: Date;
}

/**
 * Generate and send monthly progress reports to all parents
 * This function should be called by a cron job on the 1st of each month
 */
export async function sendMonthlyProgressReports(): Promise<{
  success: boolean;
  totalSent: number;
  totalFailed: number;
  results: Array<{ enrollmentId: string; success: boolean; error?: string }>;
}> {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    console.log('[Email Report Scheduler] Starting monthly progress report delivery...');

    // Get all active enrollments
    const enrollmentsList = await db.select().from(enrollments).where(eq(enrollments.status, 'active'));

    console.log(`[Email Report Scheduler] Found ${enrollmentsList.length} active enrollments`);

    const results: Array<{ enrollmentId: string; success: boolean; error?: string }> = [];
    let successCount = 0;
    let failureCount = 0;

    // Process each enrollment
    for (const enrollment of enrollmentsList) {
      try {
        const enrollmentId = enrollment.id.toString();

        // Generate progress report PDF
        console.log(`[Email Report Scheduler] Generating report for enrollment ${enrollmentId}...`);
        const { url: reportUrl } = await generateAndStoreProgressReport(enrollmentId);

        // Prepare email content
        const studentName = enrollment.studentName;
        const parentName = 'Parent/Guardian';
        const parentEmail = enrollment.parentEmail;

        // Generate personalized email content using LLM
        const emailContent = await generateReportEmailContent({
          studentName,
          parentName,
          enrollmentId,
          reportUrl,
        });

        // Send email
        await sendEmailViaBrevo({
          to: parentEmail,
          subject: `${studentName}'s Monthly Progress Report - SCHROOL Learning Platform`,
          htmlContent: emailContent.html,
          textContent: emailContent.text,
          attachmentUrl: reportUrl,
        });

        console.log(`[Email Report Scheduler] Successfully sent report to ${parentEmail}`);

        results.push({
          enrollmentId,
          success: true,
        });
        successCount++;
      } catch (error) {
        console.error(`[Email Report Scheduler] Failed to send report for enrollment ${enrollment.id}:`, error);

        results.push({
          enrollmentId: enrollment.id.toString(),
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
        failureCount++;
      }
    }

    console.log(
      `[Email Report Scheduler] Completed. Sent: ${successCount}, Failed: ${failureCount}`
    );

    return {
      success: failureCount === 0,
      totalSent: successCount,
      totalFailed: failureCount,
      results,
    };
  } catch (error) {
    console.error('[Email Report Scheduler] Fatal error:', error);
    throw error;
  }
}

/**
 * Generate personalized email content for progress report
 */
async function generateReportEmailContent(params: {
  studentName: string;
  parentName: string;
  enrollmentId: string;
  reportUrl: string;
}): Promise<{ html: string; text: string }> {
  try {
    // Use LLM to generate personalized email content
    const response = await invokeLLM({
      messages: [
        {
          role: 'system',
          content: `You are a professional education platform email writer. Generate a warm, encouraging email to a parent about their child's monthly progress report. 
          
          The email should:
          - Be warm and encouraging
          - Highlight the importance of the progress report
          - Invite them to review the detailed report
          - Suggest next steps for supporting their child
          - Include a call-to-action to download the report
          - Be 150-200 words
          
          Format the response as JSON with "subject" and "body" fields.`,
        },
        {
          role: 'user',
          content: `Generate an email for:
          - Parent Name: ${params.parentName}
          - Student Name: ${params.studentName}
          - Report URL: ${params.reportUrl}`,
        },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'email_content',
          strict: true,
          schema: {
            type: 'object',
            properties: {
              subject: {
                type: 'string',
                description: 'Email subject line',
              },
              body: {
                type: 'string',
                description: 'Email body content',
              },
            },
            required: ['subject', 'body'],
            additionalProperties: false,
          },
        },
      },
    });

    const content = JSON.parse(response.choices[0].message.content || '{}');

    // Format as HTML and plain text
    const htmlContent = `
      <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <!-- Header -->
            <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid #667eea; padding-bottom: 20px;">
              <h1 style="color: #667eea; margin: 0;">SCHROOL</h1>
              <p style="color: #718096; margin: 5px 0 0 0;">Learning Platform</p>
            </div>

            <!-- Content -->
            <div style="margin-bottom: 30px;">
              <p>Dear ${params.parentName},</p>
              <p>${content.body}</p>
            </div>

            <!-- CTA Button -->
            <div style="text-align: center; margin-bottom: 30px;">
              <a href="${params.reportUrl}" style="background-color: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                Download Progress Report
              </a>
            </div>

            <!-- Footer -->
            <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 12px; color: #718096;">
              <p>This is an automated email from SCHROOL Learning Platform. Please do not reply to this email.</p>
              <p>For support, contact <a href="mailto:support@schrool.com" style="color: #667eea;">support@schrool.com</a></p>
            </div>
          </div>
        </body>
      </html>
    `;

    const textContent = `
Dear ${params.parentName},

${content.body}

Download your progress report here: ${params.reportUrl}

---
This is an automated email from SCHROOL Learning Platform.
For support, contact support@schrool.com
    `.trim();

    return {
      html: htmlContent,
      text: textContent,
    };
  } catch (error) {
    console.error('Error generating email content:', error);

    // Fallback to basic template if LLM fails
    const fallbackHtml = `
      <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2>Monthly Progress Report for ${params.studentName}</h2>
            <p>Dear ${params.parentName},</p>
            <p>${params.studentName}'s monthly progress report is now available. Please review the detailed report to see how your child is progressing in their learning journey.</p>
            <p style="text-align: center; margin: 30px 0;">
              <a href="${params.reportUrl}" style="background-color: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                Download Report
              </a>
            </p>
            <p>Best regards,<br>SCHROOL Learning Platform</p>
          </div>
        </body>
      </html>
    `;

    return {
      html: fallbackHtml,
      text: `Monthly Progress Report for ${params.studentName}\n\nDear ${params.parentName},\n\n${params.studentName}'s monthly progress report is now available. Download it here: ${params.reportUrl}\n\nBest regards,\nSCHROOL Learning Platform`,
    };
  }
}

/**
 * Schedule monthly report delivery (to be called from cron job)
 * This should be triggered on the 1st of each month at 9:00 AM
 */
export async function scheduleMonthlyReportDelivery(): Promise<void> {
  try {
    console.log('[Email Report Scheduler] Scheduled monthly report delivery triggered');
    await sendMonthlyProgressReports();
  } catch (error) {
    console.error('[Email Report Scheduler] Scheduled delivery failed:', error);
  }
}

/**
 * Send immediate report to a specific parent (manual trigger)
 */
export async function sendImmediateReport(enrollmentId: string): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Get enrollment
    const enrollmentResult = await db.select().from(enrollments).where(eq(enrollments.id, parseInt(enrollmentId))).limit(1);
    const enrollment = enrollmentResult[0];

    if (!enrollment) {
      throw new Error(`Enrollment not found: ${enrollmentId}`);
    }

    // Generate report
    const { url: reportUrl } = await generateAndStoreProgressReport(enrollmentId);

    // Send email
    const emailContent = await generateReportEmailContent({
      studentName: enrollment.studentName,
      parentName: 'Parent/Guardian',
      enrollmentId,
      reportUrl,
    });

    await sendEmailViaBrevo({
      to: enrollment.parentEmail,
      subject: `${enrollment.studentName}'s Progress Report - SCHROOL Learning Platform`,
      htmlContent: emailContent.html,
      textContent: emailContent.text,
      attachmentUrl: reportUrl,
    });

    return {
      success: true,
      message: `Report sent successfully to ${enrollment.parentEmail}`,
    };
  } catch (error) {
    console.error('Error sending immediate report:', error);
    throw error;
  }
}
