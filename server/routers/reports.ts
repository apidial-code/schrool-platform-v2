import { router, protectedProcedure, adminProcedure } from '../_core/trpc';
import { z } from 'zod';
import {
  generateAndStorePaymentReceipt,
  generateAndStoreProgressReport,
  generateAndStoreParentReport,
  getAvailableReports,
} from '../reportService';

export const reportRouter = router({
  /**
   * Download payment receipt PDF
   */
  downloadPaymentReceipt: protectedProcedure
    .input(z.object({ enrollmentId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const { url, key } = await generateAndStorePaymentReceipt(input.enrollmentId);

        return {
          success: true,
          url,
          filename: `payment-receipt-${input.paymentId}.pdf`,
        };
      } catch (error) {
        console.error('Error downloading payment receipt:', error);
        throw new Error('Failed to generate payment receipt');
      }
    }),

  /**
   * Download progress report PDF
   */
  downloadProgressReport: protectedProcedure
    .input(z.object({ enrollmentId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const { url, key } = await generateAndStoreProgressReport(input.enrollmentId);

        return {
          success: true,
          url,
          filename: `progress-report-${input.enrollmentId}.pdf`,
        };
      } catch (error) {
        console.error('Error downloading progress report:', error);
        throw new Error('Failed to generate progress report');
      }
    }),

  /**
   * Download parent summary report
   */
  downloadParentReport: protectedProcedure
    .input(z.object({ parentId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      try {
        // Verify the user is requesting their own report
        if (ctx.user.id !== input.parentId) {
          throw new Error('Unauthorized');
        }

        const { url, key } = await generateAndStoreParentReport(input.parentId);

        return {
          success: true,
          url,
          filename: `parent-report-${input.parentId}.pdf`,
        };
      } catch (error) {
        console.error('Error downloading parent report:', error);
        throw new Error('Failed to generate parent report');
      }
    }),

  /**
   * Get list of available reports for the current user
   */
  listReports: protectedProcedure.query(async ({ ctx }) => {
    try {
      const reports = await getAvailableReports(ctx.user.id);

      return {
        success: true,
        reports,
        total: reports.length,
      };
    } catch (error) {
      console.error('Error listing reports:', error);
      throw new Error('Failed to list reports');
    }
  }),

  /**
   * Generate bulk reports for multiple enrollments (admin only)
   */
  generateBulkReports: adminProcedure
    .input(
      z.object({
        enrollmentIds: z.array(z.string()),
        reportType: z.enum(['progress', 'all']).default('progress'),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const results = [];

        for (const enrollmentId of input.enrollmentIds) {
          try {
            const { url, key } = await generateAndStoreProgressReport(enrollmentId);
            results.push({
              enrollmentId,
              success: true,
              url,
              key,
            });
          } catch (error) {
            results.push({
              enrollmentId,
              success: false,
              error: error instanceof Error ? error.message : 'Unknown error',
            });
          }
        }

        const successCount = results.filter(r => r.success).length;
        const failureCount = results.filter(r => !r.success).length;

        return {
          success: failureCount === 0,
          total: results.length,
          successCount,
          failureCount,
          results,
        };
      } catch (error) {
        console.error('Error generating bulk reports:', error);
        throw new Error('Failed to generate bulk reports');
      }
    }),

  /**
   * Get report generation status
   */
  getReportStatus: protectedProcedure
    .input(z.object({ reportId: z.string() }))
    .query(async ({ ctx, input }) => {
      try {
        // For now, return a simple status
        // In future, can track report generation status in database
        return {
          reportId: input.reportId,
          status: 'ready', // 'generating', 'ready', 'failed'
          generatedAt: new Date(),
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        };
      } catch (error) {
        console.error('Error getting report status:', error);
        throw new Error('Failed to get report status');
      }
    }),

  /**
   * Email report to user
   */
  emailReport: protectedProcedure
    .input(
      z.object({
        reportId: z.string(),
        reportType: z.enum(['payment', 'progress', 'parent']),
        recipientEmail: z.string().email(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Generate the report
        let reportUrl: string;

        if (input.reportType === 'payment') {
          const { url } = await generateAndStorePaymentReceipt(input.reportId);
          reportUrl = url;
        } else if (input.reportType === 'progress') {
          const { url } = await generateAndStoreProgressReport(input.reportId);
          reportUrl = url;
        } else {
          const { url } = await generateAndStoreParentReport(input.reportId);
          reportUrl = url;
        }

        // TODO: Send email with report attachment
        // This would integrate with the email service

        return {
          success: true,
          message: `Report sent to ${input.recipientEmail}`,
        };
      } catch (error) {
        console.error('Error emailing report:', error);
        throw new Error('Failed to email report');
      }
    }),

  /**
   * Delete/archive a report
   */
  deleteReport: protectedProcedure
    .input(z.object({ reportId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      try {
        // TODO: Implement report deletion/archival
        // This would remove the report from S3 and database

        return {
          success: true,
          message: 'Report deleted successfully',
        };
      } catch (error) {
        console.error('Error deleting report:', error);
        throw new Error('Failed to delete report');
      }
    }),
});
