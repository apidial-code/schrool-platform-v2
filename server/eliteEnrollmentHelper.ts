import { getDb } from "./db";
import { zoomSessions, enrollments, teacherProfiles } from "../drizzle/schema";
import { eq, and } from "drizzle-orm";

/**
 * Calculate the first tutor session date based on enrollment date and preferred days
 * 
 * Logic:
 * - Count 5 weekdays from enrollment date
 * - If preferred days include that 5th weekday, schedule on that day
 * - Otherwise, schedule on the next preferred day after the 5th weekday
 * - If no preferred days match, schedule on the 5th weekday itself
 * 
 * Example:
 * - Enrolled on Tuesday, preferred days: [Tuesday, Friday]
 * - 5th weekday from Tuesday: Monday (next week)
 * - Monday is not in preferred days, so next preferred day is Tuesday (same week)
 * - First session: Tuesday (same week)
 * 
 * - Enrolled on Tuesday, preferred days: [Wednesday, Friday]
 * - 5th weekday from Tuesday: Monday (next week)
 * - Monday is not in preferred days, next preferred day is Wednesday (same week)
 * - First session: Wednesday (same week)
 */
export function calculateFirstSessionDate(
  enrollmentDate: Date,
  preferredDays: string[] // ["Tuesday", "Friday"]
): Date {
  const date = new Date(enrollmentDate);
  let weekdayCount = 0;
  
  // Convert day names to numbers (0=Sunday, 1=Monday, ..., 6=Saturday)
  const dayNameToNumber: Record<string, number> = {
    "Sunday": 0,
    "Monday": 1,
    "Tuesday": 2,
    "Wednesday": 3,
    "Thursday": 4,
    "Friday": 5,
    "Saturday": 6,
  };
  
  const preferredDayNumbers = preferredDays.map(day => dayNameToNumber[day]);
  
  // Count 5 weekdays from enrollment date
  while (weekdayCount < 5) {
    date.setDate(date.getDate() + 1);
    const dayOfWeek = date.getDay();
    // Count Monday-Friday as weekdays (1-5)
    if (dayOfWeek >= 1 && dayOfWeek <= 5) {
      weekdayCount++;
    }
  }
  
  // Now `date` is the 5th weekday
  // Check if this day is in preferred days
  const fiftWeekdayNumber = date.getDay();
  
  if (preferredDayNumbers.includes(fiftWeekdayNumber)) {
    // Perfect! The 5th weekday is a preferred day
    return date;
  }
  
  // Find the next preferred day after the 5th weekday
  let nextDate = new Date(date);
  let daysChecked = 0;
  
  while (daysChecked < 7) {
    nextDate.setDate(nextDate.getDate() + 1);
    const dayOfWeek = nextDate.getDay();
    
    if (preferredDayNumbers.includes(dayOfWeek)) {
      return nextDate;
    }
    
    daysChecked++;
  }
  
  // Fallback: return the 5th weekday if no preferred day found
  return date;
}

/**
 * Generate 48 tutor sessions for Elite enrollment
 * Sessions are scheduled on preferred days at preferred time
 * 
 * Example:
 * - First session: Tuesday, March 25, 2025 at 4:00 PM
 * - Sessions: Every Tuesday and Friday at 4:00 PM for 24 weeks (48 sessions)
 */
export function generateTutorSessions(
  firstSessionDate: Date,
  preferredDays: string[], // ["Tuesday", "Friday"]
  preferredTime: string, // "16:00" (4 PM)
  sessionCount: number = 48
): Array<{ scheduledAt: Date; sessionNumber: number }> {
  const sessions: Array<{ scheduledAt: Date; sessionNumber: number }> = [];
  
  const dayNameToNumber: Record<string, number> = {
    "Sunday": 0,
    "Monday": 1,
    "Tuesday": 2,
    "Wednesday": 3,
    "Thursday": 4,
    "Friday": 5,
    "Saturday": 6,
  };
  
  const preferredDayNumbers = preferredDays.map(day => dayNameToNumber[day]);
  
  // Parse time (e.g., "16:00" -> 16 hours, 0 minutes)
  const [hours, minutes] = preferredTime.split(":").map(Number);
  
  let currentDate = new Date(firstSessionDate);
  currentDate.setHours(hours, minutes, 0, 0);
  
  let sessionNumber = 1;
  
  // Generate sessions on preferred days
  while (sessionNumber <= sessionCount) {
    const dayOfWeek = currentDate.getDay();
    
    if (preferredDayNumbers.includes(dayOfWeek)) {
      sessions.push({
        scheduledAt: new Date(currentDate),
        sessionNumber,
      });
      sessionNumber++;
    }
    
    // Move to next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return sessions;
}

/**
 * Create Elite enrollment with tutor assignment and session generation
 */
export async function createEliteEnrollment(enrollmentId: number, teacherId: number) {
  const db = getDb();
  
  try {
    // Get enrollment details
    const enrollment = await db.query.enrollments.findFirst({
      where: eq(enrollments.id, enrollmentId),
    });
    
    if (!enrollment) {
      throw new Error(`Enrollment ${enrollmentId} not found`);
    }
    
    // Parse preferred days and times
    const preferredDays = enrollment.preferredDays ? JSON.parse(enrollment.preferredDays) : [];
    const preferredTimes = enrollment.preferredTimes ? JSON.parse(enrollment.preferredTimes) : [];
    
    if (preferredDays.length === 0 || preferredTimes.length === 0) {
      throw new Error("Elite enrollment must have preferred days and times");
    }
    
    // Calculate first session date
    const firstSessionDate = calculateFirstSessionDate(
      enrollment.enrolledAt || new Date(),
      preferredDays
    );
    
    // Generate 48 sessions
    const preferredTime = preferredTimes[0]; // Use first preferred time
    const sessionsList = generateTutorSessions(
      firstSessionDate,
      preferredDays,
      preferredTime,
      48
    );
    
    // Create zoom sessions in database
    for (const session of sessionsList) {
      await db.insert(zoomSessions).values({
        enrollmentId,
        studentId: enrollment.userId || 0,
        teacherId,
        sessionNumber: session.sessionNumber,
        scheduledAt: session.scheduledAt,
        duration: 60,
        status: "scheduled",
      });
    }
    
    // Update enrollment with teacher assignment
    await db
      .update(enrollments)
      .set({
        assignedTeacherId: teacherId,
        status: "active",
      })
      .where(eq(enrollments.id, enrollmentId));
    
    return {
      success: true,
      firstSessionDate,
      sessionCount: sessionsList.length,
      sessions: sessionsList,
    };
  } catch (error) {
    console.error("[Elite Enrollment] Error:", error);
    throw error;
  }
}
