import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { studentQuestions } from "../../drizzle/schema";
import { eq, and, or, desc } from "drizzle-orm";

export const questionsRouter = router({
  // Get all questions for current student
  myQuestions: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const questions = await db
      .select()
      .from(studentQuestions)
      .where(eq(studentQuestions.studentId, ctx.user.id))
      .orderBy(desc(studentQuestions.createdAt));

    return questions;
  }),

  // Get question by ID
  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [question] = await db
        .select()
        .from(studentQuestions)
        .where(and(
          eq(studentQuestions.id, input.id),
          eq(studentQuestions.studentId, ctx.user.id)
        ))
        .limit(1);

      if (!question) {
        throw new Error("Question not found");
      }

      return question;
    }),

  // Submit a new question
  submit: protectedProcedure
    .input(z.object({
      lessonId: z.number().optional(),
      subject: z.string().min(1).max(255),
      questionText: z.string().min(10),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [question] = await db.insert(studentQuestions).values({
        studentId: ctx.user.id,
        lessonId: input.lessonId,
        subject: input.subject,
        questionText: input.questionText,
        status: "pending",
      }).$returningId();

      return { id: question.id, success: true };
    }),

  // Get all pending questions (for teachers/admins)
  pending: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // TODO: Add role check for teacher/admin
    const questions = await db
      .select()
      .from(studentQuestions)
      .where(eq(studentQuestions.status, "pending"))
      .orderBy(desc(studentQuestions.createdAt));

    return questions;
  }),

  // Answer a question (teacher/admin only)
  answer: protectedProcedure
    .input(z.object({
      id: z.number(),
      responseText: z.string().min(1),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // TODO: Add role check for teacher/admin
      await db.update(studentQuestions).set({
        status: "answered",
        teacherId: ctx.user.id,
        responseText: input.responseText,
        respondedAt: new Date(),
      }).where(eq(studentQuestions.id, input.id));

      return { success: true };
    }),

  // Archive a question
  archive: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Students can only archive their own questions
      await db.update(studentQuestions).set({
        status: "archived",
      }).where(and(
        eq(studentQuestions.id, input.id),
        eq(studentQuestions.studentId, ctx.user.id)
      ));

      return { success: true };
    }),

  // Get questions count by status (for dashboard stats)
  stats: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const allQuestions = await db
      .select()
      .from(studentQuestions)
      .where(eq(studentQuestions.studentId, ctx.user.id));

    const pending = allQuestions.filter(q => q.status === "pending").length;
    const answered = allQuestions.filter(q => q.status === "answered").length;
    const archived = allQuestions.filter(q => q.status === "archived").length;

    return {
      total: allQuestions.length,
      pending,
      answered,
      archived,
    };
  }),
});
