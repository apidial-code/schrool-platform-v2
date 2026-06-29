import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import {
  createZoomSession,
  createBulkZoomSessions,
  rescheduleZoomSession,
  cancelZoomSession,
  getUpcomingSessions,
} from "../_core/zoomScheduling";
import { TRPCError } from "@trpc/server";

export const zoomRouter = router({
  /**
   * Create a single Zoom session for an enrollment
   */
  createSession: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        studentId: z.number(),
        teacherId: z.number(),
        sessionNumber: z.number(),
        scheduledAt: z.date(),
        duration: z.number().optional(),
        timezone: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      try {
        // Verify user is admin or the teacher
        if (ctx.user.role !== "admin" && ctx.user.id !== input.teacherId) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Only admins or the assigned teacher can create sessions",
          });
        }

        const result = await createZoomSession(input);
        return {
          success: true,
          sessionId: result.sessionId,
          zoomLink: result.zoomLink,
          zoomPassword: result.zoomPassword,
        };
      } catch (error) {
        console.error("[Zoom Router] Create session failed:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create Zoom session",
          cause: error,
        });
      }
    }),

  /**
   * Create multiple Zoom sessions for an enrollment (bulk)
   */
  createBulkSessions: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        studentId: z.number(),
        teacherId: z.number(),
        startDate: z.date(),
        sessionCount: z.number().min(1).max(100),
        timezone: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      try {
        // Verify user is admin or the teacher
        if (ctx.user.role !== "admin" && ctx.user.id !== input.teacherId) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Only admins or the assigned teacher can create sessions",
          });
        }

        const sessionIds = await createBulkZoomSessions(
          input.enrollmentId,
          input.studentId,
          input.teacherId,
          input.startDate,
          input.sessionCount,
          input.timezone
        );

        return {
          success: true,
          sessionIds,
          count: sessionIds.length,
        };
      } catch (error) {
        console.error("[Zoom Router] Bulk create failed:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create Zoom sessions",
          cause: error,
        });
      }
    }),

  /**
   * Reschedule a Zoom session
   */
  rescheduleSession: protectedProcedure
    .input(
      z.object({
        sessionId: z.number(),
        newScheduledAt: z.date(),
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      try {
        // Verify user is admin or teacher
        if (ctx.user.role !== "admin" && ctx.user.role !== "teacher") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Only admins or teachers can reschedule sessions",
          });
        }

        await rescheduleZoomSession(input.sessionId, input.newScheduledAt);

        return {
          success: true,
          message: "Session rescheduled successfully",
        };
      } catch (error) {
        console.error("[Zoom Router] Reschedule failed:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to reschedule Zoom session",
          cause: error,
        });
      }
    }),

  /**
   * Cancel a Zoom session
   */
  cancelSession: protectedProcedure
    .input(
      z.object({
        sessionId: z.number(),
        reason: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      try {
        // Verify user is admin or teacher
        if (ctx.user.role !== "admin" && ctx.user.role !== "teacher") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Only admins or teachers can cancel sessions",
          });
        }

        await cancelZoomSession(input.sessionId, input.reason);

        return {
          success: true,
          message: "Session cancelled successfully",
        };
      } catch (error) {
        console.error("[Zoom Router] Cancel failed:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to cancel Zoom session",
          cause: error,
        });
      }
    }),

  /**
   * Get upcoming sessions for current user
   */
  getUpcomingSessions: protectedProcedure.query(async ({ ctx }: any) => {
    try {
      const role = ctx.user.role as "student" | "teacher" | "parent";
      const sessions = await getUpcomingSessions(ctx.user.id, role);

      return {
        success: true,
        sessions,
        count: sessions.length,
      };
    } catch (error) {
      console.error("[Zoom Router] Get upcoming sessions failed:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch upcoming sessions",
        cause: error,
      });
    }
  }),
});
