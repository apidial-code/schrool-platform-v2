import { getDb } from "../db";
import { zoomSessions, enrollments, users } from "../../drizzle/schema";
import { createZoomMeeting, deleteZoomMeeting } from "./zoomOAuth";
import { eq, and } from "drizzle-orm";

interface SessionScheduleData {
  enrollmentId: number;
  studentId: number;
  teacherId: number;
  sessionNumber: number;
  scheduledAt: Date;
  duration?: number;
  timezone?: string;
}

/**
 * Create a Zoom session and store in database
 */
export async function createZoomSession(
  data: SessionScheduleData
): Promise<{ sessionId: number; zoomLink: string; zoomPassword?: string }> {
  try {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Get teacher user info
    const teacherResult = await db.select().from(users).where(eq(users.id, data.teacherId)).limit(1);
    const teacher = teacherResult[0];

    if (!teacher) {
      throw new Error(`Teacher not found: ${data.teacherId}`);
    }

    // Create Zoom meeting
    const zoomMeeting = await createZoomMeeting(data.teacherId, {
      topic: `SCHROOL Session ${data.sessionNumber}`,
      type: 2, // Scheduled meeting
      start_time: data.scheduledAt.toISOString(),
      duration: data.duration || 60,
      timezone: data.timezone || "UTC",
      password: generateZoomPassword(),
      settings: {
        host_video: true,
        participant_video: true,
        join_before_host: true,
        mute_upon_entry: false,
        waiting_room: false,
        auto_recording: "cloud",
      },
    });

    // Store session in database
    const insertResult = await db.insert(zoomSessions).values({
      enrollmentId: data.enrollmentId,
      studentId: data.studentId,
      teacherId: data.teacherId,
      sessionNumber: data.sessionNumber,
      scheduledAt: data.scheduledAt,
      duration: data.duration || 60,
      zoomMeetingId: zoomMeeting.id.toString(),
      zoomLink: zoomMeeting.join_url,
      zoomPassword: zoomMeeting.password,
      status: "scheduled",
    });

    return {
      sessionId: insertResult[0]?.insertId || 0,
      zoomLink: zoomMeeting.join_url,
      zoomPassword: zoomMeeting.password,
    };
  } catch (error) {
    console.error("[Zoom Scheduling] Session creation failed:", error);
    throw error;
  }
}

/**
 * Create multiple Zoom sessions for an enrollment (bulk creation)
 */
export async function createBulkZoomSessions(
  enrollmentId: number,
  studentId: number,
  teacherId: number,
  startDate: Date,
  sessionCount: number,
  timezone: string = "UTC"
): Promise<number[]> {
  const sessionIds: number[] = [];
  let currentDate = new Date(startDate);

  for (let i = 1; i <= sessionCount; i++) {
    try {
      // Schedule sessions 2x per week (Monday and Thursday)
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        // Skip weekends
        currentDate.setDate(currentDate.getDate() + 1);
      }

      const result = await createZoomSession({
        enrollmentId,
        studentId,
        teacherId,
        sessionNumber: i,
        scheduledAt: currentDate,
        timezone,
      });

      sessionIds.push(result.sessionId);

      // Move to next session date (3-4 days later for 2x per week)
      currentDate.setDate(currentDate.getDate() + 3);
    } catch (error) {
      console.error(
        `[Zoom Scheduling] Failed to create session ${i}:`,
        error
      );
      // Continue with next session instead of failing completely
    }
  }

  return sessionIds;
}

/**
 * Reschedule a Zoom session
 */
export async function rescheduleZoomSession(
  sessionId: number,
  newScheduledAt: Date
): Promise<void> {
  try {
    // Get current session
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    const sessionResult = await db.select().from(zoomSessions).where(eq(zoomSessions.id, sessionId)).limit(1);
    const session = sessionResult[0];

    if (!session) {
      throw new Error(`Session not found: ${sessionId}`);
    }

    if (!session.zoomMeetingId) {
      throw new Error(`No Zoom meeting ID for session: ${sessionId}`);
    }

    // Update Zoom meeting
    await updateZoomMeetingTime(
      session.teacherId,
      session.zoomMeetingId,
      newScheduledAt
    );

    // Update database
    await db
      .update(zoomSessions)
      .set({
        scheduledAt: newScheduledAt,
        status: "rescheduled",
        updatedAt: new Date(),
      })
      .where(eq(zoomSessions.id, sessionId));
  } catch (error) {
    console.error("[Zoom Scheduling] Reschedule failed:", error);
    throw error;
  }
}

/**
 * Cancel a Zoom session
 */
export async function cancelZoomSession(
  sessionId: number,
  reason?: string
): Promise<void> {
  try {
    // Get current session
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    const sessionResult = await db.select().from(zoomSessions).where(eq(zoomSessions.id, sessionId)).limit(1);
    const session = sessionResult[0];

    if (!session) {
      throw new Error(`Session not found: ${sessionId}`);
    }

    if (session.zoomMeetingId) {
      // Delete Zoom meeting
      await deleteZoomMeeting(session.teacherId, session.zoomMeetingId);
    }

    // Update database
    await db
      .update(zoomSessions)
      .set({
        status: "cancelled",
        cancelledAt: new Date(),
        cancellationReason: reason,
        updatedAt: new Date(),
      })
      .where(eq(zoomSessions.id, sessionId));
  } catch (error) {
    console.error("[Zoom Scheduling] Cancellation failed:", error);
    throw error;
  }
}

/**
 * Get upcoming sessions for a user
 */
export async function getUpcomingSessions(
  userId: number,
  role: "student" | "teacher" | "parent"
) {
  try {
    const db = await getDb();
    if (!db) return [];

    if (role === "student") {
      return await db.select().from(zoomSessions).where(and(
        eq(zoomSessions.studentId, userId),
        eq(zoomSessions.status, "scheduled")
      ));
    } else if (role === "teacher") {
      return await db.select().from(zoomSessions).where(and(
        eq(zoomSessions.teacherId, userId),
        eq(zoomSessions.status, "scheduled")
      ));
    }
    return [];
  } catch (error) {
    console.error("[Zoom Scheduling] Get upcoming sessions failed:", error);
    throw error;
  }
}

/**
 * Helper: Update Zoom meeting time
 */
async function updateZoomMeetingTime(
  userId: number,
  meetingId: string,
  newTime: Date
): Promise<void> {
  const { updateZoomMeeting } = await import("./zoomOAuth");
  await updateZoomMeeting(userId, meetingId, {
    start_time: newTime.toISOString(),
  });
}

/**
 * Helper: Generate random Zoom password
 */
function generateZoomPassword(): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let password = "";
  for (let i = 0; i < 10; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}
