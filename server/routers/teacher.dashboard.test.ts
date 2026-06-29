import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "../routers";
import { getDb } from "../db";
import { users, teacherProfiles, enrollments, zoomSessions, assignments, messages } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

describe("Teacher Dashboard Endpoints", () => {
  let teacherUserId: number;
  let teacherProfileId: number;
  let studentUserId: number;
  let enrollmentId: number;

  beforeAll(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create teacher user
    const [teacher] = await db
      .insert(users)
      .values({
        name: "Test Teacher",
        email: `teacher-${Date.now()}@test.com`,
        role: "teacher",
      })
      .returning();
    teacherUserId = teacher.id;

    // Create teacher profile
    const [profile] = await db
      .insert(teacherProfiles)
      .values({
        userId: teacherUserId,
        qualifications: "PhD in Mathematics",
        experience: "10 years teaching experience",
        specializations: JSON.stringify(["Year 7", "Year 8"]),
        timezone: "Australia/Sydney",
        status: "approved",
      })
      .returning();
    teacherProfileId = profile.id;

    // Create student user
    const [student] = await db
      .insert(users)
      .values({
        name: "Test Student",
        email: `student-${Date.now()}@test.com`,
        role: "student",
      })
      .returning();
    studentUserId = student.id;

    // Create enrollment
    const [enrollment] = await db
      .insert(enrollments)
      .values({
        userId: studentUserId,
        courseId: 1,
        tier: "elite",
        assignedTeacherId: teacherProfileId,
      })
      .returning();
    enrollmentId = enrollment.id;
  });

  it("should get dashboard stats for teacher", async () => {
    const caller = appRouter.createCaller({
      user: { id: teacherUserId, name: "Test Teacher", email: "teacher@test.com", role: "teacher" },
      req: {} as any,
      res: {} as any,
    });

    const stats = await caller.teacher.getDashboardStats();

    expect(stats).toHaveProperty("totalStudents");
    expect(stats).toHaveProperty("sessionsThisWeek");
    expect(stats).toHaveProperty("pendingAssignments");
    expect(stats).toHaveProperty("unreadMessages");
    expect(stats.totalStudents).toBeGreaterThanOrEqual(1);
  });

  it("should get assigned students", async () => {
    const caller = appRouter.createCaller({
      user: { id: teacherUserId, name: "Test Teacher", email: "teacher@test.com", role: "teacher" },
      req: {} as any,
      res: {} as any,
    });

    const students = await caller.teacher.getAssignedStudents();

    expect(Array.isArray(students)).toBe(true);
    expect(students.length).toBeGreaterThanOrEqual(1);
    expect(students[0]).toHaveProperty("studentName");
    expect(students[0]).toHaveProperty("progress");
  });

  it("should get upcoming sessions", async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create a future session
    await db.insert(zoomSessions).values({
      enrollmentId,
      studentId: studentUserId,
      teacherId: teacherProfileId,
      sessionNumber: 1,
      scheduledAt: new Date(Date.now() + 86400000), // Tomorrow
      duration: 60,
      status: "scheduled",
    });

    const caller = appRouter.createCaller({
      user: { id: teacherUserId, name: "Test Teacher", email: "teacher@test.com", role: "teacher" },
      req: {} as any,
      res: {} as any,
    });

    const sessions = await caller.teacher.getUpcomingSessions();

    expect(Array.isArray(sessions)).toBe(true);
    expect(sessions.length).toBeGreaterThanOrEqual(1);
    expect(sessions[0]).toHaveProperty("scheduledAt");
    expect(sessions[0]).toHaveProperty("studentName");
  });

  it("should get pending assignments", async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create a pending assignment
    await db.insert(assignments).values({
      studentId: studentUserId,
      teacherId: teacherProfileId,
      lessonId: 1,
      title: "Test Assignment",
      description: "Test description",
      status: "submitted",
      submittedAt: new Date(),
    });

    const caller = appRouter.createCaller({
      user: { id: teacherUserId, name: "Test Teacher", email: "teacher@test.com", role: "teacher" },
      req: {} as any,
      res: {} as any,
    });

    const pending = await caller.teacher.getPendingAssignments();

    expect(Array.isArray(pending)).toBe(true);
    expect(pending.length).toBeGreaterThanOrEqual(1);
    expect(pending[0].status).toBe("submitted");
  });

  it("should grade an assignment", async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create an assignment to grade
    const [assignment] = await db
      .insert(assignments)
      .values({
        studentId: studentUserId,
        teacherId: teacherProfileId,
        lessonId: 1,
        title: "Test Assignment for Grading",
        description: "Test description",
        status: "submitted",
        submittedAt: new Date(),
      })
      .returning();

    const caller = appRouter.createCaller({
      user: { id: teacherUserId, name: "Test Teacher", email: "teacher@test.com", role: "teacher" },
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.teacher.gradeAssignment({
      assignmentId: assignment.id,
      grade: 85,
      feedback: "Great work!",
    });

    expect(result.success).toBe(true);

    // Verify the assignment was graded
    const [graded] = await db
      .select()
      .from(assignments)
      .where(eq(assignments.id, assignment.id))
      .limit(1);

    expect(graded.status).toBe("graded");
    expect(graded.grade).toBe(85);
    expect(graded.feedback).toBe("Great work!");
  });

  it("should get analytics data", async () => {
    const caller = appRouter.createCaller({
      user: { id: teacherUserId, name: "Test Teacher", email: "teacher@test.com", role: "teacher" },
      req: {} as any,
      res: {} as any,
    });

    const analytics = await caller.teacher.getAnalytics();

    expect(analytics).toHaveProperty("averageStudentProgress");
    expect(analytics).toHaveProperty("averageAssignmentScore");
    expect(analytics).toHaveProperty("totalSessionsCompleted");
    expect(analytics).toHaveProperty("studentPerformance");
    expect(Array.isArray(analytics.studentPerformance)).toBe(true);
  });

  it("should send message to student", async () => {
    const caller = appRouter.createCaller({
      user: { id: teacherUserId, name: "Test Teacher", email: "teacher@test.com", role: "teacher" },
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.teacher.sendMessage({
      recipientId: studentUserId,
      subject: "Test Message",
      messageText: "Hello student!",
    });

    expect(result.success).toBe(true);

    // Verify message was created
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const [message] = await db
      .select()
      .from(messages)
      .where(eq(messages.recipientId, studentUserId))
      .limit(1);

    expect(message).toBeDefined();
    expect(message.subject).toBe("Test Message");
  });

  it("should reject non-teacher access to dashboard stats", async () => {
    const caller = appRouter.createCaller({
      user: { id: studentUserId, name: "Test Student", email: "student@test.com", role: "student" },
      req: {} as any,
      res: {} as any,
    });

    await expect(caller.teacher.getDashboardStats()).rejects.toThrow("Teacher profile not found");
  });
});
