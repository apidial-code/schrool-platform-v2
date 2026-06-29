import { Router, Request, Response } from "express";
import {
  registerUser,
  loginUser,
  verifyEmail,
  requestPasswordReset,
  resetPassword,
  generateToken,
  getUserById,
} from "../authService";
import { sendVerificationEmail, sendPasswordResetEmail } from "../emailService";

const router = Router();

/**
 * POST /auth/register
 * Register new user with email and password
 */
router.post("/register", async (req: Request, res: Response) => {
  try {
    const { email, password, name, role } = req.body;

    // Validate input
    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        error: "Email, password, and name are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        error: "Password must be at least 8 characters",
      });
    }

    // Register user
    const result = await registerUser(
      email,
      password,
      name,
      role || "student"
    );

    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error,
      });
    }

    // Send verification email
    const user = await getUserById(result.userId!);
    if (user) {
      await sendVerificationEmail(email, user.name || "User");
    }

    return res.status(201).json({
      success: true,
      message: "Registration successful. Please check your email to verify your account.",
      userId: result.userId,
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({
      success: false,
      error: "Registration failed",
    });
  }
});

/**
 * POST /auth/login
 * Login user with email and password
 */
router.post("/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Email and password are required",
      });
    }

    // Login user
    const result = await loginUser(email, password);

    if (!result.success) {
      return res.status(401).json({
        success: false,
        error: result.error,
      });
    }

    // Set JWT token in cookie
    res.cookie("auth_token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.json({
      success: true,
      user: result.user,
      token: result.token,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      error: "Login failed",
    });
  }
});

/**
 * POST /auth/logout
 * Logout user by clearing token cookie
 */
router.post("/logout", (req: Request, res: Response) => {
  res.clearCookie("auth_token");
  return res.json({
    success: true,
    message: "Logged out successfully",
  });
});

/**
 * POST /auth/verify-email
 * Verify email with verification token
 */
router.post("/verify-email", async (req: Request, res: Response) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        error: "Verification token is required",
      });
    }

    const result = await verifyEmail(token);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error,
      });
    }

    return res.json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    console.error("Email verification error:", error);
    return res.status(500).json({
      success: false,
      error: "Email verification failed",
    });
  }
});

/**
 * GET /auth/verify-email/:token
 * Verify email via link (for email clients)
 */
router.get("/verify-email/:token", async (req: Request, res: Response) => {
  try {
    const { token } = req.params;

    const result = await verifyEmail(token);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error,
      });
    }

    // Redirect to login page with success message
    return res.redirect(
      `/login?verified=true&message=Email verified successfully`
    );
  } catch (error) {
    console.error("Email verification error:", error);
    return res.status(500).json({
      success: false,
      error: "Email verification failed",
    });
  }
});

/**
 * POST /auth/forgot-password
 * Request password reset
 */
router.post("/forgot-password", async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: "Email is required",
      });
    }

    const result = await requestPasswordReset(email);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error,
      });
    }

    // Send password reset email
    await sendPasswordResetEmail(email, result.token!);

    return res.json({
      success: true,
      message: "Password reset link sent to your email",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return res.status(500).json({
      success: false,
      error: "Password reset request failed",
    });
  }
});

/**
 * POST /auth/reset-password
 * Reset password with reset token
 */
router.post("/reset-password", async (req: Request, res: Response) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({
        success: false,
        error: "Reset token and new password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        error: "Password must be at least 8 characters",
      });
    }

    const result = await resetPassword(token, password);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error,
      });
    }

    return res.json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({
      success: false,
      error: "Password reset failed",
    });
  }
});

/**
 * GET /auth/me
 * Get current user from JWT token
 */
router.get("/me", async (req: Request, res: Response) => {
  try {
    // Get token from cookie or Authorization header
    const token =
      req.cookies.auth_token ||
      req.headers.authorization?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Not authenticated",
      });
    }

    // Import here to avoid circular dependency
    const { verifyToken } = await import("../authService");
    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        error: "Invalid token",
      });
    }

    const user = await getUserById(decoded.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    return res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Get current user error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to get user",
    });
  }
});

export default router;
