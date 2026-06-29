import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { Context } from "./_core/context";
import { getDb } from "./db";
import { users, teacherProfiles, teacherAvailability } from "../drizzle/schema";
import { eq } from "drizzle-orm";

// Mock context for authenticated user
const createMockContext = (user: any): Context => ({
  user,
  req: {} as any,
  res: {} as any,
});

// Mock context for admin user
const createAdminContext = (): Context => ({
  user: {
    id: 999,
    openId: "admin-test-openid",
    name: "Admin User",
    email: "admin@test.com",
    role: "admin" as const,
  },
  req: {} as any,
  res: {} as any,
});

// Mock context for regular user (teacher applicant)
const createTeacherContext = (): Context => ({
  user: {
    id: 1001,
    openId: "teacher-test-openid",
    name: "John Teacher",
    email: "teacher@test.com",
    role: "student" as const,
  },
  req: {} as any,
  res: {} as any,
});

describe("Teacher Management System", () => {
  let teacherId: number;
  let teacherProfileId: number;

  beforeAll(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Clean up test data
    await db.delete(teacherAvailability).where(eq(teacherAvailability.teacherId, 1));
    await db.delete(teacherProfiles).where(eq(teacherProfiles.userId, 1001));
    await db.delete(users).where(eq(users.openId, "teacher-test-openid"));
    await db.delete(users).where(eq(users.openId, "admin-test-openid"));

    // Create test users
    await db.insert(users).values({
      openId: "teacher-test-openid",
      name: "John Teacher",
      email: "teacher@test.com",
      role: "student",
    });

    await db.insert(users).values({
      openId: "admin-test-openid",
      name: "Admin User",
      email: "admin@test.com",
      role: "admin",
    });
  });

  describe("Teacher Application", () => {
    it("should allow user to apply as teacher", async () => {
      const caller = appRouter.createCaller(createTeacherContext());

      const result = await caller.teacher.applyAsTeacher({
        qualifications: "Bachelor of Education, Mathematics Major",
        experience: "5 years teaching high school mathematics",
        specializations: ["Year 7", "Year 8"],
        timezone: "Australia/Sydney",
        bio: "Passionate about helping struggling students succeed",
      });

      expect(result.success).toBe(true);
      expect(result.message).toContain("submitted successfully");
    });

    it("should prevent duplicate teacher applications", async () => {
      const caller = appRouter.createCaller(createTeacherContext());

      await expect(
        caller.teacher.applyAsTeacher({
          qualifications: "Another qualification",
          experience: "More experience",
          specializations: ["Year 5/6"],
          timezone: "UTC",
        })
      ).rejects.toThrow("already applied");
    });

    it("should retrieve teacher profile", async () => {
      const caller = appRouter.createCaller(createTeacherContext());

      const profile = await caller.teacher.getMyTeacherProfile();

      expect(profile).toBeDefined();
      expect(profile?.qualifications).toContain("Bachelor of Education");
      expect(profile?.specializations).toContain("Year 7");
      expect(profile?.specializations).toContain("Year 8");
      expect(profile?.timezone).toBe("Australia/Sydney");
      expect(profile?.status).toBe("pending");

      // Store for later tests
      teacherProfileId = profile!.id;
    });
  });

  describe("Teacher Availability", () => {
    it("should allow teacher to set availability", async () => {
      const caller = appRouter.createCaller(createTeacherContext());

      const result = await caller.teacher.setAvailability({
        slots: [
          {
            dayOfWeek: 1, // Monday
            startTime: "09:00",
            endTime: "12:00",
            timezone: "Australia/Sydney",
          },
          {
            dayOfWeek: 3, // Wednesday
            startTime: "14:00",
            endTime: "18:00",
            timezone: "Australia/Sydney",
          },
        ],
      });

      expect(result.success).toBe(true);
      expect(result.message).toContain("updated successfully");
    });

    it("should retrieve teacher availability", async () => {
      const caller = appRouter.createCaller(createTeacherContext());

      const availability = await caller.teacher.getMyAvailability();

      expect(availability).toHaveLength(2);
      expect(availability[0].dayOfWeek).toBe(1);
      expect(availability[0].startTime).toBe("09:00");
      expect(availability[0].endTime).toBe("12:00");
      expect(availability[1].dayOfWeek).toBe(3);
    });

    it("should update existing availability", async () => {
      const caller = appRouter.createCaller(createTeacherContext());

      const result = await caller.teacher.setAvailability({
        slots: [
          {
            dayOfWeek: 2, // Tuesday
            startTime: "10:00",
            endTime: "16:00",
            timezone: "Australia/Sydney",
          },
        ],
      });

      expect(result.success).toBe(true);

      const availability = await caller.teacher.getMyAvailability();
      expect(availability).toHaveLength(1);
      expect(availability[0].dayOfWeek).toBe(2);
    });
  });

  describe("Admin Teacher Management", () => {
    it("should allow admin to view all teachers", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const teachers = await caller.teacher.getAllTeachers({ status: "all" });

      expect(teachers).toBeDefined();
      expect(teachers.length).toBeGreaterThan(0);
      // Verify at least one teacher has the expected structure
      expect(teachers[0]).toHaveProperty("id");
      expect(teachers[0]).toHaveProperty("status");
      expect(teachers[0]).toHaveProperty("specializations");
    });

    it("should allow admin to approve teacher", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const result = await caller.teacher.approveTeacher({
        teacherId: teacherProfileId,
      });

      expect(result.success).toBe(true);
      expect(result.message).toContain("approved");

      // Verify status changed
      const teachers = await caller.teacher.getAllTeachers({ status: "approved" });
      const approved = teachers.find((t) => t.id === teacherProfileId);
      expect(approved?.status).toBe("approved");
    });

    it("should prevent non-admin from approving teachers", async () => {
      const caller = appRouter.createCaller(createTeacherContext());

      await expect(
        caller.teacher.approveTeacher({ teacherId: teacherProfileId })
      ).rejects.toThrow("Only admins");
    });

    it("should allow admin to toggle teacher status", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      // Deactivate
      const result1 = await caller.teacher.toggleTeacherStatus({
        teacherId: teacherProfileId,
        isActive: false,
      });

      expect(result1.success).toBe(true);
      expect(result1.message).toContain("deactivated");

      // Reactivate
      const result2 = await caller.teacher.toggleTeacherStatus({
        teacherId: teacherProfileId,
        isActive: true,
      });

      expect(result2.success).toBe(true);
      expect(result2.message).toContain("activated");
    });

    it("should filter teachers by status", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const pending = await caller.teacher.getAllTeachers({ status: "pending" });
      const approved = await caller.teacher.getAllTeachers({ status: "approved" });

      expect(approved.length).toBeGreaterThan(0);
      expect(approved.every((t) => t.status === "approved")).toBe(true);
    });
  });

  describe("Teacher Profile Updates", () => {
    it("should allow teacher to update their profile", async () => {
      const caller = appRouter.createCaller(createTeacherContext());

      const result = await caller.teacher.updateTeacherProfile({
        bio: "Updated bio with more teaching experience",
        specializations: ["Year 7", "Year 8", "Year 9"],
      });

      expect(result.success).toBe(true);

      const profile = await caller.teacher.getMyTeacherProfile();
      expect(profile?.bio).toContain("Updated bio");
      expect(profile?.specializations).toContain("Year 9");
    });
  });
});
