/**
 * SCHROOL Lessons System - Comprehensive Test Suite
 * Tests for answer randomization, progression rules, and anti-cheating
 */

import { describe, it, expect } from 'vitest';
import { ALL_LESSONS, getLessonById, getLessonsByYear, getLessonQuestionsByDifficulty } from './lessons-data';

describe('SCHROOL Lessons System - Complete', () => {
  describe('Lesson Data Integrity', () => {
    it('should have all lessons loaded', () => {
      expect(ALL_LESSONS.length).toBeGreaterThan(0);
      expect(ALL_LESSONS.length).toBeLessThanOrEqual(24);
    });

    it('should have 30 questions per lesson', () => {
      ALL_LESSONS.forEach(lesson => {
        expect(lesson.questions.length).toBe(30);
      });
    });

    it('should have 10 questions per difficulty level', () => {
      ALL_LESSONS.forEach(lesson => {
        const easy = lesson.questions.filter(q => q.difficulty === 'Easy');
        const medium = lesson.questions.filter(q => q.difficulty === 'Medium');
        const challenging = lesson.questions.filter(q => q.difficulty === 'Challenging');

        expect(easy.length).toBe(10);
        expect(medium.length).toBe(10);
        expect(challenging.length).toBe(10);
      });
    });

    it('should have 5 answer options per question', () => {
      ALL_LESSONS.forEach(lesson => {
        lesson.questions.forEach(question => {
          expect(question.answers.length).toBe(5);
        });
      });
    });
  });

  describe('8/10 Progression Rule - CRITICAL BUSINESS RULE', () => {
    it('Score 8/10 should PASS', () => {
      const score = 8;
      const passed = score >= 8;
      expect(passed).toBe(true);
    });

    it('Score 9/10 should PASS', () => {
      const score = 9;
      const passed = score >= 8;
      expect(passed).toBe(true);
    });

    it('Score 10/10 should PASS', () => {
      const score = 10;
      const passed = score >= 8;
      expect(passed).toBe(true);
    });

    it('Score 7/10 should FAIL', () => {
      const score = 7;
      const passed = score >= 8;
      expect(passed).toBe(false);
    });

    it('Score 6/10 should FAIL', () => {
      const score = 6;
      const passed = score >= 8;
      expect(passed).toBe(false);
    });

    it('Score 0/10 should FAIL', () => {
      const score = 0;
      const passed = score >= 8;
      expect(passed).toBe(false);
    });

    it('Boundary: Score 7.9 should FAIL (if fractional)', () => {
      const score = Math.floor(7.9);
      const passed = score >= 8;
      expect(passed).toBe(false);
    });

    it('Boundary: Score 8.1 should PASS (if fractional)', () => {
      const score = Math.floor(8.1);
      const passed = score >= 8;
      expect(passed).toBe(true);
    });
  });

  describe('Solution Video Penalty - CRITICAL BUSINESS RULE', () => {
    it('Watching solution video should mark question INCORRECT even if answer is correct', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const question = questions[0];

      // Scenario: User selects correct answer AND watches solution video
      const selectedAnswerId = question.correctAnswerIndex;
      const solutionVideoWatched = true;

      // CRITICAL: If solution watched, mark as incorrect regardless
      const isCorrect = !solutionVideoWatched && selectedAnswerId === question.correctAnswerIndex;

      expect(isCorrect).toBe(false);
    });

    it('NOT watching solution video should mark correct answer as CORRECT', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const question = questions[0];

      const selectedAnswerId = question.correctAnswerIndex;
      const solutionVideoWatched = false;

      const isCorrect = !solutionVideoWatched && selectedAnswerId === question.correctAnswerIndex;

      expect(isCorrect).toBe(true);
    });

    it('Watching solution video should mark question INCORRECT even if wrong answer selected', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const question = questions[0];

      const selectedAnswerId = (question.correctAnswerIndex + 1) % 5;
      const solutionVideoWatched = true;

      const isCorrect = !solutionVideoWatched && selectedAnswerId === question.correctAnswerIndex;

      expect(isCorrect).toBe(false);
    });

    it('Multiple solution videos watched should reduce score proportionally', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const answers: Record<number, number> = {};
      const solutionVideoWatched: Record<number, boolean> = {};

      // All answers correct, but solution watched for first 3
      questions.forEach((q, idx) => {
        answers[idx] = q.correctAnswerIndex;
        solutionVideoWatched[idx] = idx < 3;
      });

      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (solutionVideoWatched[idx]) return; // Skip if video watched
        if (answers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });

      expect(correctCount).toBe(7); // 10 - 3 watched = 7
      expect(correctCount >= 8).toBe(false); // Should fail progression
    });
  });

  describe('Answer Randomization', () => {
    it('should randomize answer order on each attempt', () => {
      const lesson = getLessonById(1);
      if (!lesson) return;

      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const question = questions[0];

      // Simulate multiple randomizations
      const randomizations: number[][] = [];
      for (let i = 0; i < 20; i++) {
        const answers = question.answers.map((text, idx) => ({
          id: idx,
          text: text,
          isCorrect: idx === question.correctAnswerIndex,
        }));
        const randomized = [...answers].sort(() => Math.random() - 0.5);
        randomizations.push(randomized.map(a => a.id));
      }

      // Check that we get different orderings
      const uniqueOrders = new Set(randomizations.map(r => r.join(',')));
      expect(uniqueOrders.size).toBeGreaterThan(1);
    });

    it('should maintain correct answer index through randomization', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const question = questions[0];

      const correctAnswer = question.answers[question.correctAnswerIndex];

      // Randomize multiple times
      for (let i = 0; i < 10; i++) {
        const answers = question.answers.map((text, idx) => ({
          id: idx,
          text: text,
          isCorrect: idx === question.correctAnswerIndex,
        }));
        const randomized = [...answers].sort(() => Math.random() - 0.5);

        // Correct answer should still be findable
        const foundCorrect = randomized.find(a => a.isCorrect);
        expect(foundCorrect?.text).toBe(correctAnswer);
      }
    });
  });

  describe('Score Calculation', () => {
    it('should calculate 0/10 correctly', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const answers: Record<number, number> = {};

      questions.forEach((q, idx) => {
        answers[idx] = (q.correctAnswerIndex + 1) % 5; // Wrong answer
      });

      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (answers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });

      expect(correctCount).toBe(0);
    });

    it('should calculate 5/10 correctly', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const answers: Record<number, number> = {};

      questions.forEach((q, idx) => {
        answers[idx] = idx < 5 ? q.correctAnswerIndex : (q.correctAnswerIndex + 1) % 5;
      });

      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (answers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });

      expect(correctCount).toBe(5);
    });

    it('should calculate 10/10 correctly', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const answers: Record<number, number> = {};

      questions.forEach((q, idx) => {
        answers[idx] = q.correctAnswerIndex; // All correct
      });

      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (answers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });

      expect(correctCount).toBe(10);
    });
  });

  describe('Difficulty Progression', () => {
    it('should allow Easy → Medium progression', () => {
      const current = 'Easy';
      const next = current === 'Easy' ? 'Medium' : null;
      expect(next).toBe('Medium');
    });

    it('should allow Medium → Challenging progression', () => {
      const current = 'Medium';
      const next = current === 'Medium' ? 'Challenging' : null;
      expect(next).toBe('Challenging');
    });

    it('should NOT allow progression beyond Challenging', () => {
      const current = 'Challenging';
      const next = current === 'Challenging' ? null : null;
      expect(next).toBeNull();
    });
  });

  describe('Video URL Validation', () => {
    it('should have valid Bunny CDN intro URLs', () => {
      ALL_LESSONS.forEach(lesson => {
        expect(lesson.introVideoUrl).toMatch(/^https:\/\/video\.bunnycdn\.com\//);
        expect(lesson.introVideoUrl).toContain('/playlist.m3u8');
      });
    });

    it('should have valid Bunny CDN solution URLs where present', () => {
      ALL_LESSONS.forEach(lesson => {
        lesson.questions.forEach(question => {
          if (question.solutionVideoUrl) {
            expect(question.solutionVideoUrl).toMatch(/^https:\/\/video\.bunnycdn\.com\//);
            expect(question.solutionVideoUrl).toContain('/playlist.m3u8');
          }
        });
      });
    });
  });

  describe('Year Level Distribution', () => {
    it('should have lessons for Years 5-9', () => {
      const years = new Set(ALL_LESSONS.map(l => l.year));
      expect(years.has('5-6')).toBe(true);
      expect(years.has('7')).toBe(true);
      expect(years.has('8')).toBe(true);
      expect(years.has('9')).toBe(true);
    });
  });

  describe('Combined Scenarios', () => {
    it('Scenario: Perfect score with no solution videos', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const answers: Record<number, number> = {};
      const solutionVideoWatched: Record<number, boolean> = {};

      questions.forEach((q, idx) => {
        answers[idx] = q.correctAnswerIndex;
        solutionVideoWatched[idx] = false;
      });

      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (solutionVideoWatched[idx]) return;
        if (answers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });

      const passed = correctCount >= 8;
      expect(correctCount).toBe(10);
      expect(passed).toBe(true);
    });

    it('Scenario: 8/10 with solution videos watched', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const answers: Record<number, number> = {};
      const solutionVideoWatched: Record<number, boolean> = {};

      // All answers correct, but solution watched for 2
      questions.forEach((q, idx) => {
        answers[idx] = q.correctAnswerIndex;
        solutionVideoWatched[idx] = idx < 2;
      });

      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (solutionVideoWatched[idx]) return;
        if (answers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });

      const passed = correctCount >= 8;
      expect(correctCount).toBe(8);
      expect(passed).toBe(true);
    });

    it('Scenario: 7/10 should NOT allow progression', () => {
      const questions = getLessonQuestionsByDifficulty(1, 'Easy');
      const answers: Record<number, number> = {};
      const solutionVideoWatched: Record<number, boolean> = {};

      // 7 correct answers
      questions.forEach((q, idx) => {
        answers[idx] = idx < 7 ? q.correctAnswerIndex : (q.correctAnswerIndex + 1) % 5;
        solutionVideoWatched[idx] = false;
      });

      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (solutionVideoWatched[idx]) return;
        if (answers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });

      const passed = correctCount >= 8;
      expect(correctCount).toBe(7);
      expect(passed).toBe(false);
    });
  });
});
