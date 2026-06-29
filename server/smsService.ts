/**
 * SMS Service Module
 * Handles SMS notifications via Twilio for enrollment, session reminders, and progress milestones
 */

import twilio from 'twilio';
// Database imports commented out due to migration issues
// import { getDb } from './db';
// import { smsLogs } from '../drizzle/schema';

// Initialize Twilio client
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID || '';
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN || '';
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER || '';

const twilioClient = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

/**
 * SMS Templates
 */
export const SMS_TEMPLATES = {
  ENROLLMENT_CONFIRMATION: (studentName: string, courseName: string) =>
    `Welcome to SCHROOL, ${studentName}! You've successfully enrolled in ${courseName}. Your first session will be scheduled soon. Check your email for details.`,

  SESSION_REMINDER: (studentName: string, sessionDate: string, sessionTime: string) =>
    `Reminder: Your SCHROOL session with ${studentName} is scheduled for ${sessionDate} at ${sessionTime}. Join link will be sent 15 minutes before.`,

  SESSION_CANCELLED: (studentName: string, sessionDate: string) =>
    `Your SCHROOL session scheduled for ${sessionDate} has been cancelled. You'll be notified of the rescheduled time.`,

  SESSION_RESCHEDULED: (studentName: string, newDate: string, newTime: string) =>
    `Your SCHROOL session has been rescheduled to ${newDate} at ${newTime}. Updated join link will be sent before the session.`,

  PROGRESS_MILESTONE: (studentName: string, milestone: string, progress: number) =>
    `Great progress, ${studentName}! You've reached ${milestone} milestone (${progress}% complete). Keep up the excellent work!`,

  PAYMENT_CONFIRMATION: (studentName: string, amount: string, courseName: string) =>
    `Payment confirmed for ${studentName}'s enrollment in ${courseName}. Amount: ${amount}. Your learning journey begins now!`,

  PAYMENT_REMINDER: (studentName: string, amount: string, dueDate: string) =>
    `Payment reminder: ${amount} due on ${dueDate} for your SCHROOL enrollment. Visit your account to pay now.`,

  TEACHER_ASSIGNMENT: (studentName: string, teacherName: string) =>
    `Great news, ${studentName}! ${teacherName} has been assigned as your SCHROOL teacher. Sessions will begin soon!`,

  ATTENDANCE_ALERT: (studentName: string, sessionDate: string) =>
    `${studentName}, your SCHROOL session is in 1 hour. Join link: https://schrool.com/session. See you soon!`,
};

/**
 * Send SMS via Twilio
 */
export async function sendSMS(params: {
  toPhoneNumber: string;
  message: string;
  templateType?: string;
  userId?: string;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    // Validate phone number format
    if (!params.toPhoneNumber || !/^\+?[1-9]\d{1,14}$/.test(params.toPhoneNumber)) {
      return {
        success: false,
        error: 'Invalid phone number format',
      };
    }

    // Send SMS via Twilio
    const message = await twilioClient.messages.create({
      body: params.message,
      from: TWILIO_PHONE_NUMBER,
      to: params.toPhoneNumber,
    });

    // Log SMS in database (commented out due to migration issues)
    // const db = await getDb();
    // if (db && params.userId) {
    //   try {
    //     await db.insert(smsLogs).values({
    //       userId: params.userId,
    //       phoneNumber: params.toPhoneNumber,
    //       message: params.message,
    //       templateType: params.templateType || 'custom',
    //       status: 'sent',
    //       externalMessageId: message.sid,
    //       sentAt: new Date(),
    //     });
    //   } catch (logError) {
    //     console.error('Failed to log SMS:', logError);
    //   }
    // }
    console.log(`[SMS] Sent to ${params.toPhoneNumber}: ${params.message}`);

    return {
      success: true,
      messageId: message.sid,
    };
  } catch (error) {
    console.error('Error sending SMS:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send SMS',
    };
  }
}

/**
 * Send bulk SMS to multiple recipients
 */
export async function sendBulkSMS(params: {
  recipients: Array<{ phoneNumber: string; userId: string; name: string }>;
  message: string;
  templateType: string;
}): Promise<{ totalSent: number; totalFailed: number; results: Array<any> }> {
  const results = [];
  let totalSent = 0;
  let totalFailed = 0;

  for (const recipient of params.recipients) {
    const result = await sendSMS({
      toPhoneNumber: recipient.phoneNumber,
      message: params.message,
      templateType: params.templateType,
      userId: recipient.userId,
    });

    if (result.success) {
      totalSent++;
    } else {
      totalFailed++;
    }

    results.push({
      phoneNumber: recipient.phoneNumber,
      success: result.success,
      error: result.error,
      messageId: result.messageId,
    });
  }

  return { totalSent, totalFailed, results };
}

/**
 * Send enrollment confirmation SMS
 */
export async function sendEnrollmentConfirmationSMS(params: {
  phoneNumber: string;
  userId: string;
  studentName: string;
  courseName: string;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const message = SMS_TEMPLATES.ENROLLMENT_CONFIRMATION(params.studentName, params.courseName);
  return sendSMS({
    toPhoneNumber: params.phoneNumber,
    message,
    templateType: 'enrollment_confirmation',
    userId: params.userId,
  });
}

/**
 * Send session reminder SMS
 */
export async function sendSessionReminderSMS(params: {
  phoneNumber: string;
  userId: string;
  studentName: string;
  sessionDate: string;
  sessionTime: string;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const message = SMS_TEMPLATES.SESSION_REMINDER(
    params.studentName,
    params.sessionDate,
    params.sessionTime
  );
  return sendSMS({
    toPhoneNumber: params.phoneNumber,
    message,
    templateType: 'session_reminder',
    userId: params.userId,
  });
}

/**
 * Send progress milestone SMS
 */
export async function sendProgressMilestoneSMS(params: {
  phoneNumber: string;
  userId: string;
  studentName: string;
  milestone: string;
  progress: number;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const message = SMS_TEMPLATES.PROGRESS_MILESTONE(
    params.studentName,
    params.milestone,
    params.progress
  );
  return sendSMS({
    toPhoneNumber: params.phoneNumber,
    message,
    templateType: 'progress_milestone',
    userId: params.userId,
  });
}

/**
 * Send payment confirmation SMS
 */
export async function sendPaymentConfirmationSMS(params: {
  phoneNumber: string;
  userId: string;
  studentName: string;
  amount: string;
  courseName: string;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const message = SMS_TEMPLATES.PAYMENT_CONFIRMATION(
    params.studentName,
    params.amount,
    params.courseName
  );
  return sendSMS({
    toPhoneNumber: params.phoneNumber,
    message,
    templateType: 'payment_confirmation',
    userId: params.userId,
  });
}

/**
 * Get SMS delivery logs for a user
 */
export async function getSMSLogs(userId: string): Promise<any[]> {
  // Database logging temporarily disabled
  console.log(`[SMS Logs] Fetching logs for user ${userId}`);
  return [];
}

/**
 * Get SMS statistics
 */
export async function getSMSStatistics(): Promise<{
  totalSent: number;
  totalFailed: number;
  deliveryRate: number;
  lastSentDate: Date | null;
}> {
  // Database statistics temporarily disabled
  return {
    totalSent: 0,
    totalFailed: 0,
    deliveryRate: 0,
    lastSentDate: null,
  };
}
