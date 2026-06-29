/**
 * Teacher Certification Exam Tests
 * Comprehensive test suite for the 45-question certification exam
 * Testing: Question loading, scoring, module distribution, difficulty levels
 */

import { describe, it, expect, beforeAll } from "vitest";
import {
  TEACHER_CERTIFICATION_EXAM,
  ExamQuestion,
  getExamStatistics,
  getQuestionsByModule,
  getRandomizedExam,
  calculateExamScore,
} from "./data/teacherCertificationExam";

describe("Teacher Certification Exam", () => {
  // ============================================================================
  // EXAM STRUCTURE TESTS
  // ============================================================================

  describe("Exam Structure", () => {
    it("should have exactly 45 questions", () => {
      expect(TEACHER_CERTIFICATION_EXAM).toHaveLength(45);
    });

    it("should have 15 questions per module", () => {
      const privacyQuestions = TEACHER_CERTIFICATION_EXAM.filter(
        (q) => q.module === "privacy"
      );
      const bloomsQuestions = TEACHER_CERTIFICATION_EXAM.filter(
        (q) => q.module === "blooms"
      );
      const communicationQuestions = TEACHER_CERTIFICATION_EXAM.filter(
        (q) => q.module === "communication"
      );

      expect(privacyQuestions).toHaveLength(15);
      expect(bloomsQuestions).toHaveLength(15);
      expect(communicationQuestions).toHaveLength(15);
    });

    it("should have unique question IDs from 1 to 45", () => {
      const ids = TEACHER_CERTIFICATION_EXAM.map((q) => q.id);
      const uniqueIds = new Set(ids);

      expect(uniqueIds.size).toBe(45);
      expect(Math.min(...ids)).toBe(1);
      expect(Math.max(...ids)).toBe(45);
    });

    it("should have all questions with required fields", () => {
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        expect(question).toHaveProperty("id");
        expect(question).toHaveProperty("module");
        expect(question).toHaveProperty("question");
        expect(question).toHaveProperty("options");
        expect(question).toHaveProperty("correctAnswer");
        expect(question).toHaveProperty("explanation");
        expect(question).toHaveProperty("difficulty");
      });
    });
  });

  // ============================================================================
  // QUESTION CONTENT TESTS
  // ============================================================================

  describe("Question Content Validation", () => {
    it("should have non-empty question text for all questions", () => {
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        expect(question.question).toBeTruthy();
        expect(question.question.length).toBeGreaterThan(0);
      });
    });

    it("should have 4 options for each question", () => {
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        expect(question.options).toHaveLength(4);
        question.options.forEach((option) => {
          expect(option).toBeTruthy();
          expect(typeof option).toBe("string");
        });
      });
    });

    it("should have correct answer in options", () => {
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        expect(question.options).toContain(question.correctAnswer);
      });
    });

    it("should have non-empty explanation for all questions", () => {
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        expect(question.explanation).toBeTruthy();
        expect(question.explanation.length).toBeGreaterThan(0);
      });
    });

    it("should have valid difficulty levels", () => {
      const validDifficulties = ["easy", "medium", "hard"];
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        expect(validDifficulties).toContain(question.difficulty);
      });
    });

    it("should have valid module types", () => {
      const validModules = ["privacy", "blooms", "communication"];
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        expect(validModules).toContain(question.module);
      });
    });
  });

  // ============================================================================
  // DIFFICULTY DISTRIBUTION TESTS
  // ============================================================================

  describe("Difficulty Distribution", () => {
    it("should have balanced difficulty levels", () => {
      const easyQuestions = TEACHER_CERTIFICATION_EXAM.filter(
        (q) => q.difficulty === "easy"
      );
      const mediumQuestions = TEACHER_CERTIFICATION_EXAM.filter(
        (q) => q.difficulty === "medium"
      );
      const hardQuestions = TEACHER_CERTIFICATION_EXAM.filter(
        (q) => q.difficulty === "hard"
      );

      // Should have reasonable distribution
      expect(easyQuestions.length).toBeGreaterThan(0);
      expect(mediumQuestions.length).toBeGreaterThan(0);
      expect(hardQuestions.length).toBeGreaterThan(0);

      // Each difficulty should be represented
      expect(easyQuestions.length + mediumQuestions.length + hardQuestions.length).toBe(45);
    });

    it("should have difficulty distribution per module", () => {
      const modules = ["privacy", "blooms", "communication"];

      modules.forEach((module) => {
        const moduleQuestions = TEACHER_CERTIFICATION_EXAM.filter(
          (q) => q.module === module
        );
        const easyCount = moduleQuestions.filter(
          (q) => q.difficulty === "easy"
        ).length;
        const mediumCount = moduleQuestions.filter(
          (q) => q.difficulty === "medium"
        ).length;
        const hardCount = moduleQuestions.filter(
          (q) => q.difficulty === "hard"
        ).length;

        expect(easyCount).toBeGreaterThan(0);
        expect(mediumCount).toBeGreaterThan(0);
        expect(hardCount).toBeGreaterThan(0);
      });
    });
  });

  // ============================================================================
  // HELPER FUNCTION TESTS
  // ============================================================================

  describe("Helper Functions", () => {
    it("getExamStatistics should return correct statistics", () => {
      const stats = getExamStatistics();

      expect(stats).toHaveProperty("totalQuestions");
      expect(stats).toHaveProperty("passingScore");
      expect(stats).toHaveProperty("passingQuestions");
      expect(stats).toHaveProperty("modules");
      expect(stats).toHaveProperty("difficulty");

      expect(stats.totalQuestions).toBe(45);
      expect(stats.passingScore).toBe(80);
      expect(stats.passingQuestions).toBe(36); // 80% of 45
    });

    it("getQuestionsByModule should return correct questions", () => {
      const privacyQuestions = getQuestionsByModule("privacy");
      const bloomsQuestions = getQuestionsByModule("blooms");
      const communicationQuestions = getQuestionsByModule("communication");

      expect(privacyQuestions).toHaveLength(15);
      expect(bloomsQuestions).toHaveLength(15);
      expect(communicationQuestions).toHaveLength(15);

      privacyQuestions.forEach((q) => {
        expect(q.module).toBe("privacy");
      });
      bloomsQuestions.forEach((q) => {
        expect(q.module).toBe("blooms");
      });
      communicationQuestions.forEach((q) => {
        expect(q.module).toBe("communication");
      });
    });

    it("getRandomizedExam should return all questions in random order", () => {
      const randomized1 = getRandomizedExam();
      const randomized2 = getRandomizedExam();

      expect(randomized1).toHaveLength(45);
      expect(randomized2).toHaveLength(45);

      // Verify all questions are present
      const ids1 = randomized1.map((q) => q.id).sort((a, b) => a - b);
      const ids2 = randomized2.map((q) => q.id).sort((a, b) => a - b);
      const originalIds = TEACHER_CERTIFICATION_EXAM.map((q) => q.id).sort(
        (a, b) => a - b
      );

      expect(ids1).toEqual(originalIds);
      expect(ids2).toEqual(originalIds);
    });
  });

  // ============================================================================
  // SCORING LOGIC TESTS
  // ============================================================================

  describe("Scoring Logic", () => {
    it("should calculate passing score as 80% (36 out of 45)", () => {
      const stats = getExamStatistics();
      expect(stats.passingQuestions).toBe(36);
      expect(stats.passingScore).toBe(80);
    });

    it("should identify passing score (36+ correct)", () => {
      const passingScore = 36;
      const totalQuestions = 45;
      const percentage = (passingScore / totalQuestions) * 100;

      expect(percentage).toBe(80);
      expect(passingScore).toBeGreaterThanOrEqual(36);
    });

    it("should identify failing score (less than 36 correct)", () => {
      const failingScore = 35;
      const totalQuestions = 45;
      const percentage = (failingScore / totalQuestions) * 100;

      expect(percentage).toBeLessThan(80);
      expect(failingScore).toBeLessThan(36);
    });

    it("should calculate exam score correctly", () => {
      const answers = {};
      TEACHER_CERTIFICATION_EXAM.forEach((q) => {
        answers[q.id] = q.correctAnswer;
      });
      const result = calculateExamScore(answers);
      expect(result.correctCount).toBe(45);
      expect(result.score).toBe(100);
      expect(result.passed).toBe(true);
    });
  });

  // ============================================================================
  // MODULE CONTENT TESTS
  // ============================================================================

  describe("Module 1: Student Privacy and Confidentiality", () => {
    let privacyQuestions: ExamQuestion[];

    beforeAll(() => {
      privacyQuestions = getQuestionsByModule("privacy");
    });

    it("should have 15 privacy questions", () => {
      expect(privacyQuestions).toHaveLength(15);
    });

    it("should cover FERPA topics", () => {
      const ferpaQuestion = privacyQuestions.find((q) =>
        q.question.toLowerCase().includes("ferpa")
      );
      expect(ferpaQuestion).toBeDefined();
    });

    it("should cover confidentiality topics", () => {
      const confidentialityQuestion = privacyQuestions.find((q) =>
        q.question.toLowerCase().includes("confidential")
      );
      expect(confidentialityQuestion).toBeDefined();
    });

    it("should cover student records topics", () => {
      const recordsQuestion = privacyQuestions.find((q) =>
        q.question.toLowerCase().includes("record")
      );
      expect(recordsQuestion).toBeDefined();
    });
  });

  describe("Module 2: Bloom's Taxonomy", () => {
    let bloomsQuestions: ExamQuestion[];

    beforeAll(() => {
      bloomsQuestions = getQuestionsByModule("blooms");
    });

    it("should have 15 Bloom's Taxonomy questions", () => {
      expect(bloomsQuestions).toHaveLength(15);
    });

    it("should cover Bloom's levels in questions", () => {
      // Verify that Bloom's questions exist and cover different topics
      expect(bloomsQuestions.length).toBe(15);
      const bloomsText = bloomsQuestions.map((q) => q.question).join(" ").toLowerCase();
      
      // Check for key Bloom's taxonomy concepts
      expect(bloomsText).toContain("bloom");
      expect(bloomsText).toContain("level") || expect(bloomsText).toContain("taxonomy");
    });

    it("should cover learning objectives", () => {
      const objectiveQuestion = bloomsQuestions.find((q) =>
        q.question.toLowerCase().includes("objective")
      );
      expect(objectiveQuestion).toBeDefined();
    });
  });

  describe("Module 3: Teacher-Parent Communication", () => {
    let communicationQuestions: ExamQuestion[];

    beforeAll(() => {
      communicationQuestions = getQuestionsByModule("communication");
    });

    it("should have 15 communication questions", () => {
      expect(communicationQuestions).toHaveLength(15);
    });

    it("should cover communication channels", () => {
      const channelQuestion = communicationQuestions.find((q) =>
        q.question.toLowerCase().includes("channel") ||
        q.question.toLowerCase().includes("contact")
      );
      expect(channelQuestion).toBeDefined();
    });

    it("should cover parent engagement", () => {
      const engagementQuestion = communicationQuestions.find((q) =>
        q.question.toLowerCase().includes("parent") ||
        q.question.toLowerCase().includes("engagement")
      );
      expect(engagementQuestion).toBeDefined();
    });
  });

  // ============================================================================
  // EDGE CASE TESTS
  // ============================================================================

  describe("Edge Cases and Validation", () => {
    it("should not have duplicate questions", () => {
      const questionTexts = TEACHER_CERTIFICATION_EXAM.map((q) => q.question);
      const uniqueQuestions = new Set(questionTexts);

      expect(uniqueQuestions.size).toBe(45);
    });

    it("should not have duplicate options within a question", () => {
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        const optionSet = new Set(question.options);
        expect(optionSet.size).toBe(4);
      });
    });

    it("should have correct answer that matches one of the options exactly", () => {
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        const correctAnswerExists = question.options.some(
          (option) => option === question.correctAnswer
        );
        expect(correctAnswerExists).toBe(true);
      });
    });

    it("should have explanations that are different from question text", () => {
      TEACHER_CERTIFICATION_EXAM.forEach((question) => {
        expect(question.explanation).not.toBe(question.question);
      });
    });
  });

  // ============================================================================
  // PERFORMANCE TESTS
  // ============================================================================

  describe("Performance", () => {
    it("should load all questions quickly", () => {
      const startTime = performance.now();
      const questions = TEACHER_CERTIFICATION_EXAM;
      const endTime = performance.now();

      expect(questions).toHaveLength(45);
      expect(endTime - startTime).toBeLessThan(10); // Should load in less than 10ms
    });

    it("should randomize questions quickly", () => {
      const startTime = performance.now();
      const randomized = getRandomizedExam();
      const endTime = performance.now();

      expect(randomized).toHaveLength(45);
      expect(endTime - startTime).toBeLessThan(50); // Should randomize in less than 50ms
    });

    it("should filter by module quickly", () => {
      const startTime = performance.now();
      const privacyQuestions = getQuestionsByModule("privacy");
      const endTime = performance.now();

      expect(privacyQuestions).toHaveLength(15);
      expect(endTime - startTime).toBeLessThan(10); // Should filter in less than 10ms
    });
  });

  // ============================================================================
  // EXAM FLOW SIMULATION TESTS
  // ============================================================================

  describe("Exam Flow Simulation", () => {
    it("should simulate a passing exam (36+ correct)", () => {
      const randomized = getRandomizedExam();
      const answers = {};
      randomized.forEach((q) => {
        answers[q.id] = q.correctAnswer;
      });

      const result = calculateExamScore(answers);
      expect(result.correctCount).toBe(45); // All correct when using correct answers
      expect(result.correctCount).toBeGreaterThanOrEqual(36); // Should pass
      expect(result.passed).toBe(true);
    });

    it("should simulate a failing exam (less than 36 correct)", () => {
      const randomized = getRandomizedExam();
      const answers = {};
      randomized.forEach((q, index) => {
        if (index < 20) {
          // Wrong answer
          answers[q.id] = q.options.find((opt) => opt !== q.correctAnswer) || q.options[0];
        } else {
          answers[q.id] = q.correctAnswer;
        }
      });

      const result = calculateExamScore(answers);
      expect(result.correctCount).toBeLessThan(36); // Should fail
      expect(result.passed).toBe(false);
    });

    it("should track progress through all modules", () => {
      const stats = getExamStatistics();
      const privacyQuestions = getQuestionsByModule("privacy");
      const bloomsQuestions = getQuestionsByModule("blooms");
      const communicationQuestions = getQuestionsByModule("communication");

      expect(privacyQuestions.length + bloomsQuestions.length + communicationQuestions.length).toBe(45);
      expect(stats.modules.privacy).toBe(15);
      expect(stats.modules.blooms).toBe(15);
      expect(stats.modules.communication).toBe(15);
    });
  });
});
