import { getDb } from "./db";
import { teacherProfiles, teacherAvailability, courses } from "../drizzle/schema";
import { eq, and, inArray } from "drizzle-orm";

/**
 * Teacher Matching Algorithm
 * 
 * Matches Elite enrollments with the best available teacher based on:
 * 1. Course level specialization (Year 5/6, 7, 8, or 9)
 * 2. Timezone compatibility
 * 3. Availability matching student's preferred days/times
 * 4. Current workload (number of active students)
 */

interface EnrollmentPreferences {
  courseId: number;
  preferredDays?: string[]; // ["Monday", "Wednesday", "Friday"]
  preferredTimes?: string[]; // ["09:00", "14:00", "18:00"]
  timezone: string; // "Australia/Sydney"
}

interface TeacherMatch {
  teacherId: number;
  matchScore: number;
  reason: string;
}

/**
 * Convert day name to number (0 = Sunday, 6 = Saturday)
 */
function dayNameToNumber(dayName: string): number {
  const days: Record<string, number> = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };
  return days[dayName] ?? -1;
}

/**
 * Get course level from course ID
 */
async function getCourseLevel(courseId: number): Promise<string | null> {
  const db = await getDb();
  if (!db) return null;

  const course = await db
    .select()
    .from(courses)
    .where(eq(courses.id, courseId))
    .limit(1);

  return course[0]?.yearLevel || null;
}

/**
 * Find best matching teacher for an enrollment
 */
export async function findBestTeacher(
  preferences: EnrollmentPreferences
): Promise<TeacherMatch | null> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Get course level
  const courseLevel = await getCourseLevel(preferences.courseId);
  if (!courseLevel) {
    throw new Error("Course not found");
  }

  // Get all approved, active teachers who specialize in this course level
  const teachers = await db
    .select()
    .from(teacherProfiles)
    .where(
      and(
        eq(teacherProfiles.status, "approved"),
        eq(teacherProfiles.isActive, 1)
      )
    );

  // Filter teachers by specialization
  const specializedTeachers = teachers.filter((teacher) => {
    const specs = teacher.specializations?.split(",") || [];
    return specs.includes(courseLevel);
  });

  if (specializedTeachers.length === 0) {
    return null; // No teachers available for this course level
  }

  // Score each teacher based on availability match
  const scoredTeachers: TeacherMatch[] = [];

  for (const teacher of specializedTeachers) {
    let score = 0;
    let reason = "";

    // Get teacher's availability
    const availability = await db
      .select()
      .from(teacherAvailability)
      .where(eq(teacherAvailability.teacherId, teacher.id));

    if (availability.length === 0) {
      // Teacher has no availability set - skip
      continue;
    }

    // Check timezone match (exact match gets bonus points)
    if (teacher.timezone === preferences.timezone) {
      score += 10;
      reason += "Same timezone. ";
    }

    // Check day/time availability match
    if (preferences.preferredDays && preferences.preferredDays.length > 0) {
      const preferredDayNumbers = preferences.preferredDays.map(dayNameToNumber);
      const teacherDays = availability.map((slot) => slot.dayOfWeek);

      const matchingDays = preferredDayNumbers.filter((day) =>
        teacherDays.includes(day)
      );

      if (matchingDays.length > 0) {
        score += matchingDays.length * 5; // 5 points per matching day
        reason += `${matchingDays.length} matching day(s). `;
      }
    }

    // Check time availability match
    if (preferences.preferredTimes && preferences.preferredTimes.length > 0) {
      for (const preferredTime of preferences.preferredTimes) {
        const [preferredHour, preferredMinute] = preferredTime.split(":").map(Number);

        for (const slot of availability) {
          const [startHour, startMinute] = slot.startTime.split(":").map(Number);
          const [endHour, endMinute] = slot.endTime.split(":").map(Number);

          const preferredMinutes = preferredHour * 60 + preferredMinute;
          const startMinutes = startHour * 60 + startMinute;
          const endMinutes = endHour * 60 + endMinute;

          if (preferredMinutes >= startMinutes && preferredMinutes <= endMinutes) {
            score += 3; // 3 points per matching time slot
            reason += `Time ${preferredTime} available. `;
            break;
          }
        }
      }
    }

    // Base score for being available
    if (score === 0) {
      score = 1; // At least they're available
      reason = "Available but no exact match.";
    }

    scoredTeachers.push({
      teacherId: teacher.id,
      matchScore: score,
      reason: reason.trim(),
    });
  }

  // Sort by score (highest first)
  scoredTeachers.sort((a, b) => b.matchScore - a.matchScore);

  // Return best match (or null if no teachers available)
  return scoredTeachers[0] || null;
}

/**
 * Assign teacher to enrollment
 */
export async function assignTeacherToEnrollment(
  enrollmentId: number,
  teacherId: number
): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const { enrollments } = await import("../drizzle/schema");

  await db
    .update(enrollments)
    .set({ assignedTeacherId: teacherId })
    .where(eq(enrollments.id, enrollmentId));

  return true;
}
