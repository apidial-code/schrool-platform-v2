import { router, publicProcedure } from "../_core/trpc";
import { getDb } from "../db";
import { userBadges } from "../../drizzle/schema";
import { eq, and, gte, sql } from "drizzle-orm";

export const badgesRouter = router({
  // Get user's badge counts (monthly + all-time)
  getCounts: publicProcedure.query(async ({ ctx }) => {
    // In demo mode, return mock data
    if (!ctx.user) {
      return {
        monthly: {
          blue_1_stripe: 0,
          blue_2_stripe: 0,
          blue_3_stripe: 1, // Demo: 1 challenging badge
          green_revision: 0,
          total: 1,
        },
        allTime: {
          blue_1_stripe: 0,
          blue_2_stripe: 0,
          blue_3_stripe: 1,
          green_revision: 0,
          total: 1,
        },
      };
    }

    const userId = ctx.user.id;
    const db = await getDb();
    if (!db) return { monthly: { blue_1_stripe: 0, blue_2_stripe: 0, blue_3_stripe: 0, green_revision: 0, total: 0 }, allTime: { blue_1_stripe: 0, blue_2_stripe: 0, blue_3_stripe: 0, green_revision: 0, total: 0 } };
    
    // Get all-time counts
    const allTimeBadges = await db
      .select({
        badgeType: userBadges.badgeType,
        count: sql<number>`count(*)`.as("count"),
      })
      .from(userBadges)
      .where(eq(userBadges.userId, userId))
      .groupBy(userBadges.badgeType);

    // Get monthly counts (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const monthlyBadges = await db
      .select({
        badgeType: userBadges.badgeType,
        count: sql<number>`count(*)`.as("count"),
      })
      .from(userBadges)
      .where(
        and(
          eq(userBadges.userId, userId),
          gte(userBadges.earnedAt, thirtyDaysAgo)
        )
      )
      .groupBy(userBadges.badgeType);

    // Format results
    const formatCounts = (badges: typeof allTimeBadges) => {
      const counts = {
        blue_1_stripe: 0,
        blue_2_stripe: 0,
        blue_3_stripe: 0,
        green_revision: 0,
        total: 0,
      };
      
      badges.forEach((badge) => {
        counts[badge.badgeType] = Number(badge.count);
        counts.total += Number(badge.count);
      });
      
      return counts;
    };

    return {
      monthly: formatCounts(monthlyBadges),
      allTime: formatCounts(allTimeBadges),
    };
  }),

  // Get user's recent badges (for display)
  getRecent: publicProcedure.query(async ({ ctx }) => {
    // In demo mode, return mock data
    if (!ctx.user) {
      return [
        {
          id: 1,
          badgeType: "blue_3_stripe" as const,
          lessonId: 1,
          lessonTitle: "What is a Fraction?",
          earnedAt: new Date(),
        },
      ];
    }

    const userId = ctx.user.id;
    const db = await getDb();
    if (!db) return [];
    
    const badges = await db
      .select({
        id: userBadges.id,
        badgeType: userBadges.badgeType,
        lessonId: userBadges.lessonId,
        earnedAt: userBadges.earnedAt,
      })
      .from(userBadges)
      .where(eq(userBadges.userId, userId))
      .orderBy(sql`${userBadges.earnedAt} DESC`)
      .limit(10);

    return badges;
  }),
});
