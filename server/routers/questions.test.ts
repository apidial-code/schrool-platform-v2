import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "../routers";
import { getDb } from "../db";
import { studentQuestions } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

describe("Questions Router", () => {
  let testQuestionId: number;
  const testStudentId = 1;
  const testTeacherId = 2;

  beforeAll(async () => {
    // Clean up any existing test questions
    const db = await getDb();
    if (db) {
      await db.delete(studentQuestions).where(eq(studentQuestions.subject, "Test Question Subject"));
    }
  });

  it("should submit a new question", async () => {
    const caller = appRouter.createCaller({
      user: { id: testStudentId, name: "Test Student", role: "student" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.questions.submit({
      subject: "Test Question Subject",
      questionText: "This is a test question with more than 10 characters",
      lessonId: 1,
    });

    expect(result.success).toBe(true);
    expect(result.id).toBeDefined();
    testQuestionId = result.id;
  });

  it("should get student's questions", async () => {
    // Ensure we have a question
    if (!testQuestionId) {
      const db = await getDb();
      if (db) {
        const [question] = await db.insert(studentQuestions).values({
          studentId: testStudentId,
          subject: "Test Question Subject",
          questionText: "This is a test question",
          status: "pending",
        }).$returningId();
        testQuestionId = question.id;
      }
    }

    const caller = appRouter.createCaller({
      user: { id: testStudentId, name: "Test Student", role: "student" } as any,
      req: {} as any,
      res: {} as any,
    });

    const questions = await caller.questions.myQuestions();
    expect(Array.isArray(questions)).toBe(true);
    expect(questions.length).toBeGreaterThan(0);
    
    // All questions should belong to this student
    questions.forEach(q => {
      expect(q.studentId).toBe(testStudentId);
    });
  });

  it("should get question by ID", async () => {
    if (!testQuestionId) {
      const db = await getDb();
      if (db) {
        const [question] = await db.insert(studentQuestions).values({
          studentId: testStudentId,
          subject: "Test Question Subject",
          questionText: "This is a test question",
          status: "pending",
        }).$returningId();
        testQuestionId = question.id;
      }
    }

    const caller = appRouter.createCaller({
      user: { id: testStudentId, name: "Test Student", role: "student" } as any,
      req: {} as any,
      res: {} as any,
    });

    const question = await caller.questions.getById({ id: testQuestionId });
    expect(question).toBeDefined();
    expect(question.subject).toBe("Test Question Subject");
    expect(question.status).toBe("pending");
  });

  it("should get pending questions", async () => {
    if (!testQuestionId) {
      const db = await getDb();
      if (db) {
        const [question] = await db.insert(studentQuestions).values({
          studentId: testStudentId,
          subject: "Test Question Subject",
          questionText: "This is a test question",
          status: "pending",
        }).$returningId();
        testQuestionId = question.id;
      }
    }

    const caller = appRouter.createCaller({
      user: { id: testTeacherId, name: "Test Teacher", role: "teacher" } as any,
      req: {} as any,
      res: {} as any,
    });

    const pendingQuestions = await caller.questions.pending();
    expect(Array.isArray(pendingQuestions)).toBe(true);
    
    // All questions should have pending status
    pendingQuestions.forEach(q => {
      expect(q.status).toBe("pending");
    });
  });

  it("should answer a question", async () => {
    if (!testQuestionId) {
      const db = await getDb();
      if (db) {
        const [question] = await db.insert(studentQuestions).values({
          studentId: testStudentId,
          subject: "Test Question Subject",
          questionText: "This is a test question",
          status: "pending",
        }).$returningId();
        testQuestionId = question.id;
      }
    }

    const caller = appRouter.createCaller({
      user: { id: testTeacherId, name: "Test Teacher", role: "teacher" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.questions.answer({
      id: testQuestionId,
      responseText: "This is a test answer from the teacher",
    });

    expect(result.success).toBe(true);

    // Verify the question was answered
    const studentCaller = appRouter.createCaller({
      user: { id: testStudentId, name: "Test Student", role: "student" } as any,
      req: {} as any,
      res: {} as any,
    });

    const answeredQuestion = await studentCaller.questions.getById({ id: testQuestionId });
    expect(answeredQuestion.status).toBe("answered");
    expect(answeredQuestion.responseText).toBe("This is a test answer from the teacher");
    expect(answeredQuestion.teacherId).toBe(testTeacherId);
  });

  it("should get question statistics", async () => {
    const caller = appRouter.createCaller({
      user: { id: testStudentId, name: "Test Student", role: "student" } as any,
      req: {} as any,
      res: {} as any,
    });

    const stats = await caller.questions.stats();
    expect(stats).toBeDefined();
    expect(stats.total).toBeGreaterThanOrEqual(0);
    expect(stats.pending).toBeGreaterThanOrEqual(0);
    expect(stats.answered).toBeGreaterThanOrEqual(0);
    expect(stats.archived).toBeGreaterThanOrEqual(0);
  });

  it("should archive a question", async () => {
    if (!testQuestionId) {
      const db = await getDb();
      if (db) {
        const [question] = await db.insert(studentQuestions).values({
          studentId: testStudentId,
          subject: "Test Question Subject",
          questionText: "This is a test question",
          status: "answered",
          responseText: "Test response",
        }).$returningId();
        testQuestionId = question.id;
      }
    }

    const caller = appRouter.createCaller({
      user: { id: testStudentId, name: "Test Student", role: "student" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.questions.archive({ id: testQuestionId });
    expect(result.success).toBe(true);

    // Verify the question was archived
    const archivedQuestion = await caller.questions.getById({ id: testQuestionId });
    expect(archivedQuestion.status).toBe("archived");
  });
});
