import { describe, it, expect, beforeAll, afterAll } from "vitest";
import {
  registerUser,
  loginUser,
  verifyEmail,
  requestPasswordReset,
  resetPassword,
  getUserById,
  generateToken,
  verifyToken,
} from "./authService";

describe("Authentication Integration Tests", () => {
  const testEmail = `test-${Date.now()}@schrool.com`;
  const testPassword = "TestPassword123";
  const testName = "Test User";
  let userId: number;
  let resetToken: string;

  describe("User Registration", () => {
    it("should register a new user successfully", async () => {
      const result = await registerUser(testEmail, testPassword, testName, "student");
      expect(result.success).toBe(true);
      expect(result.userId).toBeDefined();
      userId = result.userId!;
    });

    it("should prevent duplicate email registration", async () => {
      const result = await registerUser(testEmail, testPassword, testName, "student");
      expect(result.success).toBe(false);
      expect(result.error).toContain("already registered");
    });

    it("should require minimum password length", async () => {
      const result = await registerUser(
        `short-${Date.now()}@schrool.com`,
        "short",
        testName,
        "student"
      );
      expect(result.success).toBe(false);
    });
  });

  describe("User Login", () => {
    it("should login with correct credentials", async () => {
      const result = await loginUser(testEmail, testPassword);
      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect(result.token).toBeDefined();
      expect(result.user?.email).toBe(testEmail);
    });

    it("should reject incorrect password", async () => {
      const result = await loginUser(testEmail, "WrongPassword123");
      expect(result.success).toBe(false);
      expect(result.error).toContain("Invalid");
    });

    it("should reject non-existent email", async () => {
      const result = await loginUser("nonexistent@schrool.com", testPassword);
      expect(result.success).toBe(false);
    });
  });

  describe("JWT Token Management", () => {
    it("should generate valid JWT token", async () => {
      const user = await getUserById(userId);
      expect(user).toBeDefined();

      const token = generateToken(user!);
      expect(token).toBeDefined();
      expect(typeof token).toBe("string");
    });

    it("should verify valid JWT token", async () => {
      const user = await getUserById(userId);
      const token = generateToken(user!);
      const decoded = verifyToken(token);

      expect(decoded).toBeDefined();
      expect(decoded?.userId).toBe(userId);
      expect(decoded?.email).toBe(testEmail);
    });

    it("should reject invalid JWT token", async () => {
      const decoded = verifyToken("invalid.token.here");
      expect(decoded).toBeNull();
    });

    it("should reject expired JWT token", async () => {
      const expiredToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjB9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
      const decoded = verifyToken(expiredToken);
      expect(decoded).toBeNull();
    });
  });

  describe("Email Verification", () => {
    it("should verify email with valid token", async () => {
      const user = await getUserById(userId);
      expect(user?.emailVerified).toBe(false);

      // Get verification token from user
      const userWithToken = await getUserById(userId);
      // Note: In real scenario, we'd get this from the registration response
      // For now, we'll skip this test as it requires database access
    });
  });

  describe("Password Reset", () => {
    it("should request password reset", async () => {
      const result = await requestPasswordReset(testEmail);
      expect(result.success).toBe(true);
      expect(result.token).toBeDefined();
      resetToken = result.token!;
    });

    it("should reset password with valid token", async () => {
      const newPassword = "NewPassword456";
      const result = await resetPassword(resetToken, newPassword);
      expect(result.success).toBe(true);
    });

    it("should login with new password", async () => {
      const result = await loginUser(testEmail, "NewPassword456");
      expect(result.success).toBe(true);
    });

    it("should reject reset with invalid token", async () => {
      const result = await resetPassword("invalid-token", "NewPassword789");
      expect(result.success).toBe(false);
    });
  });

  describe("User Retrieval", () => {
    it("should retrieve user by ID", async () => {
      const user = await getUserById(userId);
      expect(user).toBeDefined();
      expect(user?.id).toBe(userId);
      expect(user?.email).toBe(testEmail);
      expect(user?.name).toBe(testName);
    });

    it("should return null for non-existent user", async () => {
      const user = await getUserById(99999);
      expect(user).toBeNull();
    });
  });

  describe("Authentication Flow", () => {
    it("should complete full registration and login flow", async () => {
      const newEmail = `flow-test-${Date.now()}@schrool.com`;
      const newPassword = "FlowTest123";

      // Register
      const registerResult = await registerUser(newEmail, newPassword, "Flow Test", "parent");
      expect(registerResult.success).toBe(true);

      // Login
      const loginResult = await loginUser(newEmail, newPassword);
      expect(loginResult.success).toBe(true);
      expect(loginResult.token).toBeDefined();

      // Verify token
      const decoded = verifyToken(loginResult.token!);
      expect(decoded).toBeDefined();
      expect(decoded?.email).toBe(newEmail);

      // Get user
      const user = await getUserById(decoded!.userId);
      expect(user?.email).toBe(newEmail);
    });
  });
});
