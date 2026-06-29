import { eq, and, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Lesson queries
export async function getAllLessons() {
  try {
    const db = await getDb();
    if (!db) {
      console.error('[getAllLessons] Database connection failed');
      return [];
    }
    const { lessons } = await import("../drizzle/schema");
    const result = await db.select().from(lessons).orderBy(lessons.orderIndex);
    console.log(`[getAllLessons] Successfully retrieved ${result.length} lessons`);
    return result;
  } catch (error) {
    console.error('[getAllLessons] Error:', error);
    throw error;
  }
}

export async function getLessonById(lessonId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const { lessons } = await import("../drizzle/schema");
  const result = await db.select().from(lessons).where(eq(lessons.id, lessonId)).limit(1);
  return result[0];
}

export async function getExercisesByLessonId(lessonId: number) {
  const db = await getDb();
  if (!db) return [];
  const { exercises } = await import("../drizzle/schema");
  return await db.select().from(exercises).where(eq(exercises.lessonId, lessonId));
}

// Progress queries
export async function getUserProgress(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { userProgress } = await import("../drizzle/schema");
  return await db.select().from(userProgress).where(eq(userProgress.userId, userId));
}

export async function getLessonProgress(userId: number, lessonId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const { userProgress } = await import("../drizzle/schema");
  const { and } = await import("drizzle-orm");
  const result = await db.select().from(userProgress)
    .where(and(
      eq(userProgress.userId, userId),
      eq(userProgress.lessonId, lessonId)
    ))
    .limit(1);
  return result[0];
}

export async function updateLessonProgress(userId: number, lessonId: number, data: {
  correctAnswers?: number;
  totalAttempts?: number;
  completed?: number | boolean;
  completedAt?: Date;
  lastAttemptAt?: Date;
  easyScore?: number;
  easyTotal?: number;
  easyCompleted?: number;
  mediumScore?: number;
  mediumTotal?: number;
  mediumCompleted?: number;
  challengingScore?: number;
  challengingTotal?: number;
  challengingCompleted?: number;
}) {
  const db = await getDb();
  if (!db) return;
  const { userProgress } = await import("../drizzle/schema");
  
  const existing = await getLessonProgress(userId, lessonId);
  
  const updateData: any = {};
  if (data.correctAnswers !== undefined) updateData.correctAnswers = data.correctAnswers;
  if (data.totalAttempts !== undefined) updateData.totalAttempts = data.totalAttempts;
  if (data.completed !== undefined) updateData.completed = typeof data.completed === 'boolean' ? (data.completed ? 1 : 0) : data.completed;
  if (data.completedAt !== undefined) updateData.completedAt = data.completedAt;
  if (data.lastAttemptAt !== undefined) updateData.lastAttemptAt = data.lastAttemptAt;
  // 3-level system fields
  if (data.easyScore !== undefined) updateData.easyScore = data.easyScore;
  if (data.easyTotal !== undefined) updateData.easyTotal = data.easyTotal;
  if (data.easyCompleted !== undefined) updateData.easyCompleted = data.easyCompleted;
  if (data.mediumScore !== undefined) updateData.mediumScore = data.mediumScore;
  if (data.mediumTotal !== undefined) updateData.mediumTotal = data.mediumTotal;
  if (data.mediumCompleted !== undefined) updateData.mediumCompleted = data.mediumCompleted;
  if (data.challengingScore !== undefined) updateData.challengingScore = data.challengingScore;
  if (data.challengingTotal !== undefined) updateData.challengingTotal = data.challengingTotal;
  if (data.challengingCompleted !== undefined) updateData.challengingCompleted = data.challengingCompleted;
  
  if (existing) {
    await db.update(userProgress)
      .set(updateData)
      .where(eq(userProgress.id, existing.id));
  } else {
    await db.insert(userProgress).values({
      userId,
      lessonId,
      correctAnswers: data.correctAnswers ?? 0,
      totalAttempts: data.totalAttempts ?? 0,
      completed: data.completed ? 1 : 0,
      lastAttemptAt: data.lastAttemptAt ?? new Date(),
    });
  }
}

// Check if user can progress to next lesson (8/10 rule)
export async function canProgressToLesson(userId: number, lessonId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  const { lessons } = await import("../drizzle/schema");
  
  // Get the target lesson
  const targetLesson = await getLessonById(lessonId);
  if (!targetLesson) return false;
  
  // If it's the first lesson, allow access
  if (targetLesson.orderIndex === 1) return true;
  
  // Get the previous lesson
  const allLessons = await db.select().from(lessons).orderBy(lessons.orderIndex);
  const previousLesson = allLessons.find(l => l.orderIndex === targetLesson.orderIndex - 1);
  if (!previousLesson) return false;
  
  // Check if previous lesson is completed with 8/10
  const progress = await getLessonProgress(userId, previousLesson.id);
  if (!progress) return false;
  
  // 8/10 rule: need at least 8 correct answers out of 10
  return progress.correctAnswers >= 8 && progress.completed === 1;
}

// User management for webhooks
export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result[0];
}

export async function createUser(userData: {
  email: string;
  name: string;
  role: 'student' | 'parent' | 'teacher' | 'admin';
  openId: string;
}) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  // Insert the user (MySQL doesn't support .returning())
  await db.insert(users).values(userData);
  
  // Fetch the created user by email
  const createdUser = await db.select().from(users).where(eq(users.email, userData.email)).limit(1);
  return createdUser[0];
}

export async function getTeachers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(users).where(eq(users.role, 'teacher'));
}

// Get course ID by year level string
export async function getCourseIdByYearLevel(yearLevel: string): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;
  
  const { courses } = await import("../drizzle/schema");
  
  // Map year level strings to database yearLevel format
  const yearLevelMap: Record<string, string> = {
    'year5-6': 'Year 5/6',
    'year7': 'Year 7',
    'year8': 'Year 8',
    'year9': 'Year 9',
  };
  
  const dbYearLevel = yearLevelMap[yearLevel];
  if (!dbYearLevel) {
    console.error(`[Database] Invalid year level: ${yearLevel}`);
    return null;
  }
  
  const result = await db
    .select({ id: courses.id })
    .from(courses)
    .where(eq(courses.yearLevel, dbYearLevel))
    .limit(1);
  
  return result[0]?.id || null;
}

// Enrollment management for webhooks
export async function createEnrollment(enrollmentData: {
  userId: number; // Student user ID
  courseId: number; // Course ID (foreign key to courses table)
  studentName: string;
  studentAge: number;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  tier: 'standard' | 'elite';
  paymentType: 'upfront' | 'payment_plan';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  paymentAmount: string;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string | null;
  stripePaymentIntentId?: string | null;
  enrolledAt: Date;
}) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { enrollments } = await import("../drizzle/schema");
  
  // Insert the enrollment (MySQL doesn't support .returning())
  await db.insert(enrollments).values(enrollmentData);
  
  // Fetch the created enrollment by userId and stripePaymentIntentId
  const createdEnrollment = await db
    .select()
    .from(enrollments)
    .where(
      and(
        eq(enrollments.userId, enrollmentData.userId),
        eq(enrollments.stripePaymentIntentId, enrollmentData.stripePaymentIntentId || '')
      )
    )
    .orderBy(desc(enrollments.id))
    .limit(1);
  
  return createdEnrollment[0];
}

export async function getEnrollmentByStripeSubscription(subscriptionId: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const { enrollments } = await import("../drizzle/schema");
  const result = await db.select().from(enrollments)
    .where(eq(enrollments.stripeSubscriptionId, subscriptionId))
    .limit(1);
  return result[0];
}

export async function updateEnrollment(enrollmentId: number, data: {
  installmentsPaid?: number;
  paymentStatus?: 'pending' | 'paid' | 'failed' | 'refunded';
  status?: 'pending' | 'active' | 'completed' | 'cancelled';
  assignedTeacherId?: number;
  updatedAt?: Date;
}) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { enrollments } = await import("../drizzle/schema");
  await db.update(enrollments)
    .set(data)
    .where(eq(enrollments.id, enrollmentId));
}

// Magic Link Authentication
export async function generateMagicLinkToken(userId: number, userType: 'student' | 'parent'): Promise<string | null> {
  const db = await getDb();
  if (!db) return null;
  
  const { magicLinkTokens } = await import("../drizzle/schema");
  const crypto = await import('crypto');
  
  // Generate secure random token
  const token = crypto.randomBytes(32).toString('hex');
  
  // Token expires in 24 hours
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + 24);
  
  // Insert token into database
  await db.insert(magicLinkTokens).values({
    token,
    userId,
    userType,
    expiresAt,
    used: 0,
    createdAt: new Date(),
  });
  
  return token;
}

export async function verifyMagicLinkToken(token: string): Promise<{ userId: number; userType: 'student' | 'parent' } | null> {
  const db = await getDb();
  if (!db) return null;
  
  const { magicLinkTokens } = await import("../drizzle/schema");
  
  // Find token
  const result = await db.select().from(magicLinkTokens)
    .where(eq(magicLinkTokens.token, token))
    .limit(1);
  
  const tokenRecord = result[0];
  
  if (!tokenRecord) {
    return null;
  }
  
  // Check if token is expired
  if (new Date() > tokenRecord.expiresAt) {
    return null;
  }
  
  // Check if token was already used
  if (tokenRecord.used === 1) {
    return null;
  }
  
  // Mark token as used
  await db.update(magicLinkTokens)
    .set({ used: 1 })
    .where(eq(magicLinkTokens.token, token));
  
  return {
    userId: tokenRecord.userId,
    userType: tokenRecord.userType as 'student' | 'parent',
  };
}
