import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { eq, and, desc, sql, count } from "drizzle-orm";
import { getDb } from "../db";
import {
  users,
  teacherProfiles,
  enrollments,
  parentStudents,
  userProgress,
  messages,
  zoomSessions,
  teacherBankAccounts,
  teacherPayments,
  teacherCompliance,
  teacherDocuments,
  assessmentAttempts,
  teacherCertifications,
} from "../../drizzle/schema";
import { protectedProcedure, router } from "../_core/trpc";
import { generatePaymentReportPDF } from "../pdfGenerator";
import { impersonationLogs } from "../../drizzle/schema";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Admin access required",
    });
  }
  return next({ ctx });
});

export const adminRouter = router({
  // Dashboard Overview Stats
  getDashboardStats: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    const [
      totalUsersResult,
      activeStudentsResult,
      activeTeachersResult,
      totalEnrollmentsResult,
      pendingTeachersResult,
    ] = await Promise.all([
      db.select({ count: count() }).from(users),
      db
        .select({ count: count() })
        .from(users)
        .where(eq(users.role, "student")),
      db
        .select({ count: count() })
        .from(teacherProfiles)
        .where(eq(teacherProfiles.status, "approved")),
      db.select({ count: count() }).from(enrollments),
      db
        .select({ count: count() })
        .from(teacherProfiles)
        .where(eq(teacherProfiles.status, "pending")),
    ]);

    return {
      totalUsers: totalUsersResult[0]?.count || 0,
      activeStudents: activeStudentsResult[0]?.count || 0,
      activeTeachers: activeTeachersResult[0]?.count || 0,
      totalEnrollments: totalEnrollmentsResult[0]?.count || 0,
      pendingTeachers: pendingTeachersResult[0]?.count || 0,
    };
  }),

  // Get recent activity
  getRecentActivity: adminProcedure
    .input(
      z.object({
        limit: z.number().optional().default(20),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      const recentUsers = await db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          role: users.role,
          createdAt: users.createdAt,
          type: sql<string>`'user_joined'`,
        })
        .from(users)
        .orderBy(desc(users.createdAt))
        .limit(input.limit);

      return recentUsers.map((item) => ({
        id: item.id,
        description: `${item.name} joined as ${item.role}`,
        timestamp: item.createdAt,
        type: item.type,
        user: {
          name: item.name,
          email: item.email,
          role: item.role,
        },
      }));
    }),

  // User Management
  getAllUsers: adminProcedure
    .input(
      z.object({
        role: z.enum(["student", "parent", "teacher", "admin"]).optional(),
        status: z.enum(["active", "inactive"]).optional(),
        search: z.string().optional(),
      })
    )
    .query(async ({ input }: { input: any }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      let query = db.select().from(users); // Apply filters
      const conditions = [];
      if (input.role) {
        conditions.push(eq(users.role, input.role));
      }
      // Status field removed - all users are active by default

      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as any;
      }

      const allUsers = await query.orderBy(desc(users.createdAt));

      // Apply search filter in memory (simple implementation)
      if (input.search) {
        const searchLower = input.search.toLowerCase();
        return allUsers.filter(
          (user) =>
            user.name?.toLowerCase().includes(searchLower) ||
            user.email?.toLowerCase().includes(searchLower)
        );
      }

      return allUsers;
    }),

  // Get user details
  getUserDetails: adminProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      const userResult = await db
        .select()
        .from(users)
        .where(eq(users.id, input.userId))
        .limit(1);
      
      const user = userResult[0];

      if (!user) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "User not found",
        });
      }

      // Get additional info based on role
      let additionalInfo = {};

      if (user.role === "teacher") {
        const teacherProfileResult = await db
          .select()
          .from(teacherProfiles)
          .where(eq(teacherProfiles.userId, user.id))
          .limit(1);
        additionalInfo = { teacherProfile: teacherProfileResult[0] };
      } else if (user.role === "student") {
        const studentEnrollments = await db
          .select()
          .from(enrollments)
          .where(eq(enrollments.userId, user.id));
        additionalInfo = { enrollments: studentEnrollments };
      } else if (user.role === "parent") {
        const children = await db
          .select({
            studentId: parentStudents.studentId,
            student: users,
          })
          .from(parentStudents)
          .innerJoin(users, eq(users.id, parentStudents.studentId))
          .where(eq(parentStudents.parentId, user.id));
        additionalInfo = { children };
      }

      return {
        ...user,
        ...additionalInfo,
      };
    }),

  // Create user
  createUser: adminProcedure
    .input(
      z.object({
        email: z.string().email(),
        name: z.string(),
        role: z.enum(["student", "parent", "teacher", "admin"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      // Check if user already exists
      const existingResult = await db
        .select()
        .from(users)
        .where(eq(users.email, input.email))
        .limit(1);
      
      const existing = existingResult[0];

      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "User with this email already exists",
        });
      }

      // Generate openId for manual user creation
      const openId = `manual_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      
      const newUser = await db
        .insert(users)
        .values({
          openId,
          email: input.email,
          name: input.name,
          role: input.role,
          loginMethod: "manual",
        })
        .$returningId();

      return { success: true, userId: newUser[0].id };
    }),

  // Update user
  updateUser: adminProcedure
    .input(
      z.object({
        userId: z.number(),
        name: z.string().optional(),
        email: z.string().email().optional(),
        role: z.enum(["student", "parent", "teacher", "admin"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      const { userId, ...updates } = input;

      await db.update(users).set(updates).where(eq(users.id, userId));

      return { success: true };
    }),

  // Delete user
  deleteUser: adminProcedure
    .input(z.object({ userId: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      await db.delete(users).where(eq(users.id, input.userId));

      return { success: true };
    }),

  // Teacher Management
  getPendingTeachers: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    const pending = await db
      .select({
        profile: teacherProfiles,
        user: users,
      })
      .from(teacherProfiles)
      .innerJoin(users, eq(users.id, teacherProfiles.userId))
      .where(eq(teacherProfiles.status, "pending"))
      .orderBy(desc(teacherProfiles.createdAt));

    return pending;
  }),

  // Approve teacher
  approveTeacher: adminProcedure
    .input(z.object({ userId: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      await db
        .update(teacherProfiles)
        .set({ status: "approved" })
        .where(eq(teacherProfiles.userId, input.userId));

      await db
        .update(users)
        .set({ role: "teacher" })
        .where(eq(users.id, input.userId));

      return { success: true };
    }),

  // Reject teacher
  rejectTeacher: adminProcedure
    .input(
      z.object({
        userId: z.number(),
        reason: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      await db
        .update(teacherProfiles)
        .set({ status: "rejected" })
        .where(eq(teacherProfiles.userId, input.userId));

      return { success: true };
    }),

  // Get all teachers
  getAllTeachers: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    const teachers = await db
      .select({
        profile: teacherProfiles,
        user: users,
      })
      .from(teacherProfiles)
      .innerJoin(users, eq(users.id, teacherProfiles.userId))
      .orderBy(desc(teacherProfiles.createdAt));

    return teachers;
  }),

  // Student Management
  getStudentList: adminProcedure
    .input(
      z.object({
        tier: z.enum(["standard", "elite"]).optional(),
        search: z.string().optional(),
      })
    )
    .query(async ({ input }: { input: any }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      const students = await db
        .select({
          user: users,
          enrollment: enrollments,
        })
        .from(users)
        .leftJoin(enrollments, eq(enrollments.userId, users.id))
        .where(eq(users.role, "student"))
        .orderBy(desc(users.createdAt));

      // Filter by tier if specified
      let filtered = students;
      if (input.tier) {
        filtered = students.filter((s: any) => s.enrollment?.tier === input.tier);
      }

      // Search filter
      if (input.search) {
        const searchLower = input.search.toLowerCase();
        filtered = filtered.filter(
          (s: any) =>
            s.user.name?.toLowerCase().includes(searchLower) ||
            s.user.email.toLowerCase().includes(searchLower)
        );
      }

      return filtered;
    }),

  // Parent Management
  getParentList: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    const parents = await db
      .select({
        parent: users,
        children: sql<number>`COUNT(${parentStudents.studentId})`,
      })
      .from(users)
      .leftJoin(parentStudents, eq(parentStudents.parentId, users.id))
      .where(eq(users.role, "parent"))
      .groupBy(users.id)
      .orderBy(desc(users.createdAt));

    return parents;
  }),

  // Analytics
  getAnalytics: adminProcedure
    .input(
      z.object({
        period: z.enum(["week", "month", "year"]).optional().default("month"),
      })
    )
    .query(async () => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      // Enrollment trends
      const enrollmentTrends = await db
        .select({
          tier: enrollments.tier,
          count: count(),
        })
        .from(enrollments)
        .groupBy(enrollments.tier);

      // Student progress statistics
      const progressStats = await db
        .select({
          completed: count(),
        })
        .from(userProgress)
        .where(eq(userProgress.completed, 1));

      // Teacher performance (average students per teacher)
      const teacherStats = await db
        .select({
          teacherId: enrollments.assignedTeacherId,
          studentCount: count(),
        })
        .from(enrollments)
        .groupBy(enrollments.assignedTeacherId);

      return {
        enrollmentTrends,
        progressStats: progressStats[0] || { completed: 0 },
        teacherStats,
      };
    }),

  // Communication Hub
  sendBroadcastMessage: adminProcedure
    .input(
      z.object({
        subject: z.string(),
        messageText: z.string(),
        recipients: z.enum(["all", "students", "parents", "teachers"]),
      })
    )
    .mutation(async ({ input, ctx }: { input: any; ctx: any }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      
      // Get recipient user IDs based on role filter
      let recipientUsers;
      if (input.recipients === "all") {
        recipientUsers = await db.select({ id: users.id }).from(users);
      } else {
        const roleMap: Record<string, string> = {
          students: "student",
          parents: "parent",
          teachers: "teacher",
        };
        recipientUsers = await db
          .select({ id: users.id })
          .from(users)
          .where(eq(users.role, roleMap[input.recipients] as any));
      }

      // Insert broadcast messages
      const messageInserts = recipientUsers.map((recipient: { id: number }) => ({
        senderId: ctx.user.id,
        recipientId: recipient.id,
        subject: input.subject,
        messageText: input.messageText,
        isRead: 0,
      }));

      if (messageInserts.length > 0) {
        await db.insert(messages).values(messageInserts);
      }

      return {
        success: true,
        recipientCount: messageInserts.length,
      };
    }),

  // Teacher Session Tracking
  getTeacherSessions: adminProcedure
    .input(
      z.object({
        teacherId: z.number(),
        periodType: z.enum(["week", "fortnight", "month"]).optional().default("month"),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Calculate date range based on period type
      let start: Date;
      let end: Date = new Date();

      if (input.startDate && input.endDate) {
        start = new Date(input.startDate);
        end = new Date(input.endDate);
      } else {
        const now = new Date();
        if (input.periodType === "week") {
          start = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        } else if (input.periodType === "fortnight") {
          start = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
        } else {
          start = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        }
      }

      const sessions = await db
        .select()
        .from(zoomSessions)
        .where(
          and(
            eq(zoomSessions.teacherId, input.teacherId),
            eq(zoomSessions.status, "completed"),
            sql`${zoomSessions.completedAt} >= ${start}`,
            sql`${zoomSessions.completedAt} <= ${end}`
          )
        )
        .orderBy(desc(zoomSessions.completedAt));

      return {
        sessions,
        totalSessions: sessions.length,
        periodStart: start,
        periodEnd: end,
      };
    }),

  // Calculate Teacher Payment
  calculateTeacherPayment: adminProcedure
    .input(
      z.object({
        teacherId: z.number(),
        periodStart: z.string(),
        periodEnd: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const start = new Date(input.periodStart);
      const end = new Date(input.periodEnd);

      // Get completed sessions in period
      const sessions = await db
        .select()
        .from(zoomSessions)
        .where(
          and(
            eq(zoomSessions.teacherId, input.teacherId),
            eq(zoomSessions.status, "completed"),
            sql`${zoomSessions.completedAt} >= ${start}`,
            sql`${zoomSessions.completedAt} <= ${end}`
          )
        );

      const totalSessions = sessions.length;
      const ratePerSession = 30.0; // $30 per session
      const totalAmount = totalSessions * ratePerSession;

      // Create payment record
      const payment = await db
        .insert(teacherPayments)
        .values({
          teacherId: input.teacherId,
          periodStart: start,
          periodEnd: end,
          totalSessions,
          ratePerSession: ratePerSession.toString(),
          totalAmount: totalAmount.toString(),
          status: "pending",
        })
        .$returningId();

      return {
        success: true,
        paymentId: payment[0].id,
        totalSessions,
        totalAmount,
      };
    }),

  // Get Teacher Payments
  getTeacherPayments: adminProcedure
    .input(
      z.object({
        teacherId: z.number().optional(),
        status: z.enum(["pending", "approved", "paid", "failed"]).optional(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      let query = db.select().from(teacherPayments);

      const conditions = [];
      if (input.teacherId) {
        conditions.push(eq(teacherPayments.teacherId, input.teacherId));
      }
      if (input.status) {
        conditions.push(eq(teacherPayments.status, input.status));
      }

      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as any;
      }

      const payments = await query.orderBy(desc(teacherPayments.createdAt));

      return payments;
    }),

  // Approve Payment
  approvePayment: adminProcedure
    .input(z.object({ paymentId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(teacherPayments)
        .set({
          status: "approved",
          approvedBy: ctx.user.id,
          approvedAt: new Date(),
        })
        .where(eq(teacherPayments.id, input.paymentId));

      return { success: true };
    }),

  // Process Payment (mark as paid)
  processPayment: adminProcedure
    .input(
      z.object({
        paymentId: z.number(),
        paymentMethod: z.string(),
        paymentReference: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(teacherPayments)
        .set({
          status: "paid",
          paidAt: new Date(),
          paymentMethod: input.paymentMethod,
          paymentReference: input.paymentReference,
        })
        .where(eq(teacherPayments.id, input.paymentId));

      return { success: true };
    }),

  // Get Teacher Bank Account
  getTeacherBankAccount: adminProcedure
    .input(z.object({ teacherId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const account = await db
        .select()
        .from(teacherBankAccounts)
        .where(eq(teacherBankAccounts.teacherId, input.teacherId))
        .limit(1);

      return account[0] || null;
    }),

  // Update Teacher Bank Account
  updateTeacherBankAccount: adminProcedure
    .input(
      z.object({
        teacherId: z.number(),
        accountName: z.string(),
        bsb: z.string(),
        accountNumber: z.string(),
        bankName: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Check if account exists
      const existing = await db
        .select()
        .from(teacherBankAccounts)
        .where(eq(teacherBankAccounts.teacherId, input.teacherId))
        .limit(1);

      if (existing.length > 0) {
        // Update existing
        await db
          .update(teacherBankAccounts)
          .set({
            accountName: input.accountName,
            bsb: input.bsb,
            accountNumber: input.accountNumber,
            bankName: input.bankName,
            verified: 0, // Reset verification on update
          })
          .where(eq(teacherBankAccounts.teacherId, input.teacherId));
      } else {
        // Create new
        await db.insert(teacherBankAccounts).values({
          teacherId: input.teacherId,
          accountName: input.accountName,
          bsb: input.bsb,
          accountNumber: input.accountNumber,
          bankName: input.bankName,
        });
      }

      return { success: true };
    }),

  // Verify Bank Account
  verifyBankAccount: adminProcedure
    .input(z.object({ teacherId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(teacherBankAccounts)
        .set({
          verified: 1,
          verifiedAt: new Date(),
          verifiedBy: ctx.user.id,
        })
        .where(eq(teacherBankAccounts.teacherId, input.teacherId));

      return { success: true };
    }),

  // Get All Messages (admin can view all)
  getAllMessages: adminProcedure
    .input(
      z.object({
        limit: z.number().optional().default(50),
        unreadOnly: z.boolean().optional().default(false),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      let query = db.select().from(messages);

      if (input.unreadOnly) {
        query = query.where(eq(messages.isRead, 0)) as any;
      }

      const allMessages = await query
        .orderBy(desc(messages.createdAt))
        .limit(input.limit);

      return allMessages;
    }),

  // Get Teacher Certification Status
  getTeacherCertificationStatus: adminProcedure
    .input(z.object({ teacherId: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [compliance, documents, attempts, certifications] = await Promise.all([
        db
          .select()
          .from(teacherCompliance)
          .where(eq(teacherCompliance.teacherId, input.teacherId))
          .limit(1),
        db
          .select()
          .from(teacherDocuments)
          .where(eq(teacherDocuments.teacherId, input.teacherId)),
        db
          .select()
          .from(assessmentAttempts)
          .where(eq(assessmentAttempts.teacherId, input.teacherId))
          .orderBy(desc(assessmentAttempts.completedAt)),
        db
          .select()
          .from(teacherCertifications)
          .where(eq(teacherCertifications.teacherId, input.teacherId))
          .orderBy(desc(teacherCertifications.completedAt)),
      ]);

      return {
        compliance: compliance[0] || null,
        documents,
        attempts,
        certifications,
      };
    }),

  // Approve Teacher Document
  approveTeacherDocument: adminProcedure
    .input(z.object({ documentId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(teacherDocuments)
        .set({
          verificationStatus: "approved",
          verifiedBy: ctx.user.id,
          verifiedAt: new Date(),
        })
        .where(eq(teacherDocuments.id, input.documentId));

      return { success: true };
    }),

  // Reject Teacher Document
  rejectTeacherDocument: adminProcedure
    .input(
      z.object({
        documentId: z.number(),
        reason: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(teacherDocuments)
        .set({
          verificationStatus: "rejected",
          verifiedBy: ctx.user.id,
          verifiedAt: new Date(),
          rejectionReason: input.reason,
        })
        .where(eq(teacherDocuments.id, input.documentId));

      return { success: true };
    }),

  // Generate Payment Report (CSV format)
  generatePaymentReport: adminProcedure
    .input(
      z.object({
        teacherId: z.number().optional(),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        status: z.enum(["pending", "approved", "paid", "failed"]).optional(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Build query conditions
      let query = db
        .select({
          paymentId: teacherPayments.id,
          teacherId: teacherPayments.teacherId,
          teacherName: users.name,
          teacherEmail: users.email,
          periodStart: teacherPayments.periodStart,
          periodEnd: teacherPayments.periodEnd,
          totalSessions: teacherPayments.totalSessions,
          ratePerSession: teacherPayments.ratePerSession,
          totalAmount: teacherPayments.totalAmount,
          status: teacherPayments.status,
          paymentMethod: teacherPayments.paymentMethod,
          paymentReference: teacherPayments.paymentReference,
          approvedAt: teacherPayments.approvedAt,
          paidAt: teacherPayments.paidAt,
          bankName: teacherBankAccounts.bankName,
          bsb: teacherBankAccounts.bsb,
          accountNumber: teacherBankAccounts.accountNumber,
          createdAt: teacherPayments.createdAt,
        })
        .from(teacherPayments)
        .leftJoin(teacherProfiles, eq(teacherPayments.teacherId, teacherProfiles.id))
        .leftJoin(users, eq(teacherProfiles.userId, users.id))
        .leftJoin(teacherBankAccounts, eq(teacherPayments.teacherId, teacherBankAccounts.teacherId));

      // Apply filters
      const conditions = [];
      if (input.teacherId) {
        conditions.push(eq(teacherPayments.teacherId, input.teacherId));
      }
      if (input.status) {
        conditions.push(eq(teacherPayments.status, input.status));
      }
      if (input.startDate) {
        conditions.push(sql`${teacherPayments.periodStart} >= ${input.startDate}`);
      }
      if (input.endDate) {
        conditions.push(sql`${teacherPayments.periodEnd} <= ${input.endDate}`);
      }

      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as any;
      }

      const payments = await query.orderBy(desc(teacherPayments.createdAt));

      // Generate CSV content
      const headers = [
        "Payment ID",
        "Teacher ID",
        "Teacher Name",
        "Teacher Email",
        "Period Start",
        "Period End",
        "Total Sessions",
        "Rate Per Session",
        "Total Amount",
        "Status",
        "Payment Method",
        "Payment Reference",
        "Bank Name",
        "BSB",
        "Account Number",
        "Approved At",
        "Paid At",
        "Created At",
      ];

      const rows = payments.map((p) => [
        p.paymentId,
        p.teacherId,
        p.teacherName || "N/A",
        p.teacherEmail || "N/A",
        p.periodStart ? new Date(p.periodStart).toISOString().split("T")[0] : "N/A",
        p.periodEnd ? new Date(p.periodEnd).toISOString().split("T")[0] : "N/A",
        p.totalSessions,
        p.ratePerSession,
        p.totalAmount,
        p.status,
        p.paymentMethod || "N/A",
        p.paymentReference || "N/A",
        p.bankName || "N/A",
        p.bsb || "N/A",
        p.accountNumber || "N/A",
        p.approvedAt ? new Date(p.approvedAt).toISOString() : "N/A",
        p.paidAt ? new Date(p.paidAt).toISOString() : "N/A",
        p.createdAt ? new Date(p.createdAt).toISOString() : "N/A",
      ]);

      const csvContent = [
        headers.join(","),
        ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
      ].join("\n");

      return {
        csvContent,
        totalPayments: payments.length,
        totalAmount: payments.reduce((sum, p) => sum + parseFloat(p.totalAmount.toString()), 0),
      };
    }),

  // Generate Payment Report (PDF format)
  generatePaymentPDF: adminProcedure
    .input(
      z.object({
        teacherId: z.number().optional(),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        status: z.enum(["pending", "approved", "paid", "failed"]).optional(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Build query conditions (same as CSV report)
      let query = db
        .select({
          paymentId: teacherPayments.id,
          teacherId: teacherPayments.teacherId,
          teacherName: users.name,
          teacherEmail: users.email,
          periodStart: teacherPayments.periodStart,
          periodEnd: teacherPayments.periodEnd,
          totalSessions: teacherPayments.totalSessions,
          ratePerSession: teacherPayments.ratePerSession,
          totalAmount: teacherPayments.totalAmount,
          status: teacherPayments.status,
          paymentMethod: teacherPayments.paymentMethod,
          paymentReference: teacherPayments.paymentReference,
          approvedAt: teacherPayments.approvedAt,
          paidAt: teacherPayments.paidAt,
          bankName: teacherBankAccounts.bankName,
          bsb: teacherBankAccounts.bsb,
          accountNumber: teacherBankAccounts.accountNumber,
          createdAt: teacherPayments.createdAt,
        })
        .from(teacherPayments)
        .leftJoin(teacherProfiles, eq(teacherPayments.teacherId, teacherProfiles.id))
        .leftJoin(users, eq(teacherProfiles.userId, users.id))
        .leftJoin(teacherBankAccounts, eq(teacherPayments.teacherId, teacherBankAccounts.teacherId));

      // Apply filters
      const conditions = [];
      if (input.teacherId) {
        conditions.push(eq(teacherPayments.teacherId, input.teacherId));
      }
      if (input.status) {
        conditions.push(eq(teacherPayments.status, input.status));
      }
      if (input.startDate) {
        conditions.push(sql`${teacherPayments.periodStart} >= ${input.startDate}`);
      }
      if (input.endDate) {
        conditions.push(sql`${teacherPayments.periodEnd} <= ${input.endDate}`);
      }

      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as typeof query;
      }

      const payments = await query;

      // Calculate totals
      const totalPayments = payments.length;
      const totalAmount = payments.reduce((sum, p) => sum + parseFloat(p.totalAmount.toString()), 0);

      // Format data for PDF
      const formattedPayments = payments.map((p) => ({
        id: p.paymentId,
        teacherId: p.teacherId,
        teacherName: p.teacherName || "Unknown",
        teacherEmail: p.teacherEmail || "Unknown",
        periodStart: p.periodStart ? new Date(p.periodStart).toLocaleDateString() : "N/A",
        periodEnd: p.periodEnd ? new Date(p.periodEnd).toLocaleDateString() : "N/A",
        totalSessions: p.totalSessions,
        ratePerSession: p.ratePerSession.toString(),
        totalAmount: p.totalAmount.toString(),
        status: p.status,
        paymentMethod: p.paymentMethod,
        paymentReference: p.paymentReference,
        bankName: p.bankName,
        bsb: p.bsb,
        accountNumber: p.accountNumber,
        approvedAt: p.approvedAt ? p.approvedAt.toISOString() : null,
        paidAt: p.paidAt ? p.paidAt.toISOString() : null,
        createdAt: p.createdAt.toISOString(),
      }));

      // Generate PDF
      const pdfBuffer = generatePaymentReportPDF({
        payments: formattedPayments,
        filters: input,
        totalPayments,
        totalAmount,
      });

      // Return PDF as base64
      return {
        pdfBase64: pdfBuffer.toString("base64"),
        totalPayments,
        totalAmount,
      };
    }),

  // Log Impersonation Start
  logImpersonationStart: adminProcedure
    .input(
      z.object({
        targetUserId: z.number(),
        targetUserName: z.string(),
        targetUserRole: z.enum(["student", "parent", "teacher", "admin"]),
        reason: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const values: any = {
        adminId: ctx.user.id,
        adminName: ctx.user.name,
        targetUserId: input.targetUserId,
        targetUserName: input.targetUserName,
        targetUserRole: input.targetUserRole,
      };
      if (input.reason) {
        values.reason = input.reason;
      }
      const result = await db.insert(impersonationLogs).values(values);

      return { logId: Number(result[0].insertId) };
    }),

  // Log Impersonation End
  logImpersonationEnd: adminProcedure
    .input(
      z.object({
        logId: z.number(),
        durationSeconds: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(impersonationLogs)
        .set({
          endedAt: new Date(),
          durationSeconds: input.durationSeconds,
        })
        .where(eq(impersonationLogs.id, input.logId));

      return { success: true };
    }),

  // Get Impersonation Logs
  getImpersonationLogs: adminProcedure
    .input(
      z.object({
        adminId: z.number().optional(),
        targetUserId: z.number().optional(),
        targetUserRole: z.enum(["student", "parent", "teacher", "admin"]).optional(),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        limit: z.number().default(100),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Build query conditions
      let query = db.select().from(impersonationLogs);

      const conditions = [];
      if (input.adminId) {
        conditions.push(eq(impersonationLogs.adminId, input.adminId));
      }
      if (input.targetUserId) {
        conditions.push(eq(impersonationLogs.targetUserId, input.targetUserId));
      }
      if (input.targetUserRole) {
        conditions.push(eq(impersonationLogs.targetUserRole, input.targetUserRole));
      }
      if (input.startDate) {
        conditions.push(sql`${impersonationLogs.startedAt} >= ${input.startDate}`);
      }
      if (input.endDate) {
        conditions.push(sql`${impersonationLogs.startedAt} <= ${input.endDate}`);
      }

      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as typeof query;
      }

      const logs = await query.orderBy(desc(impersonationLogs.startedAt)).limit(input.limit);

      return logs;
    }),
});

