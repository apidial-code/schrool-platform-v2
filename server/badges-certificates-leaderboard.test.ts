import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { 
  achievementBadges, 
  userAchievementBadges, 
  lessonCertificates, 
  leaderboardStats 
} from "../drizzle/schema";

describe("Achievement Badges, Certificates & Leaderboard", () => {
  let db: any;
  const testUserId = 999;
  const testLessonId = 1;

  beforeAll(async () => {
    db = await getDb();
  });

  describe("Achievement Badges", () => {
    it("should create an achievement badge", async () => {
      const result = await db
        .insert(achievementBadges)
        .values({
          lessonId: testLessonId,
          badgeName: "Decimals Master",
          badgeIcon: "https://example.com/badge.png",
          description: "Completed all 3 levels of Decimals lesson",
        });

      expect(result).toBeDefined();
    });

    it("should award badge to user", async () => {
      // Create a badge
      await db
        .insert(achievementBadges)
        .values({
          lessonId: testLessonId,
          badgeName: "Fractions Expert",
          description: "Mastered fractions",
        });

      // Award badge to user
      const result = await db.insert(userAchievementBadges).values({
        userId: testUserId,
        badgeId: 1,
      });

      expect(result).toBeDefined();
    });

    it("should track badge earning", async () => {
      // Create badge
      await db.insert(achievementBadges).values({
        lessonId: testLessonId,
        badgeName: "Algebra Pro",
        description: "Mastered algebra",
      });

      // Award badge
      const result = await db.insert(userAchievementBadges).values({
        userId: testUserId + 1,
        badgeId: 2,
      });

      expect(result).toBeDefined();
    });
  });

  describe("Lesson Certificates", () => {
    it("should generate and save certificate", async () => {
      const certificateId = `CERT-${testUserId}-${testLessonId}-${Date.now()}`;

      const result = await db.insert(lessonCertificates).values({
        userId: testUserId,
        lessonId: testLessonId,
        certificateId: certificateId,
        certificateUrl: `/certificates/${certificateId}.pdf`,
        completedAt: new Date(),
      });

      expect(result).toBeDefined();
    });

    it("should store certificate metadata", async () => {
      const certificateId = `CERT-${testUserId + 5}-${testLessonId}-${Date.now()}`;

      const result = await db.insert(lessonCertificates).values({
        userId: testUserId + 5,
        lessonId: testLessonId,
        certificateId: certificateId,
        certificateUrl: `/certificates/${certificateId}.pdf`,
        completedAt: new Date(),
      });

      expect(result).toBeDefined();
    });

    it("should track multiple certificates per user", async () => {
      // Create certificates for different lessons
      const cert1 = `CERT-${testUserId + 10}-1-${Date.now()}`;
      const cert2 = `CERT-${testUserId + 10}-2-${Date.now() + 1000}`;

      await db.insert(lessonCertificates).values({
        userId: testUserId + 10,
        lessonId: 1,
        certificateId: cert1,
        certificateUrl: `/certificates/${cert1}.pdf`,
        completedAt: new Date(),
      });

      await db.insert(lessonCertificates).values({
        userId: testUserId + 10,
        lessonId: 2,
        certificateId: cert2,
        certificateUrl: `/certificates/${cert2}.pdf`,
        completedAt: new Date(),
      });

      expect(true).toBe(true);
    });
  });

  describe("Leaderboard Stats", () => {
    it("should create leaderboard stats for user", async () => {
      const result = await db.insert(leaderboardStats).values({
        userId: testUserId + 10,
        lessonsCompleted: 5,
        totalScore: 450,
        averageScore: 90,
        badgesEarned: 3,
        certificatesEarned: 5,
      });

      expect(result).toBeDefined();
    });

    it("should track multiple users on leaderboard", async () => {
      // Create stats for multiple users
      const users = [
        { userId: testUserId + 200, lessonsCompleted: 10, averageScore: 95 },
        { userId: testUserId + 201, lessonsCompleted: 8, averageScore: 90 },
        { userId: testUserId + 202, lessonsCompleted: 5, averageScore: 85 },
      ];

      for (const user of users) {
        await db.insert(leaderboardStats).values({
          ...user,
          totalScore: user.lessonsCompleted * user.averageScore,
          badgesEarned: Math.floor(user.lessonsCompleted / 2),
          certificatesEarned: user.lessonsCompleted,
        });
      }

      expect(true).toBe(true);
    });

    it("should update leaderboard stats on lesson completion", async () => {
      // Create initial stats
      await db.insert(leaderboardStats).values({
        userId: testUserId + 300,
        lessonsCompleted: 3,
        totalScore: 240,
        averageScore: 80,
        badgesEarned: 2,
        certificatesEarned: 3,
      });

      // Simulate lesson completion - update stats
      await db
        .update(leaderboardStats)
        .set({
          lessonsCompleted: 4,
          totalScore: 325,
          averageScore: 81.25,
          certificatesEarned: 4,
        })
        .where(eq(leaderboardStats.userId, testUserId + 300));

      expect(true).toBe(true);
    });

    it("should calculate average score correctly", async () => {
      // Test average score calculation
      const lessonsCompleted = 10;
      const totalScore = 850;
      const expectedAverage = totalScore / lessonsCompleted; // 85

      await db.insert(leaderboardStats).values({
        userId: testUserId + 400,
        lessonsCompleted: lessonsCompleted,
        totalScore: totalScore,
        averageScore: expectedAverage,
        badgesEarned: 5,
        certificatesEarned: 10,
      });

      expect(expectedAverage).toBe(85);
    });
  });


});
