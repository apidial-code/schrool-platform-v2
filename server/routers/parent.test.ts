import { describe, it, expect, beforeEach } from "vitest";
import { appRouter } from "../routers";
import { getDb } from "../db";
import { users, parentStudents, userProgress, lessons, messages, achievements } from "../../drizzle/schema";

describe("Parent Router", () => {
  let testParentId: number;
  let testStudentId: number;
  let testLessonId: number;

  beforeEach(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create test parent
    const [parent] = await db.insert(users).values({
      openId: `test-parent-${Date.now()}`,
      name: "Test Parent",
      email: `parent-${Date.now()}@test.com`,
      role: "parent",
      roleSelected: 1,
    }).$returningId();
    testParentId = parent.id;

    // Create test student
    const [student] = await db.insert(users).values({
      openId: `test-student-${Date.now()}`,
      name: "Test Student",
      email: `student-${Date.now()}@test.com`,
      role: "student",
      roleSelected: 1,
    }).$returningId();
    testStudentId = student.id;

    // Link parent and student
    await db.insert(parentStudents).values({
      parentId: testParentId,
      studentId: testStudentId,
    });

    // Create test lesson
    const [lesson] = await db.insert(lessons).values({
      title: "Test Lesson",
      description: "Test Description",
      videoId: "test-video-id",
      orderIndex: 1,
      category: "Test",
    }).$returningId();
    testLessonId = lesson.id;

    // Create test progress
    await db.insert(userProgress).values({
      userId: testStudentId,
      lessonId: testLessonId,
      correctAnswers: 8,
      totalAttempts: 10,
      completed: 1,
      easyScore: 9,
      easyCompleted: 1,
      mediumScore: 8,
      mediumCompleted: 1,
      challengingScore: 7,
      challengingCompleted: 0,
    });
  });

  it("should get children linked to parent", async () => {
    const caller = appRouter.createCaller({
      user: { id: testParentId, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    const children = await caller.parent.getChildren();
    expect(children).toBeDefined();
    expect(children.length).toBeGreaterThan(0);
    expect(children[0].id).toBe(testStudentId);
  });

  it("should get child progress", async () => {
    const caller = appRouter.createCaller({
      user: { id: testParentId, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    const progress = await caller.parent.getChildProgress({ studentId: testStudentId });
    expect(progress).toBeDefined();
    expect(progress.completedLessons).toBeGreaterThan(0);
    expect(progress.overallAverage).toBeGreaterThan(0);
  });

  it("should get child assignments", async () => {
    const caller = appRouter.createCaller({
      user: { id: testParentId, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    const assignments = await caller.parent.getChildAssignments({ studentId: testStudentId });
    expect(assignments).toBeDefined();
    expect(Array.isArray(assignments)).toBe(true);
  });

  it("should unlock lesson for child", async () => {
    const caller = appRouter.createCaller({
      user: { id: testParentId, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.parent.unlockLessonForChild({
      studentId: testStudentId,
      lessonId: testLessonId,
      reason: "Parent override for testing",
    });

    expect(result.success).toBe(true);
    expect(result.overrideId).toBeDefined();
  });

  it("should send message to teacher", async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create test teacher
    const [teacher] = await db.insert(users).values({
      openId: `test-teacher-${Date.now()}`,
      name: "Test Teacher",
      email: `teacher-${Date.now()}@test.com`,
      role: "teacher",
      roleSelected: 1,
    }).$returningId();

    const caller = appRouter.createCaller({
      user: { id: testParentId, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.parent.sendMessageToTeacher({
      teacherId: teacher.id,
      subject: "Test Subject",
      messageText: "Test message content",
      studentId: testStudentId,
    });

    expect(result.success).toBe(true);
    expect(result.messageId).toBeDefined();
  });

  it("should get messages", async () => {
    const caller = appRouter.createCaller({
      user: { id: testParentId, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    const messages = await caller.parent.getMessages();
    expect(messages).toBeDefined();
    expect(Array.isArray(messages)).toBe(true);
  });

  it("should get unread message count", async () => {
    const caller = appRouter.createCaller({
      user: { id: testParentId, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.parent.getUnreadCount();
    expect(result).toBeDefined();
    expect(typeof result.count).toBe("number");
  });

  it("should get child achievements", async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create test achievement
    await db.insert(achievements).values({
      studentId: testStudentId,
      achievementType: "perfect_score",
      title: "Perfect Score",
      description: "Achieved perfect score on a lesson",
    });

    const caller = appRouter.createCaller({
      user: { id: testParentId, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    const achievementsList = await caller.parent.getChildAchievements({ studentId: testStudentId });
    expect(achievementsList).toBeDefined();
    expect(achievementsList.length).toBeGreaterThan(0);
  });

  it("should not allow unauthorized parent to view child progress", async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create another parent (not linked to student)
    const [otherParent] = await db.insert(users).values({
      openId: `test-other-parent-${Date.now()}`,
      name: "Other Parent",
      email: `other-parent-${Date.now()}@test.com`,
      role: "parent",
      roleSelected: 1,
    }).$returningId();

    const caller = appRouter.createCaller({
      user: { id: otherParent.id, role: "parent" } as any,
      req: {} as any,
      res: {} as any,
    });

    await expect(
      caller.parent.getChildProgress({ studentId: testStudentId })
    ).rejects.toThrow("Not authorized");
  });
});
