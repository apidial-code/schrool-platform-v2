import { COOKIE_NAME } from "@shared/const";
import { ForbiddenError } from "@shared/_core/errors";
import { parse as parseCookieHeader } from "cookie";
import type { Request } from "express";
import type { User } from "../../drizzle/schema";
import { getDb } from "../db";
import { users } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { verifyToken } from "../authService";

/**
 * Parse cookies from request header
 */
function parseCookies(cookieHeader: string | undefined): Map<string, string> {
  if (!cookieHeader) {
    return new Map<string, string>();
  }

  const parsed = parseCookieHeader(cookieHeader);
  return new Map(Object.entries(parsed));
}

/**
 * Get JWT token from request (cookie or Authorization header)
 */
function getTokenFromRequest(req: Request): string | null {
  const cookies = parseCookies(req.headers.cookie);
  const tokenFromCookie = cookies.get("auth_token");

  if (tokenFromCookie) {
    return tokenFromCookie;
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7);
  }

  return null;
}

/**
 * Authenticate request using JWT token and return user
 */
export async function authenticateRequest(req: Request): Promise<User> {
  const token = getTokenFromRequest(req);

  if (!token) {
    throw ForbiddenError("No authentication token provided");
  }

  // Verify JWT token
  const decoded = verifyToken(token);

  if (!decoded) {
    throw ForbiddenError("Invalid or expired token");
  }

  // Get user from database
  const db = await getDb();
  if (!db) {
    throw ForbiddenError("Database not available");
  }

  const userResult = await db
    .select()
    .from(users)
    .where(eq(users.id, decoded.userId))
    .limit(1);

  if (userResult.length === 0) {
    throw ForbiddenError("User not found");
  }

  const user = userResult[0];

  // Update last signed in timestamp
  await db
    .update(users)
    .set({ lastSignedIn: new Date() })
    .where(eq(users.id, user.id));

  return user;
}
