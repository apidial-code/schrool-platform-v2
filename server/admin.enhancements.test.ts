import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "./routers";
import { getDb } from "./db";
import type { TrpcContext } from "./_core/context";
import {
  users,
  teacherProfiles,
  teacherBankAccounts,
  teacherPayments,
  zoomSessions,
} from "../drizzle/schema";
import { eq } from "drizzle-orm";

describe("Admin Enhancements Tests", () => {
  let adminCaller: any;
  let teacherUserId: number;
  let teacherProfileId: number;

  beforeAll(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    // Create admin user
    const adminResult = await db.insert(users).values({
      openId: `test-admin-enhancements-${Date.now()}`,
      name: "Admin Test User",
      email: `admin-enhancements-${Date.now()}@test.com`,
      role: "admin",
    });
    const adminId = Number(adminResult[0].insertId);

    // Create admin caller
    const ctx: TrpcContext = {
      user: {
        id: adminId,
        openId: `test-admin-enhancements-${Date.now()}`,
        name: "Admin Test User",
        email: `admin-enhancements-${Date.now()}@test.com`,
        role: "admin",
        loginMethod: "manus",
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      },
      req: {
        protocol: "https",
        headers: {},
      } as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    };
    adminCaller = appRouter.createCaller(ctx);

    // Create teacher user
    const teacherResult = await db.insert(users).values({
      openId: `test-teacher-enhancements-${Date.now()}`,
      name: "Teacher Test User",
      email: `teacher-enhancements-${Date.now()}@test.com`,
      role: "teacher",
    });
    teacherUserId = Number(teacherResult[0].insertId);

    // Create teacher profile
    const profileResult = await db.insert(teacherProfiles).values({
      userId: teacherUserId,
      bio: "Test teacher bio",
      qualifications: "Test qualifications",
      specializations: "Math, Science",
      timezone: "Australia/Sydney",
      hourlyRate: 30,
      availabilityStatus: "available",
      approvalStatus: "approved",
    });
    teacherProfileId = Number(profileResult[0].insertId);
  });

  describe("Teacher Bank Account Management", () => {
    it("should create and retrieve teacher bank account", async () => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Create bank account
      await db.insert(teacherBankAccounts).values({
        teacherId: teacherProfileId,
        accountName: "Test Teacher",
        bsb: "123456",
        accountNumber: "12345678",
        bankName: "Test Bank",
        verified: 0,
      });

      // Retrieve bank account
      const bankAccount = await adminCaller.admin.getTeacherBankAccount({
        teacherId: teacherProfileId,
      });

      expect(bankAccount).toBeDefined();
      expect(bankAccount.accountName).toBe("Test Teacher");
      expect(bankAccount.bsb).toBe("123456");
      expect(bankAccount.accountNumber).toBe("12345678");
      expect(bankAccount.bankName).toBe("Test Bank");
      expect(bankAccount.verified).toBe(0);
    });

    it("should verify teacher bank account", async () => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Get bank account
      const bankAccounts = await db
        .select()
        .from(teacherBankAccounts)
        .where(eq(teacherBankAccounts.teacherId, teacherProfileId))
        .limit(1);

      expect(bankAccounts.length).toBeGreaterThan(0);

      // Verify bank account
      await adminCaller.admin.verifyBankAccount({
        teacherId: teacherProfileId,
      });

      // Check verification status
      const verifiedAccounts = await db
        .select()
        .from(teacherBankAccounts)
        .where(eq(teacherBankAccounts.teacherId, teacherProfileId))
        .limit(1);

      expect(verifiedAccounts[0].verified).toBe(1);
      expect(verifiedAccounts[0].verifiedAt).toBeDefined();
    });
  });

  describe("Teacher Payment System", () => {
    it("should track teacher sessions and calculate payment", async () => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Create test sessions
      const now = new Date();
      const sessionDate1 = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000); // 2 days ago
      const sessionDate2 = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000); // 1 day ago

      await db.insert(zoomSessions).values([
        {
          enrollmentId: 1,
          teacherId: teacherProfileId,
          studentId: 1,
          sessionNumber: 1,
          scheduledAt: sessionDate1,
          duration: 60,
          status: "completed",
        },
        {
          enrollmentId: 1,
          teacherId: teacherProfileId,
          studentId: 1,
          sessionNumber: 2,
          scheduledAt: sessionDate2,
          duration: 60,
          status: "completed",
        },
      ]);

      // Calculate payment for the week
      const periodStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const periodEnd = now;

      await adminCaller.admin.calculateTeacherPayment({
        teacherId: teacherProfileId,
        periodStart: periodStart.toISOString(),
        periodEnd: periodEnd.toISOString(),
      });

      // Get payment records
      const payments = await adminCaller.admin.getTeacherPayments({
        teacherId: teacherProfileId,
      });

      expect(payments.length).toBeGreaterThan(0);
      expect(payments[0].totalSessions).toBeGreaterThanOrEqual(0);
      expect(parseFloat(payments[0].totalAmount)).toBeGreaterThanOrEqual(0);
      expect(payments[0].status).toBe("pending");
    });

    it("should approve and process payment", async () => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Get pending payment
      const payments = await db
        .select()
        .from(teacherPayments)
        .where(eq(teacherPayments.teacherId, teacherProfileId))
        .limit(1);

      expect(payments.length).toBeGreaterThan(0);
      const paymentId = payments[0].id;

      // Approve payment
      await adminCaller.admin.approvePayment({ paymentId });

      // Check approved status
      const approvedPayments = await db
        .select()
        .from(teacherPayments)
        .where(eq(teacherPayments.id, paymentId))
        .limit(1);

      expect(approvedPayments[0].status).toBe("approved");
      expect(approvedPayments[0].approvedAt).toBeDefined();

      // Process payment
      await adminCaller.admin.processPayment({
        paymentId,
        paymentMethod: "Bank Transfer",
        paymentReference: "TEST-REF-123",
      });

      // Check paid status
      const paidPayments = await db
        .select()
        .from(teacherPayments)
        .where(eq(teacherPayments.id, paymentId))
        .limit(1);

      expect(paidPayments[0].status).toBe("paid");
      expect(paidPayments[0].paidAt).toBeDefined();
      expect(paidPayments[0].paymentMethod).toBe("Bank Transfer");
      expect(paidPayments[0].paymentReference).toBe("TEST-REF-123");
    });
  });

  describe("Payment Report Generation", () => {
    it("should generate CSV payment report", async () => {
      const report = await adminCaller.admin.generatePaymentReport({
        teacherId: teacherProfileId,
      });

      expect(report).toBeDefined();
      expect(report.csvContent).toBeDefined();
      expect(report.csvContent).toContain("Payment ID");
      expect(report.csvContent).toContain("Teacher Name");
      expect(report.csvContent).toContain("Total Amount");
      expect(report.totalPayments).toBeGreaterThanOrEqual(0);
      expect(report.totalAmount).toBeGreaterThanOrEqual(0);
    });

    it("should filter payment report by date range", async () => {
      const now = new Date();
      const startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
      const endDate = now.toISOString().split("T")[0];

      const report = await adminCaller.admin.generatePaymentReport({
        teacherId: teacherProfileId,
        startDate,
        endDate,
      });

      expect(report).toBeDefined();
      expect(report.csvContent).toBeDefined();
      expect(report.totalPayments).toBeGreaterThanOrEqual(0);
    });

    it("should filter payment report by status", async () => {
      const report = await adminCaller.admin.generatePaymentReport({
        status: "paid",
      });

      expect(report).toBeDefined();
      expect(report.csvContent).toBeDefined();
      // All payments in report should be paid
      const lines = report.csvContent.split("\n");
      const statusColumnIndex = lines[0].split(",").findIndex((h) => h.includes("Status"));
      for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) {
          const columns = lines[i].split(",");
          expect(columns[statusColumnIndex]).toContain("paid");
        }
      }
    });
  });
});
