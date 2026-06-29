import { router, publicProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { users } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

/**
 * Super Admin Delegation System
 * Allows the Super Admin manager to assign temporary Super Admin privileges
 * Duration: 5 working days, renewable weekly until cancelled
 */

// In-memory store for delegations (in production, this would be in the database)
// Structure: { delegationId: { delegatedUserId, assignedByUserId, delegationStart, delegationEnd, renewalCount, status, reason } }
const delegations = new Map<number, any>();
let delegationCounter = 1;

export const superAdminDelegationRouter = router({
  // Assign temporary Super Admin (5 working days)
  assignTemporarySuperAdmin: publicProcedure
    .input(
      z.object({
        userId: z.number(),
        reason: z.string().min(10),
        canAssignDelegations: z.boolean().default(false), // Temporary admin cannot assign new delegations by default
        maxRenewals: z.number().optional(), // null = unlimited
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify user exists
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.id, input.userId))
        .limit(1);

      if (!user) throw new Error("User not found");

      // Calculate 5 working days from now
      const delegationStart = new Date();
      const delegationEnd = calculateWorkingDaysAhead(delegationStart, 5);

      // Create delegation record
      const delegationId = delegationCounter++;
      const delegation = {
        id: delegationId,
        delegatedUserId: input.userId,
        delegationStart,
        delegationEnd,
        renewalCount: 0,
        maxRenewals: input.maxRenewals || null,
        status: "active",
        reason: input.reason,
        canAssignDelegations: input.canAssignDelegations,
        createdAt: new Date(),
      };

      delegations.set(delegationId, delegation);

      return {
        success: true,
        delegationId,
        message: `${user.firstName} ${user.lastName} assigned as Temporary Super Admin until ${delegationEnd.toLocaleDateString()}`,
        delegation: {
          id: delegationId,
          delegatedUser: `${user.firstName} ${user.lastName}`,
          delegationStart: delegationStart.toISOString(),
          delegationEnd: delegationEnd.toISOString(),
          status: "active",
          renewalCount: 0,
        },
      };
    }),

  // Get active delegations
  getActiveDelegations: publicProcedure.query(async () => {
    const now = new Date();
    const activeDelegations = Array.from(delegations.values()).filter(
      (d) => d.status === "active" && d.delegationEnd > now
    );

    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Enrich with user data
    const enriched = await Promise.all(
      activeDelegations.map(async (delegation) => {
        const [user] = await db
          .select()
          .from(users)
          .where(eq(users.id, delegation.delegatedUserId))
          .limit(1);

        return {
          id: delegation.id,
          delegatedUser: user
            ? `${user.firstName} ${user.lastName}`
            : "Unknown User",
          delegatedUserId: delegation.delegatedUserId,
          delegationStart: delegation.delegationStart.toISOString(),
          delegationEnd: delegation.delegationEnd.toISOString(),
          daysRemaining: Math.ceil(
            (delegation.delegationEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
          ),
          renewalCount: delegation.renewalCount,
          reason: delegation.reason,
          canAssignDelegations: delegation.canAssignDelegations,
        };
      })
    );

    return enriched;
  }),

  // Renew delegation (extend by 5 more working days)
  renewDelegation: publicProcedure
    .input(
      z.object({
        delegationId: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      const delegation = delegations.get(input.delegationId);
      if (!delegation) throw new Error("Delegation not found");

      if (delegation.status !== "active") {
        throw new Error("Can only renew active delegations");
      }

      // Check max renewals
      if (
        delegation.maxRenewals !== null &&
        delegation.renewalCount >= delegation.maxRenewals
      ) {
        throw new Error(
          `Maximum renewals (${delegation.maxRenewals}) reached for this delegation`
        );
      }

      // Calculate new end date (5 more working days from current end date)
      const newEndDate = calculateWorkingDaysAhead(delegation.delegationEnd, 5);

      delegation.delegationEnd = newEndDate;
      delegation.renewalCount += 1;
      delegation.lastRenewedAt = new Date();

      delegations.set(input.delegationId, delegation);

      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.id, delegation.delegatedUserId))
        .limit(1);

      return {
        success: true,
        message: `Delegation renewed for ${user?.firstName} ${user?.lastName}. New expiry: ${newEndDate.toLocaleDateString()}`,
        delegation: {
          id: input.delegationId,
          delegatedUser: user
            ? `${user.firstName} ${user.lastName}`
            : "Unknown User",
          delegationEnd: newEndDate.toISOString(),
          renewalCount: delegation.renewalCount,
        },
      };
    }),

  // Revoke delegation immediately
  revokeDelegation: publicProcedure
    .input(
      z.object({
        delegationId: z.number(),
        reason: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const delegation = delegations.get(input.delegationId);
      if (!delegation) throw new Error("Delegation not found");

      delegation.status = "revoked";
      delegation.revokedAt = new Date();
      delegation.revokedReason = input.reason;

      delegations.set(input.delegationId, delegation);

      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.id, delegation.delegatedUserId))
        .limit(1);

      return {
        success: true,
        message: `Delegation revoked for ${user?.firstName} ${user?.lastName}. Reason: ${input.reason}`,
      };
    }),

  // Get delegation history
  getDelegationHistory: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const history = await Promise.all(
      Array.from(delegations.values()).map(async (delegation) => {
        const [user] = await db
          .select()
          .from(users)
          .where(eq(users.id, delegation.delegatedUserId))
          .limit(1);

        return {
          id: delegation.id,
          delegatedUser: user
            ? `${user.firstName} ${user.lastName}`
            : "Unknown User",
          delegationStart: delegation.delegationStart.toISOString(),
          delegationEnd: delegation.delegationEnd.toISOString(),
          status: delegation.status,
          renewalCount: delegation.renewalCount,
          reason: delegation.reason,
          revokedReason: delegation.revokedReason,
          revokedAt: delegation.revokedAt?.toISOString(),
        };
      })
    );

    return history;
  }),

  // Check if user is currently a temporary Super Admin
  isTemporarySuperAdmin: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const now = new Date();
      const delegation = Array.from(delegations.values()).find(
        (d) =>
          d.delegatedUserId === input.userId &&
          d.status === "active" &&
          d.delegationEnd > now
      );

      return {
        isTemporarySuperAdmin: !!delegation,
        delegation: delegation
          ? {
              id: delegation.id,
              delegationEnd: delegation.delegationEnd.toISOString(),
              canAssignDelegations: delegation.canAssignDelegations,
            }
          : null,
      };
    }),
});

/**
 * Calculate working days ahead (excludes weekends)
 * @param startDate Starting date
 * @param workingDays Number of working days to add
 * @returns New date after adding working days
 */
function calculateWorkingDaysAhead(startDate: Date, workingDays: number): Date {
  const result = new Date(startDate);
  let daysAdded = 0;

  while (daysAdded < workingDays) {
    result.setDate(result.getDate() + 1);
    // 0 = Sunday, 6 = Saturday
    if (result.getDay() !== 0 && result.getDay() !== 6) {
      daysAdded++;
    }
  }

  return result;
}
