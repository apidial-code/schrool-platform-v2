import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "./routers";
import { getDb } from "./db";
import type { User } from "../drizzle/schema";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(user: AuthenticatedUser): TrpcContext {
  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Enrollment System", () => {
  let testUser: User;
  let testCourseId: number;

  beforeAll(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create a test user
    const { users } = await import("../drizzle/schema");
    const openId = `test-enroll-${Date.now()}`;
    const result = await db.insert(users).values({
      openId,
      name: "Test Enrollment User",
      email: "enroll@test.com",
      role: "student",
      loginMethod: "test",
    });

    const { eq } = await import("drizzle-orm");
    const insertedUsers = await db
      .select()
      .from(users)
      .where(eq(users.openId, openId))
      .limit(1);
    
    if (!insertedUsers[0]) {
      throw new Error("Test user not created");
    }
    testUser = insertedUsers[0];

    // Get a test course
    const { courses } = await import("../drizzle/schema");
    const allCourses = await db.select().from(courses).limit(1);
    testCourseId = allCourses[0].id;
  });

  it("should fetch all available courses", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const courses = await caller.enrollment.getCourses();
    
    expect(courses).toBeDefined();
    expect(Array.isArray(courses)).toBe(true);
    expect(courses.length).toBeGreaterThan(0);
    expect(courses[0]).toHaveProperty("yearLevel");
    expect(courses[0]).toHaveProperty("durationWeeks");
    expect(courses[0]).toHaveProperty("sessionsCount");
    expect(courses[0]).toHaveProperty("standardPrice");
    expect(courses[0]).toHaveProperty("elitePrice");
  });

  it("should fetch a course by ID", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const course = await caller.enrollment.getCourseById({ courseId: testCourseId });
    
    expect(course).toBeDefined();
    expect(course?.id).toBe(testCourseId);
    expect(course).toHaveProperty("yearLevel");
    expect(course).toHaveProperty("durationWeeks");
  });

  it("should create a Standard enrollment", async () => {
    const ctx = createAuthContext(testUser as AuthenticatedUser);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.enrollment.createEnrollment({
      courseId: testCourseId,
      tier: "standard",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
    expect(result.message).toContain("Enrollment created successfully");
  });

  it("should create an Elite enrollment with preferences", async () => {
    const ctx = createAuthContext(testUser as AuthenticatedUser);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.enrollment.createEnrollment({
      courseId: testCourseId,
      tier: "elite",
      preferredDays: ["Monday", "Wednesday", "Friday"],
      preferredTimes: ["16:00-18:00", "18:00-20:00"],
      timezone: "America/New_York",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
    expect(result.message).toContain("Enrollment created successfully");
  });

  it("should fetch user's enrollments", async () => {
    const ctx = createAuthContext(testUser as AuthenticatedUser);
    const caller = appRouter.createCaller(ctx);

    const enrollments = await caller.enrollment.getMyEnrollments();

    expect(enrollments).toBeDefined();
    expect(Array.isArray(enrollments)).toBe(true);
    expect(enrollments.length).toBeGreaterThan(0);
    expect(enrollments[0].enrollment).toHaveProperty("tier");
    expect(enrollments[0].enrollment).toHaveProperty("status");
    expect(enrollments[0].course).toHaveProperty("yearLevel");
  });

  it("should reject enrollment creation without authentication", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    await expect(
      caller.enrollment.createEnrollment({
        courseId: testCourseId,
        tier: "standard",
      })
    ).rejects.toThrow();
  });

  it("should validate course pricing matches tier", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const course = await caller.enrollment.getCourseById({ courseId: testCourseId });
    
    expect(course).toBeDefined();
    expect(parseFloat(course!.standardPrice)).toBeLessThan(parseFloat(course!.elitePrice));
  });

  it("should validate session counts match duration (2x per week)", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const courses = await caller.enrollment.getCourses();
    
    for (const course of courses) {
      const expectedSessions = course.durationWeeks * 2;
      expect(course.sessionsCount).toBe(expectedSessions);
    }
  });
});
