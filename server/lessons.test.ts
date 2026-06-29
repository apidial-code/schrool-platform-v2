import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { drizzle } from "drizzle-orm/mysql2";
import { lessons, userProgress } from "../drizzle/schema";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createTestContext(userId: number = 1): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `test-user-${userId}`,
    email: `test${userId}@example.com`,
    name: `Test User ${userId}`,
    loginMethod: "manus",
    role: "student",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("Lessons API", () => {
  it("should return all lessons", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.lessons.list();

    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    
    // Check first lesson structure
    const firstLesson = result[0];
    expect(firstLesson).toHaveProperty("id");
    expect(firstLesson).toHaveProperty("title");
    expect(firstLesson).toHaveProperty("videoId");
    expect(firstLesson).toHaveProperty("category");
    expect(firstLesson).toHaveProperty("orderIndex");
  });

  it("should return a specific lesson by ID", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.lessons.getById({ lessonId: 1 });

    expect(result).toBeDefined();
    expect(result?.id).toBe(1);
    expect(result?.title).toBe("What is a Fraction?");
    expect(result?.videoId).toBe("dfb44f04-0a70-422e-8791-54e07268abb1");
  });

  it("should return exercises for a lesson", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.lessons.getExercises({ lessonId: 1 });

    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("Progress API", () => {
  it("should return user progress", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.progress.getUserProgress();

    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should update lesson progress", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.progress.updateProgress({
      lessonId: 1,
      correctAnswers: 5,
      totalAttempts: 10,
      completed: 0,
    });

    expect(result).toEqual({ success: true });
  });

  it("should enforce 8/10 rule for progression", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    // First, complete lesson 1 with 8/10
    await caller.progress.updateProgress({
      lessonId: 1,
      correctAnswers: 8,
      totalAttempts: 10,
      completed: 1,
    });

    // Check if user can progress to lesson 2
    const canProgress = await caller.progress.canProgress({ lessonId: 2 });
    expect(canProgress.canProgress).toBe(true);

    // Check if user can progress to lesson 3 (should be false, lesson 2 not completed)
    const canProgressToLesson3 = await caller.progress.canProgress({ lessonId: 3 });
    expect(canProgressToLesson3.canProgress).toBe(false);
  });

  it("should NOT allow progression with less than 8/10", async () => {
    const { ctx } = createTestContext(2); // Different user
    const caller = appRouter.createCaller(ctx);

    // Complete lesson 1 with only 7/10
    await caller.progress.updateProgress({
      lessonId: 1,
      correctAnswers: 7,
      totalAttempts: 10,
      completed: 1,
    });

    // Check if user can progress to lesson 2 (should be false)
    const canProgress = await caller.progress.canProgress({ lessonId: 2 });
    expect(canProgress.canProgress).toBe(false);
  });
});
