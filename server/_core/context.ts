import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import { authenticateRequest } from "./standaloneAuth";
import { getDb } from "../db";
import { users } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;

  try {
    user = await authenticateRequest(opts.req);
  } catch (error) {
    // Authentication is optional for public procedures.
    user = null;
  }

  // DEMO MODE: If no user and demo mode is enabled, use demo parent user
  if (!user && opts.req.headers["x-demo-mode"] === "true") {
    try {
      const db = await getDb();
      if (db) {
        // Get demo parent user (parent@schrool.com)
        const [demoParent] = await db
          .select()
          .from(users)
          .where(eq(users.email, "parent@schrool.com"))
          .limit(1);
        
        if (demoParent) {
          user = demoParent;
          console.log("[Demo Mode] Using demo parent user:", demoParent.email);
        }
      }
    } catch (error) {
      console.error("[Demo Mode] Failed to load demo parent user:", error);
    }
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
  };
}
