/**
 * SCHROOL Lessons Router
 * Complete lesson management with video integration, progression tracking, and anti-cheating
 */

import { publicProcedure, protectedProcedure, router } from '../_core/trpc';
import { z } from 'zod';
import { ALL_LESSONS, getLessonById, getLessonsByYear, getLessonQuestionsByDifficulty } from '../lessons-data';
import { db } from '../db';

export const lessonsRouter = router({
  /**
   * Get all lessons
   */
  getAll: publicProcedure.query(async () => {
    return ALL_LESSONS.map(lesson => ({
      id: lesson.lessonId,
      name: lesson.name,
      title: lesson.title,
      description: lesson.description,
      year: lesson.year,
      introVideoUrl: lesson.introVideoUrl,
      questionCount: lesson.questions.length,
    }));
  }),

  /**
   * Get lesson by ID with full details
   */
  getById: publicProcedure
    .input(z.object({ lessonId: z.number() }))
    .query(async ({ input }) => {
      const lesson = getLessonById(input.lessonId);
      if (!lesson) {
        throw new Error('Lesson not found');
      }
      return lesson;
    }),

  /**
   * Get lesson questions by difficulty
   */
  getQuestionsByDifficulty: publicProcedure
    .input(z.object({
      lessonId: z.number(),
      difficulty: z.enum(['Easy', 'Medium', 'Challenging']),
    }))
    .query(async ({ input }) => {
      const questions = getLessonQuestionsByDifficulty(input.lessonId, input.difficulty);
      
      // Randomize answer order for each question
      return questions.map(q => {
        const answers = q.answers.map((text, idx) => ({
          id: idx,
          text: text,
          isCorrect: idx === q.correctAnswerIndex,
        }));
        
        const randomized = [...answers].sort(() => Math.random() - 0.5);
        
        return {
          id: q.id,
          text: q.text,
          answers: randomized,
          solutionVideoUrl: q.solutionVideoUrl,
          difficulty: q.difficulty,
        };
      });
    }),

  /**
   * Submit lesson attempt
   * CRITICAL: If solution video was watched, mark as incorrect regardless of answer
   */
  submitAttempt: protectedProcedure
    .input(z.object({
      lessonId: z.number(),
      difficulty: z.enum(['Easy', 'Medium', 'Challenging']),
      answers: z.record(z.number().int(), z.number().int()), // questionId -> selectedAnswerId
      solutionVideoWatched: z.record(z.number().int(), z.boolean()), // questionId -> watched
    }))
    .mutation(async ({ ctx, input }) => {
      const lesson = getLessonById(input.lessonId);
      if (!lesson) {
        throw new Error('Lesson not found');
      }

      const questions = getLessonQuestionsByDifficulty(input.lessonId, input.difficulty);
      let correctCount = 0;
      let totalQuestions = questions.length;

      // Calculate score
      questions.forEach((question, idx) => {
        // CRITICAL BUSINESS RULE: If solution video was watched, mark as incorrect
        if (input.solutionVideoWatched[idx]) {
          return; // Don't count as correct
        }

        // Check if answer is correct
        if (input.answers[idx] !== undefined) {
          if (input.answers[idx] === question.correctAnswerIndex) {
            correctCount++;
          }
        }
      });

      const score = correctCount;
      const passed = score >= 8; // 8/10 progression rule

      // Store attempt in database
      const attempt = await db.createLessonAttempt({
        userId: ctx.user.id,
        lessonId: input.lessonId,
        difficulty: input.difficulty,
        score: score,
        totalQuestions: totalQuestions,
        passed: passed,
        solutionVideoWatched: JSON.stringify(input.solutionVideoWatched),
      });

      // Check progression
      let canProgress = false;
      if (passed) {
        // Check if user can progress to next difficulty
        const nextDifficulty = input.difficulty === 'Easy' 
          ? 'Medium' 
          : input.difficulty === 'Medium' 
          ? 'Challenging' 
          : null;

        canProgress = nextDifficulty !== null;
      }

      return {
        score,
        totalQuestions,
        passed,
        canProgress,
        attemptId: attempt.id,
        message: passed 
          ? `Congratulations! You passed with ${score}/10!`
          : `You scored ${score}/10. You need 8/10 to pass.`,
      };
    }),

  /**
   * Get student progress for a lesson
   */
  getProgress: protectedProcedure
    .input(z.object({ lessonId: z.number() }))
    .query(async ({ ctx, input }) => {
      const attempts = await db.getLessonAttempts(ctx.user.id, input.lessonId);
      
      const progress = {
        easy: { attempts: 0, best: 0, passed: false },
        medium: { attempts: 0, best: 0, passed: false },
        challenging: { attempts: 0, best: 0, passed: false },
      };

      attempts.forEach(attempt => {
        const key = attempt.difficulty.toLowerCase() as keyof typeof progress;
        progress[key].attempts++;
        progress[key].best = Math.max(progress[key].best, attempt.score);
        if (attempt.passed) {
          progress[key].passed = true;
        }
      });

      return progress;
    }),

  /**
   * Get all student attempts
   */
  getAttempts: protectedProcedure
    .input(z.object({ lessonId: z.number() }))
    .query(async ({ ctx, input }) => {
      return await db.getLessonAttempts(ctx.user.id, input.lessonId);
    }),

  /**
   * Get lessons by year level
   */
  getByYear: publicProcedure
    .input(z.object({ year: z.string() }))
    .query(async ({ input }) => {
      return getLessonsByYear(input.year).map(lesson => ({
        id: lesson.lessonId,
        name: lesson.name,
        title: lesson.title,
        description: lesson.description,
        year: lesson.year,
        introVideoUrl: lesson.introVideoUrl,
        questionCount: lesson.questions.length,
      }));
    }),

  /**
   * Get lesson statistics
   */
  getStats: publicProcedure.query(async () => {
    const totalLessons = ALL_LESSONS.length;
    const totalQuestions = ALL_LESSONS.reduce((sum, l) => sum + l.questions.length, 0);
    const totalVideos = ALL_LESSONS.reduce((sum, l) => sum + l.questions.length + 1, 0);

    return {
      totalLessons,
      totalQuestions,
      totalVideos,
      yearLevels: ['5-6', '7', '8', '9'],
    };
  }),
});
