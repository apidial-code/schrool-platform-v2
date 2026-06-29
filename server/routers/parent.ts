import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { 
  parentStudents, 
  userProgress, 
  lessons, 
  users,
  messages,
  achievements,
  lessonOverrides,
  studentQuestions,
  zoomSessions
} from "../../drizzle/schema";
import { eq, and, desc, or } from "drizzle-orm";

export const parentRouter = router({
  // Get all children linked to this parent
  getChildren: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // DEMO MODE: Return demo student if user is demo parent
    if (ctx.user.email === "parent@schrool.com") {
      const [demoStudent] = await db
        .select()
        .from(users)
        .where(eq(users.email, "student@schrool.com"))
        .limit(1);
      
      if (demoStudent) {
        return [demoStudent];
      }
    }

    // Get all student IDs linked to this parent
    const links = await db
      .select()
      .from(parentStudents)
      .where(eq(parentStudents.parentId, ctx.user.id));

    if (links.length === 0) {
      return [];
    }

    // Get student details
    const studentIds = links.map(link => link.studentId);
    const children = await db
      .select()
      .from(users)
      .where(eq(users.role, "student"));

    return children.filter(child => studentIds.includes(child.id));
  }),

  // Get child's overall progress and stats
  getChildProgress: protectedProcedure
    .input(z.object({ studentId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify parent-child relationship
      const [link] = await db
        .select()
        .from(parentStudents)
        .where(and(
          eq(parentStudents.parentId, ctx.user.id),
          eq(parentStudents.studentId, input.studentId)
        ))
        .limit(1);

      if (!link) {
        throw new Error("Not authorized to view this child's progress");
      }

      // Get all progress records
      const progressRecords = await db
        .select()
        .from(userProgress)
        .where(eq(userProgress.userId, input.studentId));

      // Get all lessons
      const allLessons = await db.select().from(lessons);

      // Calculate stats
      const totalLessons = allLessons.length;
      const completedLessons = progressRecords.filter(p => p.completed === 1).length;
      const progressPercentage = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

      // Calculate overall average score
      const scoresWithProgress = progressRecords.filter(p => p.totalAttempts > 0);
      const overallAverage = scoresWithProgress.length > 0
        ? scoresWithProgress.reduce((sum, p) => sum + (p.correctAnswers / p.totalAttempts) * 100, 0) / scoresWithProgress.length
        : 0;

      // Count perfect scores (all three levels completed with 8+ each)
      const perfectScores = progressRecords.filter(p => 
        p.easyCompleted === 1 && 
        p.mediumCompleted === 1 && 
        p.challengingCompleted === 1 &&
        (p.easyScore || 0) >= 8 &&
        (p.mediumScore || 0) >= 8 &&
        (p.challengingScore || 0) >= 8
      ).length;

      return {
        totalLessons,
        completedLessons,
        progressPercentage: Math.round(progressPercentage),
        overallAverage: Math.round(overallAverage),
        perfectScores,
        weeksCompleted: Math.floor(completedLessons / 1.5), // Approximate weeks
        progressRecords,
      };
    }),

  // Get child's assignment list with scores
  getChildAssignments: protectedProcedure
    .input(z.object({ studentId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify parent-child relationship
      const [link] = await db
        .select()
        .from(parentStudents)
        .where(and(
          eq(parentStudents.parentId, ctx.user.id),
          eq(parentStudents.studentId, input.studentId)
        ))
        .limit(1);

      if (!link) {
        throw new Error("Not authorized to view this child's assignments");
      }

      // Get all lessons with progress
      const allLessons = await db.select().from(lessons).orderBy(lessons.orderIndex);
      const progressRecords = await db
        .select()
        .from(userProgress)
        .where(eq(userProgress.userId, input.studentId));

      // Combine lessons with progress
      const assignments = allLessons.map(lesson => {
        const progress = progressRecords.find(p => p.lessonId === lesson.id);
        
        return {
          id: lesson.id,
          title: lesson.title,
          description: lesson.description,
          status: progress?.completed === 1 ? "completed" : progress ? "in_progress" : "upcoming",
          easyScore: progress?.easyScore || 0,
          mediumScore: progress?.mediumScore || 0,
          challengingScore: progress?.challengingScore || 0,
          overallScore: progress ? Math.round(((progress.easyScore || 0) + (progress.mediumScore || 0) + (progress.challengingScore || 0)) / 3) : 0,
          lastAttemptAt: progress?.lastAttemptAt,
          completedAt: progress?.completedAt,
        };
      });

      return assignments;
    }),

  // Get child's recent activity
  getChildActivity: protectedProcedure
    .input(z.object({ studentId: z.number(), limit: z.number().default(10) }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify parent-child relationship
      const [link] = await db
        .select()
        .from(parentStudents)
        .where(and(
          eq(parentStudents.parentId, ctx.user.id),
          eq(parentStudents.studentId, input.studentId)
        ))
        .limit(1);

      if (!link) {
        throw new Error("Not authorized to view this child's activity");
      }

      // Get recent progress updates
      const recentProgress = await db
        .select()
        .from(userProgress)
        .where(eq(userProgress.userId, input.studentId))
        .orderBy(desc(userProgress.lastAttemptAt))
        .limit(input.limit);

      // Get lesson details
      const lessonIds = recentProgress.map(p => p.lessonId);
      const lessonDetails = await db
        .select()
        .from(lessons)
        .where(eq(lessons.id, lessonIds[0])); // Simplified for now

      // Format activity feed
      const activities = recentProgress.map(progress => {
        const lesson = lessonDetails.find(l => l.id === progress.lessonId);
        return {
          type: progress.completed === 1 ? "completed" : "attempted",
          lessonTitle: lesson?.title || "Unknown Lesson",
          score: progress.correctAnswers,
          total: progress.totalAttempts,
          timestamp: progress.lastAttemptAt || progress.createdAt,
        };
      });

      return activities;
    }),

  // Unlock a lesson for child (parent override)
  unlockLessonForChild: protectedProcedure
    .input(z.object({
      studentId: z.number(),
      lessonId: z.number(),
      reason: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify parent-child relationship
      const [link] = await db
        .select()
        .from(parentStudents)
        .where(and(
          eq(parentStudents.parentId, ctx.user.id),
          eq(parentStudents.studentId, input.studentId)
        ))
        .limit(1);

      if (!link) {
        throw new Error("Not authorized to unlock lessons for this child");
      }

      // Create override record
      const [override] = await db.insert(lessonOverrides).values({
        studentId: input.studentId,
        lessonId: input.lessonId,
        parentId: ctx.user.id,
        reason: input.reason || "Parent override",
      }).$returningId();

      return { success: true, overrideId: override.id };
    }),

  // Get child's achievements
  getChildAchievements: protectedProcedure
    .input(z.object({ studentId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify parent-child relationship
      const [link] = await db
        .select()
        .from(parentStudents)
        .where(and(
          eq(parentStudents.parentId, ctx.user.id),
          eq(parentStudents.studentId, input.studentId)
        ))
        .limit(1);

      if (!link) {
        throw new Error("Not authorized to view this child's achievements");
      }

      const childAchievements = await db
        .select()
        .from(achievements)
        .where(eq(achievements.studentId, input.studentId))
        .orderBy(desc(achievements.earnedAt));

      return childAchievements;
    }),

  // Get upcoming Zoom sessions for child
  getUpcomingSessions: protectedProcedure
    .input(z.object({ studentId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify parent-child relationship
      const [link] = await db
        .select()
        .from(parentStudents)
        .where(and(
          eq(parentStudents.parentId, ctx.user.id),
          eq(parentStudents.studentId, input.studentId)
        ))
        .limit(1);

      if (!link) {
        throw new Error("Not authorized to view this child's sessions");
      }

      const upcomingSessions = await db
        .select()
        .from(zoomSessions)
        .where(and(
          eq(zoomSessions.studentId, input.studentId),
          eq(zoomSessions.status, "scheduled")
        ))
        .orderBy(zoomSessions.scheduledAt)
        .limit(8); // Show 4 weeks of sessions (2 per week)

      return upcomingSessions;
    }),

  // Send message to teacher
  sendMessageToTeacher: protectedProcedure
    .input(z.object({
      teacherId: z.number(),
      subject: z.string().min(1).max(255),
      messageText: z.string().min(1),
      studentId: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [message] = await db.insert(messages).values({
        senderId: ctx.user.id,
        recipientId: input.teacherId,
        subject: input.subject,
        messageText: input.messageText,
        parentId: ctx.user.id,
        studentId: input.studentId,
        isRead: 0,
      }).$returningId();

      return { success: true, messageId: message.id };
    }),

  // Get messages with teacher
  getMessages: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const parentMessages = await db
      .select()
      .from(messages)
      .where(or(
        eq(messages.senderId, ctx.user.id),
        eq(messages.recipientId, ctx.user.id)
      ))
      .orderBy(desc(messages.createdAt));

    return parentMessages;
  }),

  // Get unread message count
  getUnreadCount: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const unreadMessages = await db
      .select()
      .from(messages)
      .where(and(
        eq(messages.recipientId, ctx.user.id),
        eq(messages.isRead, 0)
      ));

    return { count: unreadMessages.length };
  }),

  // Mark message as read
  markMessageRead: protectedProcedure
    .input(z.object({ messageId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db.update(messages).set({
        isRead: 1,
        readAt: new Date(),
      }).where(and(
        eq(messages.id, input.messageId),
        eq(messages.recipientId, ctx.user.id)
      ));

      return { success: true };
    }),

  // Get child's created questions
  getChildQuestions: protectedProcedure
    .input(z.object({ studentId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify parent-child relationship
      const [link] = await db
        .select()
        .from(parentStudents)
        .where(and(
          eq(parentStudents.parentId, ctx.user.id),
          eq(parentStudents.studentId, input.studentId)
        ))
        .limit(1);

      if (!link) {
        throw new Error("Not authorized to view this child's questions");
      }

      const questions = await db
        .select()
        .from(studentQuestions)
        .where(eq(studentQuestions.studentId, input.studentId))
        .orderBy(desc(studentQuestions.createdAt));

      return questions;
    }),
});
