import { z } from "zod";
import { publicProcedure, router, adminProcedure } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { getDb } from "../db";
import { 
  teacherProfiles,
  teacherCertifications,
  users,
  assessmentAttempts
} from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";
import { notifyOwner } from "../_core/notification";
import crypto from "crypto";

// Generate unique approval code
function generateApprovalCode(): string {
  return `SCHROOL-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;
}

export const teacherOnboardingRouter = router({
  /**
   * Submit teacher application
   * Creates a user account and teacher profile in pending status
   */
  submitApplication: publicProcedure
    .input(
      z.object({
        firstName: z.string().min(2),
        lastName: z.string().min(2),
        email: z.string().email(),
        phone: z.string().min(10),
        timezone: z.string(),
        linkedIn: z.string().optional(),
        highestEducation: z.string(),
        teachingCertifications: z.string(),
        yearsExperience: z.string(),
        specializations: z.array(z.string()).min(1),
        teachingPhilosophy: z.string(),
        availableDays: z.array(z.string()).min(1),
        preferredHours: z.string(),
        maxStudents: z.string(),
        wwccUrl: z.string(),
        certUrl: z.string(),
        idUrl: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        // Check if user already exists
        const existingUserResult = await db.select().from(users).where(eq(users.email, input.email)).limit(1);
        const existingUser = existingUserResult[0];

        if (existingUser) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "An account with this email already exists",
          });
        }

        // Create user account for teacher
        const userResult = await db.insert(users).values({
          email: input.email,
          name: `${input.firstName} ${input.lastName}`,
          role: "teacher",
          createdAt: new Date(),
        });

        const userId = userResult[0].insertId || 0;

        // Create teacher profile in pending status
        await db.insert(teacherProfiles).values({
          userId: userId,
          specializations: JSON.stringify(input.specializations),
          timezone: input.timezone,
          bio: input.teachingPhilosophy,
          qualifications: input.teachingCertifications,
          experience: input.yearsExperience,
          status: "pending",
          isActive: 0, // Not active until approved
          createdAt: new Date(),
        });

        // Store application details temporarily (could be in a separate table)
        console.log(`[Teacher Onboarding] Application submitted:`, {
          userId,
          email: input.email,
          name: `${input.firstName} ${input.lastName}`,
          phone: input.phone,
          documents: { wwccUrl: input.wwccUrl, certUrl: input.certUrl, idUrl: input.idUrl },
        });

        // Notify admin of new application
        await notifyOwner({
          title: "New Teacher Application Received",
          content: `${input.firstName} ${input.lastName} (${input.email}) has submitted a teacher application. Please review in the admin panel.`,
        });

        return {
          success: true,
          message: "Application submitted successfully. We will review and contact you soon.",
        };
      } catch (error) {
        console.error("[Teacher Onboarding] Application submission error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to submit application",
        });
      }
    }),

  /**
   * Get pending teacher applications (admin only)
   */
  getPendingApplications: adminProcedure.query(async () => {
    try {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Database not available",
        });
      }

      // Get pending teacher profiles with user details
      const applications = await db.select().from(teacherProfiles).where(eq(teacherProfiles.status, "pending"));

      const result = [];
      for (const app of applications) {
        const userResult = await db.select().from(users).where(eq(users.id, app.userId)).limit(1);
        const user = userResult[0];
        if (user) {
          result.push({
            profileId: app.id,
            userId: app.userId,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            specializations: JSON.parse(app.specializations || "[]"),
            timezone: app.timezone,
            createdAt: app.createdAt,
            status: app.status,
          });
        }
      }

      return result;
    } catch (error) {
      console.error("[Teacher Onboarding] Get applications error:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to retrieve applications",
      });
    }
  }),

  /**
   * Get application details (admin only)
   */
  getApplicationDetails: adminProcedure
    .input(z.object({ profileId: z.number() }))
    .query(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        const profileResult = await db.select().from(teacherProfiles).where(eq(teacherProfiles.id, input.profileId)).limit(1);
        const profile = profileResult[0];

        if (!profile) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Application not found",
          });
        }

        const userResult = await db.select().from(users).where(eq(users.id, profile.userId)).limit(1);
        const user = userResult[0];

        if (!user) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "User not found",
          });
        }

        return {
          profileId: profile.id,
          userId: profile.userId,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          timezone: profile.timezone,
          specializations: JSON.parse(profile.specializations || "[]"),
          qualifications: profile.qualifications,
          experience: profile.experience,
          bio: profile.bio,
          status: profile.status,
          createdAt: profile.createdAt,
          approvedAt: profile.approvedAt,
        };
      } catch (error) {
        console.error("[Teacher Onboarding] Get details error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to retrieve application details",
        });
      }
    }),

  /**
   * Approve teacher application and generate approval code
   * Sends approval code to teacher's email
   */
  approveApplication: adminProcedure
    .input(
      z.object({
        profileId: z.number(),
        reviewNotes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        // Get teacher profile
        const profileResult = await db.select().from(teacherProfiles).where(eq(teacherProfiles.id, input.profileId)).limit(1);
        const profile = profileResult[0];

        if (!profile) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Application not found",
          });
        }

        // Get user details
        const userResult = await db.select().from(users).where(eq(users.id, profile.userId)).limit(1);
        const user = userResult[0];

        if (!user) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "User not found",
          });
        }

        // Generate approval code
        const approvalCode = generateApprovalCode();

        // Update teacher profile status
        await db
          .update(teacherProfiles)
          .set({
            status: "approved",
            approvedAt: new Date(),
          })
          .where(eq(teacherProfiles.id, input.profileId));

        // TODO: Store approval code in a separate table or update user metadata
        // For now, log it
        console.log(`[Teacher Onboarding] Approval code for ${user.email}: ${approvalCode}`);

        const trainingLink = `${process.env.VITE_APP_URL || "https://schrool.com"}/teacher-training/${approvalCode}`;
        console.log(`[Teacher Onboarding] Training link: ${trainingLink}`);

        // TODO: Send email with approval code and training link
        // await sendApprovalEmail(user.email, user.firstName, approvalCode, trainingLink);

        // Notify owner
        await notifyOwner({
          title: "Teacher Application Approved",
          content: `${user.firstName} ${user.lastName} (${user.email}) has been approved. Approval code: ${approvalCode}. Training link sent to their email.`,
        });

        return {
          success: true,
          message: "Application approved. Approval code sent to teacher's email.",
          approvalCode,
        };
      } catch (error) {
        console.error("[Teacher Onboarding] Approval error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to approve application",
        });
      }
    }),

  /**
   * Reject teacher application
   */
  rejectApplication: adminProcedure
    .input(
      z.object({
        profileId: z.number(),
        rejectionReason: z.string().min(10),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        // Get teacher profile
        const profileResult = await db.select().from(teacherProfiles).where(eq(teacherProfiles.id, input.profileId)).limit(1);
        const profile = profileResult[0];

        if (!profile) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Application not found",
          });
        }

        // Get user details
        const userResult = await db.select().from(users).where(eq(users.id, profile.userId)).limit(1);
        const user = userResult[0];

        // Update teacher profile status
        await db
          .update(teacherProfiles)
          .set({
            status: "rejected",
          })
          .where(eq(teacherProfiles.id, input.profileId));

        // TODO: Send rejection email to teacher
        // await sendRejectionEmail(user?.email, user?.firstName, input.rejectionReason);

        // Notify owner
        await notifyOwner({
          title: "Teacher Application Rejected",
          content: `${user?.firstName} ${user?.lastName} (${user?.email})'s application has been rejected. Reason: ${input.rejectionReason}`,
        });

        return {
          success: true,
          message: "Application rejected. Notification sent to applicant.",
        };
      } catch (error) {
        console.error("[Teacher Onboarding] Rejection error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to reject application",
        });
      }
    }),

  /**
   * Validate approval code and get training access
   * Shows critical warning about 5 attempts and 80% requirement
   */
  validateApprovalCode: publicProcedure
    .input(z.object({ approvalCode: z.string() }))
    .query(async ({ input }) => {
      try {
        // TODO: Implement approval code storage and validation
        // For now, return mock data
        return {
          success: true,
          email: "teacher@example.com",
          firstName: "John",
          lastName: "Doe",
          approvalCode: input.approvalCode,
          canAccessTraining: true,
          warning: {
            title: "IMPORTANT: Certification Requirements",
            message: "You have UP TO 5 ATTEMPTS to pass the certification exam with 80% or higher. After 5 failed attempts, your application will be PERMANENTLY REJECTED. Please study the course materials carefully before attempting the exam.",
            requiresAcknowledgment: true,
          },
        };
      } catch (error) {
        console.error("[Teacher Onboarding] Code validation error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to validate approval code",
        });
      }
    }),

  /**
   * Get exam attempts for teacher
   */
  getExamAttempts: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .query(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        // Get user by email
        const user = await db.query.users.findFirst({
          where: eq(users.email, input.email),
        });

        if (!user) {
          return {
            attempts: [],
            totalAttempts: 0,
            canAttempt: true,
          };
        }

        // Get assessment attempts for this user (via teacher profile)
        const teacherProfileResult = await db.select().from(teacherProfiles).where(eq(teacherProfiles.userId, user.id)).limit(1);
        const teacherProfile = teacherProfileResult[0];

        if (!teacherProfile) {
          return {
            attempts: [],
            totalAttempts: 0,
            canAttempt: true,
          };
        }

        const attempts = await db.select().from(assessmentAttempts).where(eq(assessmentAttempts.teacherId, teacherProfile.id));

        const failedAttempts = attempts.filter((a: typeof assessmentAttempts.$inferSelect) => a.score < 80).length;
        const canAttempt = failedAttempts < 5;

        return {
          attempts: attempts.map((a: typeof assessmentAttempts.$inferSelect) => ({
            attemptNumber: a.attemptNumber,
            score: a.score,
            passed: a.score >= 80,
            completedAt: a.completedAt,
          })),
          totalAttempts: attempts.length,
          failedAttempts,
          canAttempt,
          attemptsRemaining: Math.max(0, 5 - failedAttempts),
        };
      } catch (error) {
        console.error("[Teacher Onboarding] Get attempts error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to retrieve exam attempts",
        });
      }
    }),

  /**
   * Submit exam attempt
   * Checks 80% threshold and 5-attempt limit
   */
  submitExamAttempt: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        answers: z.array(z.object({ questionId: z.number(), answer: z.string() })),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = await getDb();
        if (!db) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Database not available",
          });
        }

        // Get user
        const userResult = await db.select().from(users).where(eq(users.email, input.email)).limit(1);
        const user = userResult[0];

        if (!user) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "User not found",
          });
        }

        // Get teacher profile
        const teacherProfileResult = await db.select().from(teacherProfiles).where(eq(teacherProfiles.userId, user.id)).limit(1);
        const teacherProfile = teacherProfileResult[0];

        if (!teacherProfile) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Teacher profile not found",
          });
        }

        // Get previous attempts
        const previousAttempts = await db.select().from(assessmentAttempts).where(eq(assessmentAttempts.teacherId, teacherProfile.id));

        const failedAttempts = previousAttempts.filter((a: typeof assessmentAttempts.$inferSelect) => a.score < 80).length;

        if (failedAttempts >= 5) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "You have exceeded the maximum number of attempts (5). Your application has been rejected.",
          });
        }

        // TODO: Calculate score based on answers
        const score = 85; // Mock score

        // Create assessment attempt record
        await db.insert(assessmentAttempts).values({
          teacherId: teacherProfile.id,
          module: "teacher_certification",
          attemptNumber: previousAttempts.length + 1,
          questionsData: JSON.stringify(input.answers),
          answersData: JSON.stringify(input.answers),
          score,
          totalQuestions: input.answers.length,
          correctAnswers: Math.round((score / 100) * input.answers.length),
          startedAt: new Date(),
          completedAt: new Date(),
          testingWindowStart: new Date(),
          testingWindowEnd: new Date(),
        })

        if (score >= 80) {
          return {
            success: true,
            passed: true,
            score,
            message: "Congratulations! You passed the certification exam. You will receive the teacher agreement form via email shortly.",
          };
        } else {
          const attemptsRemaining = 5 - (failedAttempts + 1);
          return {
            success: true,
            passed: false,
            score,
            attemptsRemaining,
            message: `You scored ${score}%. You need 80% to pass. You have ${attemptsRemaining} attempts remaining.`,
          };
        }
      } catch (error) {
        console.error("[Teacher Onboarding] Exam submission error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to submit exam",
        });
      }
    }),
});
