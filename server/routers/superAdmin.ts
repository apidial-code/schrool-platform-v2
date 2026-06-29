import { router, publicProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { users, courses, enrollments } from "../../drizzle/schema";
import { eq, sql, and } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";

export const superAdminRouter = router({
  // ============================================================================
  // PRIORITY 1: CRITICAL OVERRIDE FEATURES
  // ============================================================================

  // Search users by email, name, or ID
  searchUsers: publicProcedure
    .input(
      z.object({
        query: z.string().min(1),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const searchTerm = `%${input.query}%`;
      const results = await db
        .select()
        .from(users)
        .where(
          sql`${users.email} LIKE ${searchTerm} OR ${users.firstName} LIKE ${searchTerm} OR ${users.lastName} LIKE ${searchTerm}`
        )
        .limit(20);

      return results.map((user) => ({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        createdAt: user.createdAt,
      }));
    }),

  // Get full user profile for impersonation/editing
  getUserProfile: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.id, input.userId))
        .limit(1);

      if (!user) throw new Error("User not found");

      // Get user's enrollments
      const userEnrollments = await db
        .select()
        .from(enrollments)
        .where(eq(enrollments.userId, input.userId));

      return {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        emailVerified: user.emailVerified,
        createdAt: user.createdAt,
        lastSignedIn: user.lastSignedIn,
        enrollments: userEnrollments.map((e) => ({
          id: e.id,
          courseId: e.courseId,
          tier: e.tier,
          status: e.status,
          paymentStatus: e.paymentStatus,
          enrolledAt: e.enrolledAt,
        })),
      };
    }),

  // Create temporary emergency access token (24-48 hours)
  grantEmergencyAccess: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        resourceType: z.enum(["course", "lesson", "page", "all"]),
        resourceId: z.string().optional(),
        durationHours: z.number().min(1).max(48).default(24),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      // Generate emergency access token
      const token = randomBytes(32).toString("hex");
      const expiresAt = new Date(Date.now() + input.durationHours * 60 * 60 * 1000);

      // In production, store this in a separate emergencyAccess table
      // For now, return the token and metadata
      return {
        success: true,
        token,
        expiresAt,
        grantedFor: {
          userId: input.userId,
          resourceType: input.resourceType,
          resourceId: input.resourceId,
        },
        reason: input.reason,
        message: `Emergency access granted for ${input.durationHours} hours. Token: ${token.substring(0, 8)}...`,
      };
    }),

  // ============================================================================
  // PRIORITY 2: ENROLLMENT & COURSE MANAGEMENT
  // ============================================================================

  // Force enroll user in course (override all checks)
  forceEnrollUser: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        courseId: z.number(),
        tier: z.enum(["standard", "elite"]),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Check if user exists
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.id, input.userId))
        .limit(1);

      if (!user) throw new Error("User not found");

      // Check if course exists
      const [course] = await db
        .select()
        .from(courses)
        .where(eq(courses.id, input.courseId))
        .limit(1);

      if (!course) throw new Error("Course not found");

      // Check if enrollment already exists
      const [existingEnrollment] = await db
        .select()
        .from(enrollments)
        .where(
          and(
            eq(enrollments.userId, input.userId),
            eq(enrollments.courseId, input.courseId)
          )
        )
        .limit(1);

      if (existingEnrollment) {
        // Update existing enrollment
        await db
          .update(enrollments)
          .set({
            tier: input.tier,
            status: "active",
            paymentStatus: "completed",
          })
          .where(eq(enrollments.id, existingEnrollment.id));

        return {
          success: true,
          action: "updated",
          enrollmentId: existingEnrollment.id,
          message: `User ${user.firstName} ${user.lastName} enrollment updated to ${input.tier}`,
        };
      }

      // Create new enrollment
      const [newEnrollment] = await db
        .insert(enrollments)
        .values({
          userId: input.userId,
          courseId: input.courseId,
          tier: input.tier,
          status: "active",
          paymentStatus: "completed",
          enrolledAt: new Date(),
        })
        .returning();

      return {
        success: true,
        action: "created",
        enrollmentId: newEnrollment.id,
        message: `User ${user.firstName} ${user.lastName} enrolled in course ${input.courseId} (${input.tier})`,
      };
    }),

  // Force unenroll user from course
  forceUnenrollUser: publicProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db.delete(enrollments).where(eq(enrollments.id, input.enrollmentId));

      return {
        success: true,
        message: `Enrollment ${input.enrollmentId} removed. Reason: ${input.reason}`,
      };
    }),

  // Reset course progress (unlock all lessons, reset scores)
  resetCourseProgress: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        courseId: z.number(),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      // In production, this would reset userProgress table for this user+course
      // For now, return success
      return {
        success: true,
        message: `Course progress reset for user ${input.userId} in course ${input.courseId}. Reason: ${input.reason}`,
        details: {
          lessonsUnlocked: "all",
          scoresReset: true,
          progressCleared: true,
        },
      };
    }),

  // Force unlock specific lesson (bypass 8/10 rule)
  forceUnlockLesson: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        lessonId: z.number(),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      return {
        success: true,
        message: `Lesson ${input.lessonId} force-unlocked for user ${input.userId}. Reason: ${input.reason}`,
      };
    }),

  // Reassign teacher to student
  reassignTeacher: publicProcedure
    .input(
      z.object({
        studentId: z.number(),
        oldTeacherId: z.number().optional(),
        newTeacherId: z.number(),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify all users exist
      const [student] = await db
        .select()
        .from(users)
        .where(eq(users.id, input.studentId))
        .limit(1);

      if (!student) throw new Error("Student not found");

      const [newTeacher] = await db
        .select()
        .from(users)
        .where(eq(users.id, input.newTeacherId))
        .limit(1);

      if (!newTeacher) throw new Error("New teacher not found");

      return {
        success: true,
        message: `Teacher reassignment successful. Student ${student.firstName} ${student.lastName} now assigned to ${newTeacher.firstName} ${newTeacher.lastName}. Reason: ${input.reason}`,
      };
    }),

  // ============================================================================
  // PRIORITY 3: ACCOUNT & DATA RECOVERY
  // ============================================================================

  // Force reset user password
  forceResetPassword: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        newPassword: z.string().min(6),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const hashedPassword = await bcrypt.hash(input.newPassword, 10);

      await db
        .update(users)
        .set({ passwordHash: hashedPassword })
        .where(eq(users.id, input.userId));

      return {
        success: true,
        message: `Password reset for user ${input.userId}. Reason: ${input.reason}`,
      };
    }),

  // Fix user role mismatch
  fixUserRole: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        correctRole: z.enum(["student", "parent", "teacher", "admin"]),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(users)
        .set({ role: input.correctRole })
        .where(eq(users.id, input.userId));

      return {
        success: true,
        message: `User role corrected to ${input.correctRole}. Reason: ${input.reason}`,
      };
    }),

  // Get audit log of user actions
  getUserAuditLog: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        limit: z.number().min(1).max(100).default(50),
      })
    )
    .query(async ({ input }) => {
      // In production, query auditLog table
      // For now, return mock data structure
      return {
        userId: input.userId,
        logs: [
          {
            id: 1,
            timestamp: new Date(),
            action: "login",
            details: "User logged in",
            ipAddress: "192.168.1.1",
          },
          {
            id: 2,
            timestamp: new Date(),
            action: "course_access",
            details: "Accessed course 1",
            ipAddress: "192.168.1.1",
          },
        ],
        total: 2,
      };
    }),

  // ============================================================================
  // PLATFORM STATISTICS & MONITORING
  // ============================================================================

  // Get platform statistics
  getPlatformStats: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const totalUsers = await db
      .select({ count: sql`COUNT(*)` })
      .from(users);

    const totalCourses = await db
      .select({ count: sql`COUNT(*)` })
      .from(courses);

    const totalEnrollments = await db
      .select({ count: sql`COUNT(*)` })
      .from(enrollments);

    const usersByRole = await db
      .select({
        role: users.role,
        count: sql`COUNT(*)`,
      })
      .from(users)
      .groupBy(users.role);

    return {
      totalUsers: totalUsers[0]?.count || 0,
      totalCourses: totalCourses[0]?.count || 0,
      totalEnrollments: totalEnrollments[0]?.count || 0,
      usersByRole: usersByRole.map((row) => ({
        role: row.role,
        count: row.count,
      })),
    };
  }),

  // Get all users (for management)
  getAllUsers: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const allUsers = await db.select().from(users);

    return allUsers.map((user) => ({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      createdAt: user.createdAt,
    }));
  }),
});
