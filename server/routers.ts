import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { 
  getDb, 
  getUserByOpenId,
  getAllLessons,
  getLessonById,
  getExercisesByLessonId,
  getUserProgress,
  getLessonProgress,
  updateLessonProgress,
  canProgressToLesson,
} from "./db";
import { users, magicLinkTokens } from "../drizzle/schema";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { randomBytes } from "crypto";
import { resources } from "../drizzle/schema";
import { z } from "zod";
import { enrollmentRouter } from "./routers/enrollment";
import { enrollmentNewRouter } from "./routers/enrollmentNew";
import { teacherRouter } from "./routers/teacher";
import { notesRouter } from "./routers/notes";
import { questionsRouter } from "./routers/questions";
import { parentRouter } from "./routers/parent";
import { adminRouter } from "./routers/admin";
import { diagnosticRouter } from "./routers/diagnostic";
import { zoomRouter } from "./routers/zoom";
import { teacherOnboardingRouter } from "./routers/teacherOnboarding";
import { emailManagementRouter } from "./routers/emailManagement";
import { reportRouter } from "./routers/reports";
import { emailReportsRouter } from "./routers/emailReports";
import { smsRouter } from "./routers/sms";
import { promoCodeRouter } from "./routers/promoCode";
import { paymentsRouter } from "./routers/payments";
import { superAdminRouter } from "./routers/superAdmin";
import { superAdminDelegationRouter } from "./routers/superAdminDelegation";
import { TRPCError } from "@trpc/server";
import { eq, sql } from "drizzle-orm";

// ============================================================================
// NOTE: Achievement Badges, Certificates & Leaderboard routers temporarily
// disabled due to Drizzle ORM type issues. Will be fixed after board presentation.
// ============================================================================

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  enrollment: enrollmentRouter,
  enrollmentNew: enrollmentNewRouter,
  diagnostic: diagnosticRouter,
  teacher: teacherRouter,
  notes: notesRouter,
  questions: questionsRouter,
  parent: parentRouter,
  admin: adminRouter,
  zoom: zoomRouter,
  email: emailManagementRouter,
  emailReports: emailReportsRouter,
  reports: reportRouter,
  sms: smsRouter,
  promoCode: promoCodeRouter,
  payments: paymentsRouter,
  superAdmin: superAdminRouter,
  superAdminDelegation: superAdminDelegationRouter,
  teacherOnboarding: teacherOnboardingRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    updateRole: protectedProcedure
      .input(z.object({ role: z.enum(["student", "parent", "teacher", "admin"]) }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.update(users).set({ role: input.role, roleSelected: 1 }).where(eq(users.id, ctx.user.id));
        return { role: input.role };
      }),
    
    requestMagicLink: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        const [user] = await db.select().from(users).where(eq(users.email, input.email)).limit(1);
        if (!user) {
          return { success: false, message: "User not found" };
        }
        
        const token = randomBytes(32).toString("hex");
        const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
        
        await db.insert(magicLinkTokens).values({
          token,
          userId: user.id,
          expiresAt,
        });
        
        return { success: true, message: "Magic link sent to email", token };
      }),
    
    validateMagicLink: publicProcedure
      .input(z.object({ token: z.string() }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        const [magicLink] = await db
          .select()
          .from(magicLinkTokens)
          .where(eq(magicLinkTokens.token, input.token))
          .limit(1);
        
        if (!magicLink) {
          return { success: false, message: "Invalid token" };
        }
        
        if (new Date() > magicLink.expiresAt) {
          return { success: false, message: "Token expired" };
        }
        
        if (magicLink.used === 1) {
          return { success: false, message: "Token already used" };
        }
        
        const [user] = await db.select().from(users).where(eq(users.id, magicLink.userId)).limit(1);
        if (!user) {
          return { success: false, message: "User not found" };
        }
        
        await db.update(magicLinkTokens).set({ used: 1 }).where(eq(magicLinkTokens.id, magicLink.id));
        
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, user.openId, { ...cookieOptions, maxAge: ONE_YEAR_MS });
        
        return { success: true, user };
      }),
  }),

  lessons: router({
    list: publicProcedure.query(async () => {
      return await getAllLessons();
    }),
    getById: publicProcedure
      .input(z.object({ lessonId: z.number() }))
      .query(async ({ input }) => {
        return await getLessonById(input.lessonId);
      }),
    getExercises: publicProcedure
      .input(z.object({ lessonId: z.number() }))
      .query(async ({ input }) => {
        return await getExercisesByLessonId(input.lessonId);
      }),
  }),
  
  progress: router({
    getUserProgress: protectedProcedure.query(async ({ ctx }) => {
      return await getUserProgress(ctx.user.id);
    }),
    getLessonProgress: protectedProcedure
      .input(z.object({ lessonId: z.number() }))
      .query(async ({ ctx, input }) => {
        return await getLessonProgress(ctx.user.id, input.lessonId);
      }),
    updateLessonProgress: protectedProcedure
      .input(z.object({ lessonId: z.number(), score: z.number(), completed: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return await updateLessonProgress(
          ctx.user.id,
          input.lessonId,
          input.score,
          input.completed
        );
      }),
    canProgress: protectedProcedure
      .input(z.object({ lessonId: z.number() }))
      .query(async ({ ctx, input }) => {
        return await canProgressToLesson(ctx.user.id, input.lessonId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
