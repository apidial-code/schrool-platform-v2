import { router, publicProcedure, protectedProcedure, adminProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { promoCodes, promoCodeUsage, campaigns, enrollments } from "../../drizzle/schema";
import { eq, and, gt, lt, isNull } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { randomBytes } from "crypto";

/**
 * Promo Code Router
 * Handles:
 * - Code generation (admin only)
 * - Code validation (public)
 * - Code usage tracking
 * - Campaign management (admin only)
 * - Access expiry enforcement
 */

export const promoCodeRouter = router({
  // ============================================================================
  // ADMIN PROCEDURES - Code Generation & Management
  // ============================================================================

  /**
   * Generate new promo codes for campaigns
   * Admin only - creates unique codes with specified parameters
   */
  generateCodes: adminProcedure
    .input(
      z.object({
        count: z.number().min(1).max(100).default(1),
        campaignId: z.number().optional(),
        campaignName: z.string().optional(),
        discountValue: z.number().default(1.00), // $1 for board members
        maxUses: z.number().default(1), // One-time use
        accessDurationDays: z.number().default(7), // 7-day access
        applicableTiers: z.array(z.string()).default(["elite"]), // Elite program
        applicableCourses: z.array(z.number()).optional(),
        expiresInDays: z.number().default(365), // Code expiry
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      const generatedCodes = [];
      const expiresAt = new Date(Date.now() + input.expiresInDays * 24 * 60 * 60 * 1000);

      for (let i = 0; i < input.count; i++) {
        // Generate unique code: SCHROOL-XXXXX-XXXXX format
        const randomPart = randomBytes(6).toString("hex").toUpperCase();
        const code = `SCHROOL-${randomPart.slice(0, 5)}-${randomPart.slice(5)}`;

        try {
          const [result] = await db.insert(promoCodes).values({
            code,
            discountType: "fixed_amount",
            discountValue: input.discountValue.toString(),
            maxUses: input.maxUses,
            usedCount: 0,
            isActive: true,
            expiresAt,
            accessDurationDays: input.accessDurationDays,
            applicableCourses: input.applicableCourses ? JSON.stringify(input.applicableCourses) : null,
            applicableTiers: JSON.stringify(input.applicableTiers),
            campaignName: input.campaignName,
            campaignId: input.campaignId,
            description: input.description,
          });

          generatedCodes.push({
            id: result.insertId,
            code,
            expiresAt,
          });
        } catch (error) {
          console.error(`Failed to generate code ${i + 1}:`, error);
        }
      }

      return {
        success: true,
        generatedCount: generatedCodes.length,
        codes: generatedCodes,
      };
    }),

  /**
   * Get all promo codes (admin only)
   */
  getAllCodes: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const codes = await db.select().from(promoCodes).orderBy(promoCodes.createdAt);
    return codes;
  }),

  /**
   * Update promo code status (activate/deactivate)
   */
  updateCodeStatus: adminProcedure
    .input(
      z.object({
        codeId: z.number(),
        isActive: z.boolean(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      await db.update(promoCodes).set({ isActive: input.isActive }).where(eq(promoCodes.id, input.codeId));

      return { success: true };
    }),

  /**
   * Get code usage analytics
   */
  getCodeAnalytics: adminProcedure
    .input(z.object({ codeId: z.number().optional(), campaignId: z.number().optional() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      let queryBuilder: any = db.select().from(promoCodeUsage);

      if (input.codeId) {
        queryBuilder = queryBuilder.where(eq(promoCodeUsage.promoCodeId, input.codeId));
      }

      const usage = await queryBuilder;

      return {
        totalUsages: usage.length,
        totalDiscountGiven: usage.reduce((sum, u) => sum + (parseFloat(u.discountApplied?.toString() || "0")), 0),
        usages: usage,
      };
    }),

  // ============================================================================
  // PUBLIC PROCEDURES - Code Validation
  // ============================================================================

  /**
   * Validate promo code before checkout
   * Returns discount details if valid
   */
  validateCode: publicProcedure
    .input(
      z.object({
        code: z.string().min(1),
        enrollmentTier: z.enum(["standard", "elite"]),
        courseId: z.number().optional(),
        originalPrice: z.number().min(0),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      // Find the code
      const [promoCode] = await db
        .select()
        .from(promoCodes)
        .where(eq(promoCodes.code, input.code.toUpperCase()))
        .limit(1);

      if (!promoCode) {
        return {
          valid: false,
          message: "Promo code not found",
        };
      }

      // Check if code is active
      if (!promoCode.isActive) {
        return {
          valid: false,
          message: "Promo code is not active",
        };
      }

      // Check if code has expired
      if (promoCode.expiresAt && new Date() > promoCode.expiresAt) {
        return {
          valid: false,
          message: "Promo code has expired",
        };
      }

      // Check usage limit
      if (promoCode.usedCount || 0 >= promoCode.maxUses || 0) {
        return {
          valid: false,
          message: "Promo code has reached its usage limit",
        };
      }

      // Check tier eligibility
      const applicableTiers = promoCode.applicableTiers ? JSON.parse(promoCode.applicableTiers) : ["standard", "elite"];
      if (!applicableTiers.includes(input.enrollmentTier)) {
        return {
          valid: false,
          message: `Promo code is not applicable to ${input.enrollmentTier} tier`,
        };
      }

      // Check course eligibility
      if (promoCode.applicableCourses && input.courseId) {
        const applicableCourses = JSON.parse(promoCode.applicableCourses);
        if (!applicableCourses.includes(input.courseId)) {
          return {
            valid: false,
            message: "Promo code is not applicable to this course",
          };
        }
      }

      // Calculate discount
      let discountAmount = 0;
      if (promoCode.discountType === "fixed_amount") {
        discountAmount = parseFloat(promoCode.discountValue?.toString() || "0");
      } else if (promoCode.discountType === "percentage") {
        discountAmount = (input.originalPrice * parseFloat(promoCode.discountValue?.toString() || "0")) / 100;
      }

      const finalPrice = Math.max(0, input.originalPrice - discountAmount);

      return {
        valid: true,
        message: "Promo code is valid",
        promoCodeId: promoCode.id,
        discountType: promoCode.discountType,
        discountValue: promoCode.discountValue,
        discountAmount,
        originalPrice: input.originalPrice,
        finalPrice,
        accessDurationDays: promoCode.accessDurationDays || 30,
      };
    }),

  // ============================================================================
  // PROTECTED PROCEDURES - User Access Management
  // ============================================================================

  /**
   * Apply promo code to enrollment
   * Called during checkout - creates usage record and grants access
   */
  applyCodeToEnrollment: protectedProcedure
    .input(
      z.object({
        promoCodeId: z.number(),
        enrollmentId: z.number(),
        discountApplied: z.number(),
        finalPrice: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      // Get the promo code
      const [promoCode] = await db.select().from(promoCodes).where(eq(promoCodes.id, input.promoCodeId)).limit(1);

      if (!promoCode) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Promo code not found" });
      }

      // Check if already used (one-time use)
      if (promoCode.usedCount || 0 >= promoCode.maxUses || 0) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Promo code has reached its usage limit" });
      }

      // Calculate access expiry
      const accessGrantedAt = new Date();
      const accessExpiresAt = new Date(accessGrantedAt.getTime() + promoCode.accessDurationDays || 30 * 24 * 60 * 60 * 1000);

      try {
        // Create usage record
        const [result] = await db.insert(promoCodeUsage).values({
          promoCodeId: input.promoCodeId,
          userId: ctx.user.id,
          enrollmentId: input.enrollmentId,
          accessGrantedAt,
          accessExpiresAt,
          discountApplied: input.discountApplied.toString(),
          finalPrice: input.finalPrice.toString(),
        });

        // Increment usage count
        await db
          .update(promoCodes)
          .set({ usedCount: promoCode.usedCount || 0 + 1 })
          .where(eq(promoCodes.id, input.promoCodeId));

        return {
          success: true,
          accessExpiresAt,
          message: `Access granted until ${accessExpiresAt.toLocaleDateString()}`,
        };
      } catch (error) {
        console.error("Error applying promo code:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to apply promo code" });
      }
    }),

  /**
   * Check if user has valid access via promo code
   */
  checkUserAccess: protectedProcedure
    .input(z.object({ enrollmentId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      const [usage] = await db
        .select()
        .from(promoCodeUsage)
        .where(
          and(
            eq(promoCodeUsage.userId, ctx.user.id),
            eq(promoCodeUsage.enrollmentId, input.enrollmentId),
            gt(promoCodeUsage.accessExpiresAt, new Date()),
            isNull(promoCodeUsage.accessRevokedAt)
          )
        )
        .limit(1);

      if (!usage) {
        return {
          hasAccess: false,
          message: "No valid promo code access",
        };
      }

      const daysRemaining = Math.ceil((usage.accessExpiresAt.getTime() - Date.now()) / (24 * 60 * 60 * 1000));

      return {
        hasAccess: true,
        accessExpiresAt: usage.accessExpiresAt,
        daysRemaining,
        message: `Access valid for ${daysRemaining} more days`,
      };
    }),

  /**
   * Get user's promo code usage history
   */
  getUserCodeUsage: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const usage = await db
      .select()
      .from(promoCodeUsage)
      .where(eq(promoCodeUsage.userId, ctx.user.id))
      .orderBy(promoCodeUsage.createdAt);

    return usage;
  }),

  // ============================================================================
  // CAMPAIGN MANAGEMENT
  // ============================================================================

  /**
   * Create a new campaign
   */
  createCampaign: adminProcedure
    .input(
      z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        campaignType: z.enum(["board_member_preview", "promotional", "seasonal", "referral", "loyalty"]),
        startDate: z.date(),
        endDate: z.date(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      const [result] = await db.insert(campaigns).values({
        name: input.name,
        description: input.description,
        campaignType: input.campaignType,
        startDate: input.startDate,
        endDate: input.endDate,
        status: "draft",
      });

      return {
        success: true,
        campaignId: result.insertId,
      };
    }),

  /**
   * Get all campaigns
   */
  getCampaigns: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const campaignList = await db.select().from(campaigns).orderBy(campaigns.createdAt);
    return campaignList;
  }),

  /**
   * Update campaign status
   */
  updateCampaignStatus: adminProcedure
    .input(
      z.object({
        campaignId: z.number(),
        status: z.enum(["draft", "active", "paused", "ended"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      await db.update(campaigns).set({ status: input.status }).where(eq(campaigns.id, input.campaignId));

      return { success: true };
    }),
});
