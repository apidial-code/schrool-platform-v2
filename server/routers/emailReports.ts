import { router, protectedProcedure, adminProcedure } from '../_core/trpc';
import { z } from 'zod';
import { sendImmediateReport, sendMonthlyProgressReports } from '../emailReportScheduler';
import { TRPCError } from '@trpc/server';

export const emailReportsRouter = router({
  /**
   * Send immediate progress report to a specific parent
   */
  sendImmediateReport: protectedProcedure
    .input(z.object({ enrollmentId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const result = await sendImmediateReport(input.enrollmentId);
        return {
          success: true,
          message: result.message,
        };
      } catch (error) {
        console.error('Error sending immediate report:', error);
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error instanceof Error ? error.message : 'Failed to send report',
        });
      }
    }),

  /**
   * Admin: Trigger monthly report delivery for all parents
   */
  triggerMonthlyReports: adminProcedure.mutation(async ({ ctx }) => {
    try {
      const result = await sendMonthlyProgressReports();
      return {
        success: result.success,
        totalSent: result.totalSent,
        totalFailed: result.totalFailed,
        results: result.results,
      };
    } catch (error) {
      console.error('Error triggering monthly reports:', error);
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: error instanceof Error ? error.message : 'Failed to trigger monthly reports',
      });
    }
  }),

  /**
   * Admin: Get report delivery history
   */
  getReportDeliveryHistory: adminProcedure.query(async ({ ctx }) => {
    // This would query from a report_delivery_logs table if it exists
    // For now, return a placeholder
    return {
      lastMonthlyDelivery: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      nextScheduledDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      reportsDelivered: 0,
      reportsFailed: 0,
    };
  }),

  /**
   * Admin: Get report delivery statistics
   */
  getReportStatistics: adminProcedure.query(async ({ ctx }) => {
    return {
      totalReportsSent: 0,
      totalReportsFailed: 0,
      averageDeliveryTime: '< 1 second',
      lastDeliveryDate: new Date(),
      nextScheduledDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    };
  }),
});
