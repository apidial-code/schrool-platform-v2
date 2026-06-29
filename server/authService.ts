import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomBytes } from "crypto";
import { getDb } from "./db";
import { users } from "../drizzle/schema";
import { eq } from "drizzle-orm";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
const PASSWORD_RESET_EXPIRATION = 1000 * 60 * 60;

export interface AuthUser {
  id: number;
  email: string;
  name: string | null;
  role: "student" | "parent" | "teacher" | "admin";
  emailVerified: boolean;
}

export interface JWTPayload {
  userId: number;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(user: AuthUser): string {
  const payload: JWTPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60,
  };
  return jwt.sign(payload, JWT_SECRET);
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

export function generateVerificationToken(): string {
  return randomBytes(32).toString("hex");
}

export function generatePasswordResetToken(): string {
  return randomBytes(32).toString("hex");
}

export async function registerUser(
  email: string,
  password: string,
  name: string,
  role: "student" | "parent" | "teacher" | "admin" = "student"
): Promise<{ success: boolean; userId?: number; error?: string }> {
  try {
    const db = await getDb();
    if (!db) {
      return { success: false, error: "Database not available" };
    }

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      return { success: false, error: "Email already registered" };
    }

    const passwordHash = await hashPassword(password);
    const verificationToken = generateVerificationToken();

    const result = await db.insert(users).values({
      email,
      name,
      passwordHash,
      role,
      emailVerified: 0,
      verificationToken,
      loginMethod: "email",
      roleSelected: 1,
    });

    const userId = (result as any).insertId;
    return { success: true, userId };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, error: "Registration failed" };
  }
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ success: boolean; user?: AuthUser; token?: string; error?: string }> {
  try {
    const db = await getDb();
    if (!db) {
      return { success: false, error: "Database not available" };
    }

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (userResult.length === 0) {
      return { success: false, error: "Invalid email or password" };
    }

    const user = userResult[0];

    if (!user.passwordHash) {
      return { success: false, error: "This account uses a different login method" };
    }

    const passwordMatch = await verifyPassword(password, user.passwordHash);
    if (!passwordMatch) {
      return { success: false, error: "Invalid email or password" };
    }

    await db
      .update(users)
      .set({ lastSignedIn: new Date() })
      .where(eq(users.id, user.id));

    const authUser: AuthUser = {
      id: user.id,
      email: user.email || "",
      name: user.name,
      role: user.role as "student" | "parent" | "teacher" | "admin",
      emailVerified: user.emailVerified === 1,
    };

    const token = generateToken(authUser);
    return { success: true, user: authUser, token };
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, error: "Login failed" };
  }
}

export async function verifyEmail(token: string): Promise<{ success: boolean; error?: string }> {
  try {
    const db = await getDb();
    if (!db) {
      return { success: false, error: "Database not available" };
    }

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.verificationToken, token))
      .limit(1);

    if (userResult.length === 0) {
      return { success: false, error: "Invalid verification token" };
    }

    const user = userResult[0];

    await db
      .update(users)
      .set({
        emailVerified: 1,
        verificationToken: null,
      })
      .where(eq(users.id, user.id));

    return { success: true };
  } catch (error) {
    console.error("Email verification error:", error);
    return { success: false, error: "Email verification failed" };
  }
}

export async function requestPasswordReset(
  email: string
): Promise<{ success: boolean; token?: string; error?: string }> {
  try {
    const db = await getDb();
    if (!db) {
      return { success: false, error: "Database not available" };
    }

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (userResult.length === 0) {
      return { success: true };
    }

    const user = userResult[0];
    const resetToken = generatePasswordResetToken();
    const expiresAt = new Date(Date.now() + PASSWORD_RESET_EXPIRATION);

    await db
      .update(users)
      .set({
        passwordResetToken: resetToken,
        passwordResetExpires: expiresAt,
      })
      .where(eq(users.id, user.id));

    return { success: true, token: resetToken };
  } catch (error) {
    console.error("Password reset request error:", error);
    return { success: false, error: "Password reset request failed" };
  }
}

export async function resetPassword(
  token: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const db = await getDb();
    if (!db) {
      return { success: false, error: "Database not available" };
    }

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.passwordResetToken, token))
      .limit(1);

    if (userResult.length === 0) {
      return { success: false, error: "Invalid reset token" };
    }

    const user = userResult[0];

    if (!user.passwordResetExpires || new Date() > user.passwordResetExpires) {
      return { success: false, error: "Reset token has expired" };
    }

    const passwordHash = await hashPassword(newPassword);

    await db
      .update(users)
      .set({
        passwordHash,
        passwordResetToken: null,
        passwordResetExpires: null,
      })
      .where(eq(users.id, user.id));

    return { success: true };
  } catch (error) {
    console.error("Password reset error:", error);
    return { success: false, error: "Password reset failed" };
  }
}

export async function getUserById(userId: number): Promise<AuthUser | null> {
  try {
    const db = await getDb();
    if (!db) {
      return null;
    }

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (userResult.length === 0) {
      return null;
    }

    const user = userResult[0];
    return {
      id: user.id,
      email: user.email || "",
      name: user.name,
      role: user.role as "student" | "parent" | "teacher" | "admin",
      emailVerified: user.emailVerified === 1,
    };
  } catch (error) {
    console.error("Get user error:", error);
    return null;
  }
}

export async function getUserByEmail(email: string): Promise<AuthUser | null> {
  try {
    const db = await getDb();
    if (!db) {
      return null;
    }

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (userResult.length === 0) {
      return null;
    }

    const user = userResult[0];
    return {
      id: user.id,
      email: user.email || "",
      name: user.name,
      role: user.role as "student" | "parent" | "teacher" | "admin",
      emailVerified: user.emailVerified === 1,
    };
  } catch (error) {
    console.error("Get user by email error:", error);
    return null;
  }
}

export async function updateUserProfile(
  userId: number,
  updates: { name?: string; role?: string }
): Promise<{ success: boolean; error?: string }> {
  try {
    const db = await getDb();
    if (!db) {
      return { success: false, error: "Database not available" };
    }

    await db.update(users).set(updates).where(eq(users.id, userId));
    return { success: true };
  } catch (error) {
    console.error("Update user profile error:", error);
    return { success: false, error: "Failed to update profile" };
  }
}
