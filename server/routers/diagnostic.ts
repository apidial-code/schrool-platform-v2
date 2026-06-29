/**
 * Diagnostic Test Router
 * Handles diagnostic test submission and email sequence triggering
 */

import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { diagnosticTestResults } from "../../drizzle/schema";
import { triggerDiagnosticTestSequence, getEmailQueueStatus } from "../emailAutomation";
import { eq } from "drizzle-orm";

export const diagnosticRouter = router({
  /**
   * Submit diagnostic test results and trigger email sequence
   */
  submitTest: publicProcedure
    .input(
      z.object({
        studentId: z.number().optional(), // Optional if student not yet registered
        studentName: z.string(),
        parentName: z.string(),
        parentEmail: z.string().email(),
        testScore: z.number().min(0).max(100),
        totalQuestions: z.number(),
        correctAnswers: z.number(),
        weakTopics: z.array(z.string()).optional(), // Array of topic names
        answersData: z.string().optional(), // JSON string of full test answers
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Calculate performance tier
      const performanceTier = 
        input.testScore >= 85 ? 1 :
        input.testScore >= 70 ? 2 :
        input.testScore >= 55 ? 3 : 4;

      // Insert test result
      const result = await db.insert(diagnosticTestResults).values({
        email: input.parentEmail,
        studentName: input.studentName,
        parentName: input.parentName,
        testScore: input.testScore,
        performanceTier,
        weakTopics: input.weakTopics ? JSON.stringify(input.weakTopics) : null,
        answersData: input.answersData || null,
        emailSequenceTriggered: 0, // Will be set to 1 when emails are queued
      });

      const testResultId = Number((result as any).insertId || 0);

      // Trigger email sequence
      const emailResult = await triggerDiagnosticTestSequence({
        testResultId,
        studentId: input.studentId || 0,
        studentName: input.studentName,
        parentName: input.parentName,
        parentEmail: input.parentEmail,
        testScore: input.testScore,
        weakTopics: input.weakTopics ? input.weakTopics.join(", ") : undefined,
      });

      return {
        success: true,
        testResultId,
        testScore: input.testScore,
        tier: emailResult.tier,
        emailsQueued: emailResult.emailsQueued,
        message: `Test submitted successfully. ${emailResult.emailsQueued} emails queued for ${input.parentEmail}`,
      };
    }),

  /**
   * Get test results for a student
   */
  getTestResults: protectedProcedure
    .input(
      z.object({
        email: z.string().email(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];

      const results = await db
        .select()
        .from(diagnosticTestResults)
        .where(eq(diagnosticTestResults.email, input.email));

      return results.map((result) => ({
        id: result.id,
        email: result.email,
        studentName: result.studentName,
        parentName: result.parentName,
        testScore: result.testScore,
        performanceTier: result.performanceTier,
        weakTopics: result.weakTopics ? JSON.parse(result.weakTopics) : [],
        completedAt: result.completedAt,
        emailSequenceTriggered: result.emailSequenceTriggered === 1,
      }));
    }),

  /**
   * Get email queue status for a test result
   */
  getEmailStatus: protectedProcedure
    .input(
      z.object({
        testResultId: z.number(),
      })
    )
    .query(async ({ input }) => {
      const emails = await getEmailQueueStatus(input.testResultId);
      return { emails };
    }),

  /**
   * Admin: Get all test results
   */
  getAllResults: protectedProcedure.query(async ({ ctx }) => {
    // Check if user is admin
    if (ctx.user.role !== "admin") {
      throw new Error("Unauthorized");
    }

    const db = await getDb();
    if (!db) return [];

    const results = await db.select().from(diagnosticTestResults);

    return results.map((result) => ({
      id: result.id,
      email: result.email,
      studentName: result.studentName,
      parentName: result.parentName,
      testScore: result.testScore,
      performanceTier: result.performanceTier,
      weakTopics: result.weakTopics ? JSON.parse(result.weakTopics) : [],
      completedAt: result.completedAt,
      emailSequenceTriggered: result.emailSequenceTriggered === 1,
    }));
  }),
});
