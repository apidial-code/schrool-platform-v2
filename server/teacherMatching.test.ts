import { describe, it, expect, beforeAll } from "vitest";
import { findBestTeacher, assignTeacherToEnrollment } from "./teacherMatching";
import { getDb } from "./db";
import { teacherProfiles, teacherAvailability, courses, enrollments, users } from "../drizzle/schema";
import { eq } from "drizzle-orm";

describe("Teacher Matching Algorithm", () => {
  let testCourseId: number;
  let testTeacherId1: number;
  let testTeacherId2: number;
  let testUserId1: number;
  let testUserId2: number;

  beforeAll(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create test users for teachers
    const [user1Result] = await db.insert(users).values({
      openId: `test-teacher-1-${Date.now()}`,
      name: "Test Teacher 1",
      email: `teacher1-${Date.now()}@test.com`,
      role: "teacher",
    });
    testUserId1 = Number(user1Result.insertId);

    const [user2Result] = await db.insert(users).values({
      openId: `test-teacher-2-${Date.now()}`,
      name: "Test Teacher 2",
      email: `teacher2-${Date.now()}@test.com`,
      role: "teacher",
    });
    testUserId2 = Number(user2Result.insertId);

    // Create test course
    const [courseResult] = await db.insert(courses).values({
      yearLevel: "Year 5/6",
      durationWeeks: 24,
      sessionsCount: 48,
      standardPrice: "1200.00",
      elitePrice: "2400.00",
      description: "Test course for matching",
      isActive: 1,
    });
    testCourseId = Number(courseResult.insertId);

    // Create teacher 1 profile (specializes in Year 5/6, Australia/Sydney timezone)
    const [teacher1Result] = await db.insert(teacherProfiles).values({
      userId: testUserId1,
      specializations: "Year 5/6,Year 7",
      timezone: "Australia/Sydney",
      bio: "Test teacher 1",
      qualifications: "Test qualifications",
      experience: "5 years",
      status: "approved",
      isActive: 1,
    });
    testTeacherId1 = Number(teacher1Result.insertId);

    // Create teacher 2 profile (specializes in Year 7/8, different timezone)
    const [teacher2Result] = await db.insert(teacherProfiles).values({
      userId: testUserId2,
      specializations: "Year 7,Year 8",
      timezone: "America/New_York",
      bio: "Test teacher 2",
      qualifications: "Test qualifications",
      experience: "3 years",
      status: "approved",
      isActive: 1,
    });
    testTeacherId2 = Number(teacher2Result.insertId);

    // Add availability for teacher 1 (Monday, Wednesday, Friday 9am-5pm Sydney time)
    await db.insert(teacherAvailability).values([
      {
        teacherId: testTeacherId1,
        dayOfWeek: 1, // Monday
        startTime: "09:00",
        endTime: "17:00",
        timezone: "Australia/Sydney",
      },
      {
        teacherId: testTeacherId1,
        dayOfWeek: 3, // Wednesday
        startTime: "09:00",
        endTime: "17:00",
        timezone: "Australia/Sydney",
      },
      {
        teacherId: testTeacherId1,
        dayOfWeek: 5, // Friday
        startTime: "09:00",
        endTime: "17:00",
        timezone: "Australia/Sydney",
      },
    ]);

    // Add availability for teacher 2 (Tuesday, Thursday)
    await db.insert(teacherAvailability).values([
      {
        teacherId: testTeacherId2,
        dayOfWeek: 2, // Tuesday
        startTime: "10:00",
        endTime: "18:00",
        timezone: "America/New_York",
      },
      {
        teacherId: testTeacherId2,
        dayOfWeek: 4, // Thursday
        startTime: "10:00",
        endTime: "18:00",
        timezone: "America/New_York",
      },
    ]);
  });

  it("should find best matching teacher for Year 5/6 course with matching timezone and days", async () => {
    const match = await findBestTeacher({
      courseId: testCourseId,
      preferredDays: ["Monday", "Wednesday"],
      preferredTimes: ["10:00", "14:00"],
      timezone: "Australia/Sydney",
    });

    expect(match).not.toBeNull();
    expect(match?.teacherId).toBeTypeOf("number");
    expect(match?.matchScore).toBeGreaterThan(0);
    expect(match?.reason).toContain("Same timezone");
    
    // Verify the matched teacher actually specializes in Year 5/6
    const db = await getDb();
    const [teacher] = await db!.select().from(teacherProfiles).where(eq(teacherProfiles.id, match!.teacherId)).limit(1);
    expect(teacher.specializations).toContain("Year 5/6");
  });

  it("should return null when no teacher specializes in the course level", async () => {
    // Create a Year 10 course (no teachers specialize in it - our test teachers only do 5/6/7/8)
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const [year10CourseResult] = await db.insert(courses).values({
      yearLevel: "Year 10",
      durationWeeks: 40,
      sessionsCount: 80,
      standardPrice: "1600.00",
      elitePrice: "3200.00",
      description: "Year 10 test course - no teachers available",
      isActive: 1,
    });
    const year10CourseId = Number(year10CourseResult.insertId);

    const match = await findBestTeacher({
      courseId: year10CourseId,
      preferredDays: ["Monday"],
      preferredTimes: ["10:00"],
      timezone: "Australia/Sydney",
    });

    expect(match).toBeNull();
  });

  it("should assign teacher to enrollment successfully", async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create test user for student
    const [studentUserResult] = await db.insert(users).values({
      openId: `test-student-${Date.now()}`,
      name: "Test Student",
      email: `student-${Date.now()}@test.com`,
      role: "student",
    });
    const studentUserId = Number(studentUserResult.insertId);

    // Create test enrollment
    const [enrollmentResult] = await db.insert(enrollments).values({
      userId: studentUserId,
      courseId: testCourseId,
      tier: "elite",
      status: "pending",
      paymentStatus: "pending",
      paymentType: "upfront",
      paymentAmount: "2400.00",
      timezone: "Australia/Sydney",
    });
    const enrollmentId = Number(enrollmentResult.insertId);

    // Assign teacher
    const success = await assignTeacherToEnrollment(enrollmentId, testTeacherId1);
    expect(success).toBe(true);

    // Verify assignment
    const [enrollment] = await db
      .select()
      .from(enrollments)
      .where(eq(enrollments.id, enrollmentId))
      .limit(1);

    expect(enrollment.assignedTeacherId).toBe(testTeacherId1);
  });

  it("should score teachers based on day/time availability match", async () => {
    const match = await findBestTeacher({
      courseId: testCourseId,
      preferredDays: ["Monday", "Wednesday", "Friday"], // All 3 match teacher 1
      preferredTimes: ["10:00", "14:00"], // Both within teacher 1's hours
      timezone: "Australia/Sydney", // Exact match
    });

    expect(match).not.toBeNull();
    expect(match?.matchScore).toBeGreaterThan(20); // 10 (timezone) + 15 (3 days × 5) + 6 (2 times × 3)
    expect(match?.reason).toContain("Same timezone");
    expect(match?.reason).toContain("matching day");
  });
});
