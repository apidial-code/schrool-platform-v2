/**
 * SMS Management tRPC Router
 * Handles SMS notifications, preferences, and statistics
 */

import { z } from 'zod';
import { router, protectedProcedure, adminProcedure } from '../_core/trpc';
import {
  sendEnrollmentConfirmationSMS,
  sendSessionReminderSMS,
  sendProgressMilestoneSMS,
  sendPaymentConfirmationSMS,
  getSMSLogs,
  getSMSStatistics,
  SMS_TEMPLATES,
} from '../smsService';

export const smsRouter = router({
  /**
   * Send enrollment confirmation SMS to parent
   */
  sendEnrollmentConfirmation: protectedProcedure
    .input(
      z.object({
        phoneNumber: z.string(),
        studentName: z.string(),
        courseName: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const result = await sendEnrollmentConfirmationSMS({
        phoneNumber: input.phoneNumber,
        userId: ctx.user.id.toString(),
        studentName: input.studentName,
        courseName: input.courseName,
      });

      return {
        success: result.success,
        messageId: result.messageId,
        error: result.error,
      };
    }),

  /**
   * Send session reminder SMS
   */
  sendSessionReminder: protectedProcedure
    .input(
      z.object({
        phoneNumber: z.string(),
        studentName: z.string(),
        sessionDate: z.string(),
        sessionTime: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const result = await sendSessionReminderSMS({
        phoneNumber: input.phoneNumber,
        userId: ctx.user.id.toString(),
        studentName: input.studentName,
        sessionDate: input.sessionDate,
        sessionTime: input.sessionTime,
      });

      return {
        success: result.success,
        messageId: result.messageId,
        error: result.error,
      };
    }),

  /**
   * Send progress milestone SMS
   */
  sendProgressMilestone: protectedProcedure
    .input(
      z.object({
        phoneNumber: z.string(),
        studentName: z.string(),
        milestone: z.string(),
        progress: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const result = await sendProgressMilestoneSMS({
        phoneNumber: input.phoneNumber,
        userId: ctx.user.id.toString(),
        studentName: input.studentName,
        milestone: input.milestone,
        progress: input.progress,
      });

      return {
        success: result.success,
        messageId: result.messageId,
        error: result.error,
      };
    }),

  /**
   * Send payment confirmation SMS
   */
  sendPaymentConfirmation: protectedProcedure
    .input(
      z.object({
        phoneNumber: z.string(),
        studentName: z.string(),
        amount: z.string(),
        courseName: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const result = await sendPaymentConfirmationSMS({
        phoneNumber: input.phoneNumber,
        userId: ctx.user.id.toString(),
        studentName: input.studentName,
        amount: input.amount,
        courseName: input.courseName,
      });

      return {
        success: result.success,
        messageId: result.messageId,
        error: result.error,
      };
    }),

  /**
   * Get SMS logs for current user
   */
  getSMSLogs: protectedProcedure.query(async ({ ctx }) => {
    const logs = await getSMSLogs(ctx.user.id.toString());
    return { logs };
  }),

  /**
   * Get SMS statistics (admin only)
   */
  getSMSStatistics: adminProcedure.query(async () => {
    const stats = await getSMSStatistics();
    return stats;
  }),

  /**
   * Get available SMS templates (admin only)
   */
  getSMSTemplates: adminProcedure.query(async () => {
    return {
      templates: Object.entries(SMS_TEMPLATES).map(([key, template]) => ({
        key,
        preview: typeof template === 'function' ? 'Function template' : template,
      })),
    };
  }),

  /**
   * Test SMS delivery
   */
  testSMS: adminProcedure
    .input(
      z.object({
        phoneNumber: z.string(),
        message: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      // For testing, we'll just log it
      console.log(`[SMS Test] Sending to ${input.phoneNumber}: ${input.message}`);
      return {
        success: true,
        message: 'Test SMS queued (check console logs)',
      };
    }),
});
