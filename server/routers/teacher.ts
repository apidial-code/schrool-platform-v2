import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import {
  teacherProfiles,
  teacherAvailability,
  teacherBankAccounts,
  users,
  enrollments,
  zoomSessions,
  assignments,
  studentQuestions,
  messages,
  userProgress,
  lessons,
  resources,
} from "../../drizzle/schema";
import { eq, and, inArray, desc, or, sql } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

export const teacherRouter = router({
  // Apply to become a teacher
  applyAsTeacher: protectedProcedure
    .input(
      z.object({
        qualifications: z.string().min(10),
        experience: z.string().min(10),
        specializations: z.array(z.enum(["Year 5/6", "Year 7", "Year 8", "Year 9"])).min(1),
        timezone: z.string(),
        bio: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      // Check if user already has a teacher profile
      const existing = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (existing.length > 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "You have already applied as a teacher",
        });
      }

      // Create teacher profile
      await db.insert(teacherProfiles).values({
        userId: ctx.user.id,
        qualifications: input.qualifications,
        experience: input.experience,
        specializations: input.specializations.join(","),
        timezone: input.timezone,
        bio: input.bio || null,
        status: "pending",
        isActive: 1,
      });

      return { success: true, message: "Teacher application submitted successfully" };
    }),

  // Get current user's teacher profile
  getMyTeacherProfile: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const profile = await db
      .select()
      .from(teacherProfiles)
      .where(eq(teacherProfiles.userId, ctx.user.id))
      .limit(1);

    if (profile.length === 0) {
      return null;
    }

    return {
      ...profile[0],
      specializations: profile[0].specializations?.split(",") || [],
    };
  }),

  // Update teacher profile
  updateTeacherProfile: protectedProcedure
    .input(
      z.object({
        qualifications: z.string().min(10).optional(),
        experience: z.string().min(10).optional(),
        specializations: z.array(z.enum(["Year 5/6", "Year 7", "Year 8", "Year 9"])).optional(),
        timezone: z.string().optional(),
        bio: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      const profile = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (profile.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Teacher profile not found",
        });
      }

      const updateData: any = {};
      if (input.qualifications) updateData.qualifications = input.qualifications;
      if (input.experience) updateData.experience = input.experience;
      if (input.specializations) updateData.specializations = input.specializations.join(",");
      if (input.timezone) updateData.timezone = input.timezone;
      if (input.bio !== undefined) updateData.bio = input.bio;

      await db
        .update(teacherProfiles)
        .set(updateData)
        .where(eq(teacherProfiles.id, profile[0].id));

      return { success: true, message: "Profile updated successfully" };
    }),

  // Set teacher availability (weekly recurring slots)
  setAvailability: protectedProcedure
    .input(
      z.object({
        slots: z.array(
          z.object({
            dayOfWeek: z.number().min(0).max(6), // 0 = Sunday, 6 = Saturday
            startTime: z.string().regex(/^\d{2}:\d{2}$/), // HH:MM format
            endTime: z.string().regex(/^\d{2}:\d{2}$/),
            timezone: z.string(),
          })
        ),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      // Get teacher profile
      const profile = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (profile.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Teacher profile not found. Please apply as a teacher first.",
        });
      }

      const teacherId = profile[0].id;

      // Delete existing availability for this teacher
      await db.delete(teacherAvailability).where(eq(teacherAvailability.teacherId, teacherId));

      // Insert new availability slots
      if (input.slots.length > 0) {
        await db.insert(teacherAvailability).values(
          input.slots.map((slot) => ({
            teacherId,
            dayOfWeek: slot.dayOfWeek,
            startTime: slot.startTime,
            endTime: slot.endTime,
            timezone: slot.timezone,
          }))
        );
      }

      return { success: true, message: "Availability updated successfully" };
    }),

  // Get teacher availability
  getMyAvailability: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const profile = await db
      .select()
      .from(teacherProfiles)
      .where(eq(teacherProfiles.userId, ctx.user.id))
      .limit(1);

    if (profile.length === 0) {
      return [];
    }

    const availability = await db
      .select()
      .from(teacherAvailability)
      .where(eq(teacherAvailability.teacherId, profile[0].id));

    return availability;
  }),

  // Admin: Get all teacher applications (pending, approved, rejected)
  getAllTeachers: protectedProcedure
    .input(
      z
        .object({
          status: z.enum(["pending", "approved", "rejected", "all"]).optional(),
        })
        .optional()
    )
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      // Check if user is admin
      if (ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can view all teachers",
        });
      }

      const query = db
        .select({
          id: teacherProfiles.id,
          userId: teacherProfiles.userId,
          userName: users.name,
          userEmail: users.email,
          qualifications: teacherProfiles.qualifications,
          experience: teacherProfiles.experience,
          specializations: teacherProfiles.specializations,
          timezone: teacherProfiles.timezone,
          bio: teacherProfiles.bio,
          status: teacherProfiles.status,
          isActive: teacherProfiles.isActive,
          createdAt: teacherProfiles.createdAt,
          approvedAt: teacherProfiles.approvedAt,
          approvedBy: teacherProfiles.approvedBy,
        })
        .from(teacherProfiles)
        .leftJoin(users, eq(teacherProfiles.userId, users.id));

      const results = await query;

      // Filter by status if provided
      if (input?.status && input.status !== "all") {
        return results
          .filter((r: any) => r.status === input.status)
          .map((r: any) => ({
            ...r,
            specializations: r.specializations?.split(",") || [],
          }));
      }

      return results.map((r: any) => ({
        ...r,
        specializations: r.specializations?.split(",") || [],
      }));
    }),

  // Admin: Approve teacher application
  approveTeacher: protectedProcedure
    .input(
      z.object({
        teacherId: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      if (ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can approve teachers",
        });
      }

      await db
        .update(teacherProfiles)
        .set({
          status: "approved",
          approvedAt: new Date(),
          approvedBy: ctx.user.id,
        })
        .where(eq(teacherProfiles.id, input.teacherId));

      // Update user role to teacher
      const profile = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.id, input.teacherId))
        .limit(1);

      if (profile.length > 0) {
        await db
          .update(users)
          .set({ role: "teacher" })
          .where(eq(users.id, profile[0].userId));
      }

      return { success: true, message: "Teacher approved successfully" };
    }),

  // Admin: Reject teacher application
  rejectTeacher: protectedProcedure
    .input(
      z.object({
        teacherId: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      if (ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can reject teachers",
        });
      }

      await db
        .update(teacherProfiles)
        .set({
          status: "rejected",
        })
        .where(eq(teacherProfiles.id, input.teacherId));

      return { success: true, message: "Teacher application rejected" };
    }),

  // Admin: Toggle teacher active status
  toggleTeacherStatus: protectedProcedure
    .input(
      z.object({
        teacherId: z.number(),
        isActive: z.boolean(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      if (ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can change teacher status",
        });
      }

      await db
        .update(teacherProfiles)
        .set({
          isActive: input.isActive ? 1 : 0,
        })
        .where(eq(teacherProfiles.id, input.teacherId));

      return { success: true, message: `Teacher ${input.isActive ? "activated" : "deactivated"}` };
    }),

  // === TEACHER DASHBOARD ENDPOINTS ===

  // Get teacher's assigned students (Elite only)
  getAssignedStudents: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [teacherProfile] = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (!teacherProfile) {
        return [];
      }

      const assignedEnrollments = await db
        .select({
          enrollmentId: enrollments.id,
          studentId: enrollments.userId,
          studentName: users.name,
          studentEmail: users.email,
          courseId: enrollments.courseId,
          tier: enrollments.tier,
          startDate: enrollments.startDate,
          status: enrollments.status,
        })
        .from(enrollments)
        .innerJoin(users, eq(users.id, enrollments.userId))
        .where(
          and(
            eq(enrollments.assignedTeacherId, ctx.user.id),
            eq(enrollments.tier, "elite")
          )
        );

      const studentsWithProgress = await Promise.all(
        assignedEnrollments.map(async (enrollment) => {
          const progressRecords = await db
            .select()
            .from(userProgress)
            .where(eq(userProgress.userId, enrollment.studentId)) as any;

          const completedLessons = progressRecords.filter(p => p.completed === 1).length;
          const totalLessons = await db.select({ count: sql<number>`count(*)` }).from(lessons);

          const weekStart = new Date();
          weekStart.setDate(weekStart.getDate() - weekStart.getDay());
          weekStart.setHours(0, 0, 0, 0);

          const sessionsThisWeek = await db
            .select({ count: sql<number>`count(*)` })
            .from(zoomSessions)
            .where(
              and(
                eq(zoomSessions.studentId, enrollment.studentId),
                eq(zoomSessions.teacherId, ctx.user.id),
                sql`${zoomSessions.scheduledAt} >= ${weekStart}`
              )
            ) as any;

          const lastProgressResult = await db
            .select()
            .from(userProgress)
            .where(eq(userProgress.userId, enrollment.studentId))
            .orderBy(desc(userProgress.lastAttemptAt))
            .limit(1) as any;
          const lastProgress = lastProgressResult?.[0];

          return {
            ...enrollment,
            progress: totalLessons[0].count > 0 ? Math.round((completedLessons / totalLessons[0].count) * 100) : 0,
            completedLessons,
            totalLessons: totalLessons[0].count,
            sessionsThisWeek: sessionsThisWeek[0].count,
            lastActive: lastProgress?.lastAttemptAt || enrollment.startDate,
            needsAttention: sessionsThisWeek[0].count < 2,
          };
        })
      );

      return studentsWithProgress;
    }),

  // Get today's Zoom sessions
  getTodaySessions: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [teacherProfile] = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (!teacherProfile) {
        return [];
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const sessions = await db
        .select({
          id: zoomSessions.id,
          studentId: zoomSessions.studentId,
          studentName: users.name,
          scheduledAt: zoomSessions.scheduledAt,
          duration: zoomSessions.duration,
          zoomLink: zoomSessions.zoomLink,
          status: zoomSessions.status,
          sessionNumber: zoomSessions.sessionNumber,
        })
        .from(zoomSessions)
        .innerJoin(users, eq(users.id, zoomSessions.studentId))
        .where(
          and(
            eq(zoomSessions.teacherId, teacherProfile.id),
            sql`${zoomSessions.scheduledAt} >= ${today}`,
            sql`${zoomSessions.scheduledAt} < ${tomorrow}`
          )
        )
        .orderBy(zoomSessions.scheduledAt);

      return sessions;
    }),

  // Get pending assignments to grade
  getPendingAssignments: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [teacherProfile] = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (!teacherProfile) {
        return [];
      }

      const pendingAssignments = await db
        .select({
          id: assignments.id,
          title: assignments.title,
          studentId: assignments.studentId,
          studentName: users.name,
          submittedAt: assignments.submittedAt,
          submissionFileUrl: assignments.submissionFileUrl,
          submissionNotes: assignments.submissionNotes,
          dueDate: assignments.dueDate,
        })
        .from(assignments)
        .innerJoin(users, eq(users.id, assignments.studentId))
        .where(
          and(
            eq(assignments.teacherId, teacherProfile.id),
            eq(assignments.status, "submitted")
          )
        )
        .orderBy(assignments.submittedAt);

      return pendingAssignments;
    }),

  // Grade assignment
  gradeAssignment: protectedProcedure
    .input(z.object({
      assignmentId: z.number(),
      grade: z.number().min(0).max(100),
      feedback: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [teacherProfile] = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (!teacherProfile) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Teacher profile not found" });
      }

      const [assignment] = await db
        .select()
        .from(assignments)
        .where(eq(assignments.id, input.assignmentId))
        .limit(1);

      if (!assignment || assignment.teacherId !== teacherProfile.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Not authorized to grade this assignment" });
      }

      await db
        .update(assignments)
        .set({
          grade: input.grade,
          feedback: input.feedback,
          status: "graded",
          gradedAt: new Date(),
        })
        .where(eq(assignments.id, input.assignmentId));

      return { success: true };
    }),

  // Get student progress details
  getStudentProgress: protectedProcedure
    .input(z.object({ studentId: z.number() }))
    .query(async ({ ctx, input }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [teacherProfile] = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (!teacherProfile) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Teacher profile not found" });
      }

      const [enrollment] = await db
        .select()
        .from(enrollments)
        .where(
          and(
            eq(enrollments.userId, input.studentId),
            eq(enrollments.assignedTeacherId, teacherProfile.id)
          )
        )
        .limit(1);

      if (!enrollment) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Student not assigned to you" });
      }

      const progressRecords = await db
        .select({
          lessonId: userProgress.lessonId,
          lessonTitle: lessons.title,
          completed: userProgress.completed,
          easyScore: userProgress.easyScore,
          mediumScore: userProgress.mediumScore,
          challengingScore: userProgress.challengingScore,
          completedAt: userProgress.completedAt,
        })
        .from(userProgress)
        .leftJoin(lessons, eq(lessons.id, userProgress.lessonId))
        .where(eq(userProgress.userId, input.studentId))
        .orderBy(lessons.orderIndex);

      return progressRecords;
    }),

  // Get pending questions from students
  getPendingQuestions: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [teacherProfile] = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (!teacherProfile) {
        return [];
      }

      const assignedStudents = await db
        .select({ studentId: enrollments.userId })
        .from(enrollments)
        .where(eq(enrollments.assignedTeacherId, teacherProfile.id));

      const studentIds = assignedStudents.map(s => s.studentId);

      if (studentIds.length === 0) {
        return [];
      }

      const questions = await db
        .select({
          id: studentQuestions.id,
          studentId: studentQuestions.studentId,
          studentName: users.name,
          subject: studentQuestions.subject,
          questionText: studentQuestions.questionText,
          status: studentQuestions.status,
          createdAt: studentQuestions.createdAt,
        })
        .from(studentQuestions)
        .innerJoin(users, eq(users.id, studentQuestions.studentId))
        .where(
          and(
            inArray(studentQuestions.studentId, studentIds),
            eq(studentQuestions.status, "pending")
          )
        )
        .orderBy(studentQuestions.createdAt);

      return questions;
    }),

  // Answer student question
  answerQuestion: protectedProcedure
    .input(z.object({
      questionId: z.number(),
      responseText: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [teacherProfile] = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (!teacherProfile) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Teacher profile not found" });
      }

      await db
        .update(studentQuestions)
        .set({
          responseText: input.responseText,
          status: "answered",
          teacherId: teacherProfile.id,
          respondedAt: new Date(),
        })
        .where(eq(studentQuestions.id, input.questionId));

      return { success: true };
    }),

  // Get teacher's messages
  getMessages: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const teacherMessages = await db
        .select({
          id: messages.id,
          senderId: messages.senderId,
          senderName: users.name,
          subject: messages.subject,
          messageText: messages.messageText,
          isRead: messages.isRead,
          createdAt: messages.createdAt,
        })
        .from(messages)
        .innerJoin(users, eq(users.id, messages.senderId))
        .where(eq(messages.recipientId, ctx.user.id))
        .orderBy(desc(messages.createdAt));

      return teacherMessages;
    }),

  // Send message to student/parent
  sendMessage: protectedProcedure
    .input(z.object({
      recipientId: z.number(),
      subject: z.string(),
      messageText: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [result] = await db
        .insert(messages)
        .values({
          senderId: ctx.user.id,
          recipientId: input.recipientId,
          subject: input.subject,
          messageText: input.messageText,
        })
        .$returningId();

      return { success: true, messageId: result.id };
    }),

  // Get teacher resources
  getResources: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const teacherResources = await db
        .select()
        .from(resources)
        .where(or(eq(resources.targetRole, "teacher"), eq(resources.targetRole, "all")))
        .orderBy(desc(resources.createdAt));

      return teacherResources;
    }),

  // Get teacher stats
  getStats: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "teacher") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only teachers can access this" });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

      const [teacherProfile] = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (!teacherProfile) {
        return {
          totalStudents: 0,
          sessionsThisWeek: 0,
          pendingAssignments: 0,
          unreadMessages: 0,
        };
      }

      const totalStudents = await db
        .select({ count: sql<number>`count(*)` })
        .from(enrollments)
        .where(eq(enrollments.assignedTeacherId, teacherProfile.id));

      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      weekStart.setHours(0, 0, 0, 0);

      const sessionsThisWeek = await db
        .select({ count: sql<number>`count(*)` })
        .from(zoomSessions)
        .where(
          and(
            eq(zoomSessions.teacherId, teacherProfile.id),
            sql`${zoomSessions.scheduledAt} >= ${weekStart}`
          )
        );

      const pendingAssignments = await db
        .select({ count: sql<number>`count(*)` })
        .from(assignments)
        .where(
          and(
            eq(assignments.teacherId, teacherProfile.id),
            eq(assignments.status, "submitted")
          )
        );

      const unreadMessages = await db
        .select({ count: sql<number>`count(*)` })
        .from(messages)
        .where(
          and(
            eq(messages.recipientId, ctx.user.id),
            eq(messages.isRead, 0)
          )
        );

      return {
        totalStudents: totalStudents[0].count,
        sessionsThisWeek: sessionsThisWeek[0].count,
        pendingAssignments: pendingAssignments[0].count,
        unreadMessages: unreadMessages[0].count,
      };
    }),

  // Get dashboard stats (alias for getStats)
  getDashboardStats: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const teacherProfile = await db
      .select()
      .from(teacherProfiles)
      .where(eq(teacherProfiles.userId, ctx.user.id))
      .limit(1);

    if (teacherProfile.length === 0) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Teacher profile not found" });
    }

    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1);

    const totalStudents = await db
      .select({ count: sql<number>`count(*)` })
      .from(enrollments)
      .where(eq(enrollments.assignedTeacherId, teacherProfile[0].id));

    const sessionsThisWeek = await db
      .select({ count: sql<number>`count(*)` })
      .from(zoomSessions)
      .where(
        and(
          eq(zoomSessions.teacherId, teacherProfile[0].id),
          sql`${zoomSessions.scheduledAt} >= ${weekStart}`
        )
      );

    const pendingAssignments = await db
      .select({ count: sql<number>`count(*)` })
      .from(assignments)
      .where(
        and(
          eq(assignments.teacherId, teacherProfile[0].id),
          eq(assignments.status, "submitted")
        )
      );

    const unreadMessages = await db
      .select({ count: sql<number>`count(*)` })
      .from(messages)
      .where(
        and(
          eq(messages.recipientId, ctx.user.id),
          eq(messages.isRead, 0)
        )
      );

    return {
      totalStudents: totalStudents[0].count,
      sessionsThisWeek: sessionsThisWeek[0].count,
      pendingAssignments: pendingAssignments[0].count,
      unreadMessages: unreadMessages[0].count,
    };
  }),

  // Get upcoming Zoom sessions
  getUpcomingSessions: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const teacherProfile = await db
      .select()
      .from(teacherProfiles)
      .where(eq(teacherProfiles.userId, ctx.user.id))
      .limit(1);

    if (teacherProfile.length === 0) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Teacher profile not found" });
    }

    const sessions = await db
      .select({
        id: zoomSessions.id,
        scheduledAt: zoomSessions.scheduledAt,
        duration: zoomSessions.duration,
        sessionNumber: zoomSessions.sessionNumber,
        status: zoomSessions.status,
        zoomLink: zoomSessions.zoomLink,
        studentId: enrollments.userId,
        studentName: users.name,
      })
      .from(zoomSessions)
      .innerJoin(enrollments, eq(zoomSessions.enrollmentId, enrollments.id))
      .innerJoin(users, eq(enrollments.userId, users.id))
      .where(
        and(
          eq(zoomSessions.teacherId, teacherProfile[0].id),
          eq(zoomSessions.status, "scheduled"),
          sql`${zoomSessions.scheduledAt} >= ${new Date()}`
        )
      )
      .orderBy(zoomSessions.scheduledAt)
      .limit(50);

    return sessions;
  }),

  // Get analytics data
  getAnalytics: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const teacherProfile = await db
      .select()
      .from(teacherProfiles)
      .where(eq(teacherProfiles.userId, ctx.user.id))
      .limit(1);

    if (teacherProfile.length === 0) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Teacher profile not found" });
    }

    // Get assigned students
    const students = await db
      .select({
        studentId: enrollments.userId,
        studentName: users.name,
        enrollmentId: enrollments.id,
      })
      .from(enrollments)
      .innerJoin(users, eq(enrollments.userId, users.id))
      .where(eq(enrollments.assignedTeacherId, teacherProfile[0].id));

    const studentPerformance = [];
    let totalProgress = 0;
    let totalScore = 0;
    let totalSessions = 0;

    for (const student of students) {
      // Get progress
      const progress = await db
        .select()
        .from(userProgress)
        .where(eq(userProgress.userId, student.studentId));

      const completedLessons = progress.filter((p) => p.completed === 1).length;
      const totalLessons = await db.select({ count: sql<number>`count(*)` }).from(lessons);
      const progressPercentage = totalLessons[0].count > 0 ? Math.round((completedLessons / totalLessons[0].count) * 100) : 0;

      // Get average score from assignments
      const studentAssignments = await db
        .select()
        .from(assignments)
        .where(
          and(
            eq(assignments.studentId, student.studentId),
            eq(assignments.status, "graded")
          )
        );

      const avgScore = studentAssignments.length > 0
        ? Math.round(studentAssignments.reduce((sum, a) => sum + (a.grade || 0), 0) / studentAssignments.length)
        : 0;

      // Get completed sessions
      const completedSessions = await db
        .select({ count: sql<number>`count(*)` })
        .from(zoomSessions)
        .where(
          and(
            eq(zoomSessions.enrollmentId, student.enrollmentId),
            eq(zoomSessions.status, "completed")
          )
        );

      studentPerformance.push({
        name: student.studentName,
        progress: progressPercentage,
        averageScore: avgScore,
        sessionsCompleted: completedSessions[0].count,
        trend: avgScore >= 70 ? "up" : avgScore >= 50 ? "stable" : "down",
      });

      totalProgress += progressPercentage;
      totalScore += avgScore;
      totalSessions += completedSessions[0].count;
    }

    return {
      averageStudentProgress: students.length > 0 ? Math.round(totalProgress / students.length) : 0,
      averageAssignmentScore: students.length > 0 ? Math.round(totalScore / students.length) : 0,
      totalSessionsCompleted: totalSessions,
      studentPerformance,
    };
  }),

  // Get teacher's bank account details
  getBankAccount: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    // Get teacher profile
    const profile = await db
      .select()
      .from(teacherProfiles)
      .where(eq(teacherProfiles.userId, ctx.user.id))
      .limit(1);

    if (profile.length === 0) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Teacher profile not found" });
    }

    // Get bank account
    const bankAccount = await db
      .select()
      .from(teacherBankAccounts)
      .where(eq(teacherBankAccounts.teacherId, profile[0].id))
      .limit(1);

    return bankAccount.length > 0 ? bankAccount[0] : null;
  }),

  // Submit or update bank account details
  submitBankAccount: protectedProcedure
    .input(
      z.object({
        accountName: z.string().min(2),
        bsb: z.string().regex(/^\d{6}$/, "BSB must be 6 digits"),
        accountNumber: z.string().regex(/^\d{6,10}$/, "Account number must be 6-10 digits"),
        bankName: z.string().min(2),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      // Get teacher profile
      const profile = await db
        .select()
        .from(teacherProfiles)
        .where(eq(teacherProfiles.userId, ctx.user.id))
        .limit(1);

      if (profile.length === 0) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Teacher profile not found" });
      }

      // Check if bank account exists
      const existing = await db
        .select()
        .from(teacherBankAccounts)
        .where(eq(teacherBankAccounts.teacherId, profile[0].id))
        .limit(1);

      if (existing.length > 0) {
        // Update existing bank account (requires re-verification)
        await db
          .update(teacherBankAccounts)
          .set({
            accountName: input.accountName,
            bsb: input.bsb,
            accountNumber: input.accountNumber,
            bankName: input.bankName,
            verified: 0,
            verifiedAt: null,
            updatedAt: new Date(),
          })
          .where(eq(teacherBankAccounts.id, existing[0].id));

        return { success: true, message: "Bank account updated. Pending admin verification." };
      } else {
        // Create new bank account
        await db.insert(teacherBankAccounts).values({
          teacherId: profile[0].id,
          accountName: input.accountName,
          bsb: input.bsb,
          accountNumber: input.accountNumber,
          bankName: input.bankName,
          verified: 0,
        });

        return { success: true, message: "Bank account submitted for verification." };
      }
    }),
});
