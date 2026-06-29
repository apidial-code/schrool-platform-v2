/**
 * Enrollment Verification Routes
 * Handles email verification after enrollment payment
 */

import { Router, Request, Response } from 'express';
import { getDb } from '../db';
import { enrollments } from '../../drizzle/schema';
import { eq } from 'drizzle-orm';
import jwt from 'jsonwebtoken';
import { ENV } from '../_core/env';

const router = Router();

interface VerificationTokenPayload {
  enrollmentId: number;
  parentEmail: string;
  studentName: string;
}

/**
 * Generate verification token for enrollment
 */
export async function generateEnrollmentVerificationToken(enrollmentId: number, parentEmail: string, studentName: string): Promise<string> {
  const payload: VerificationTokenPayload = {
    enrollmentId,
    parentEmail,
    studentName,
  };

  const token = jwt.sign(payload, ENV.cookieSecret, { expiresIn: '24h' });
  return token;
}

/**
 * Verify enrollment token and create session
 */
export async function verifyEnrollmentToken(token: string): Promise<{ valid: boolean; payload?: VerificationTokenPayload; error?: string }> {
  try {
    const payload = jwt.verify(token, ENV.cookieSecret) as VerificationTokenPayload;
    return { valid: true, payload };
  } catch (error: any) {
    return { valid: false, error: error.message || 'Invalid or expired token' };
  }
}

/**
 * GET /api/enrollment/verify/:token
 * Verify enrollment email and auto-login parent
 */
router.get('/verify/:token', async (req: Request, res: Response) => {
  try {
    const { token } = req.params;

    console.log('[Enrollment Verification] Verifying token:', token.substring(0, 20) + '...');

    // Verify token
    const verification = await verifyEnrollmentToken(token);

    if (!verification.valid || !verification.payload) {
      console.error('[Enrollment Verification] Invalid token:', verification.error);
      return res.status(400).json({
        success: false,
        error: verification.error || 'Invalid or expired verification link',
      });
    }

    const { enrollmentId, parentEmail, studentName } = verification.payload;

    console.log('[Enrollment Verification] Token verified for enrollment:', enrollmentId);

    // Get enrollment from database
    const db = await getDb();
    if (!db) {
      throw new Error('Database not available');
    }

    const result = await db
      .select()
      .from(enrollments)
      .where(eq(enrollments.id, enrollmentId))
      .limit(1);

    const enrollment = result[0];

    if (!enrollment) {
      console.error('[Enrollment Verification] Enrollment not found:', enrollmentId);
      return res.status(404).json({
        success: false,
        error: 'Enrollment not found',
      });
    }

    // Mark enrollment as email verified
    await db
      .update(enrollments)
      .set({ emailVerified: 1, verifiedAt: new Date() })
      .where(eq(enrollments.id, enrollmentId));

    console.log('[Enrollment Verification] Enrollment verified:', enrollmentId);

    // Create JWT session token for auto-login
    const sessionToken = jwt.sign(
      {
        enrollmentId,
        parentEmail,
        studentName,
        role: 'parent',
        type: 'enrollment_session',
      },
      ENV.cookieSecret,
      { expiresIn: '30d' }
    );

    // Set session cookie
    res.cookie('enrollment_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    console.log('[Enrollment Verification] Session cookie set for enrollment:', enrollmentId);

    // Redirect to parent dashboard with enrollment details
    const dashboardUrl = `${process.env.VITE_APP_URL || 'https://schroolapp-athkxnrz.manus.space'}/dashboard/parent?enrollment=${enrollmentId}&verified=true`;

    console.log('[Enrollment Verification] Redirecting to:', dashboardUrl);

    res.redirect(dashboardUrl);
  } catch (error: any) {
    console.error('[Enrollment Verification] Error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Verification failed',
    });
  }
});

export default router;
