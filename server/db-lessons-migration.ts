import { db } from './db';
import { lessons, exercises } from '../drizzle/schema';
import lessonsData from '../LESSON_VIDEOS_COMPLETE.json';

export async function migrateLessons() {
  try {
    console.log('🎓 Starting lessons migration...');

    // Insert all lessons
    for (const lesson of lessonsData.lessons) {
      const lessonRecord = await db.insert(lessons).values({
        name: lesson.name,
        description: `Learn ${lesson.name.toLowerCase()}`,
        videoId: lesson.intro_video_id,
        order: lesson.id,
      }).returning();

      console.log(`✓ Created lesson: ${lesson.name}`);

      // Insert exercises (30 per lesson)
      const exercisesToInsert = [];
      
      // Easy level (10 questions)
      for (let i = 0; i < 10; i++) {
        exercisesToInsert.push({
          lessonId: lessonRecord[0].id,
          difficulty: 'easy' as const,
          questionNumber: i + 1,
          question: `${lesson.name} - Easy Question ${i + 1}`,
          options: JSON.stringify(['Option A', 'Option B', 'Option C (Correct)', 'Option D', 'Option E']),
          correctAnswer: 2,
          solutionVideoId: lesson.solution_video_ids[i] || null,
        });
      }

      // Medium level (10 questions)
      for (let i = 10; i < 20; i++) {
        exercisesToInsert.push({
          lessonId: lessonRecord[0].id,
          difficulty: 'medium' as const,
          questionNumber: i - 9,
          question: `${lesson.name} - Medium Question ${i - 9}`,
          options: JSON.stringify(['Option A', 'Option B', 'Option C (Correct)', 'Option D', 'Option E']),
          correctAnswer: 2,
          solutionVideoId: lesson.solution_video_ids[i] || null,
        });
      }

      // Challenging level (10 questions)
      for (let i = 20; i < 30; i++) {
        exercisesToInsert.push({
          lessonId: lessonRecord[0].id,
          difficulty: 'challenging' as const,
          questionNumber: i - 19,
          question: `${lesson.name} - Challenging Question ${i - 19}`,
          options: JSON.stringify(['Option A', 'Option B', 'Option C (Correct)', 'Option D', 'Option E']),
          correctAnswer: 2,
          solutionVideoId: lesson.solution_video_ids[i] || null,
        });
      }

      // Insert all exercises for this lesson
      await db.insert(exercises).values(exercisesToInsert);
      console.log(`  ✓ Added 30 exercises (Easy/Medium/Challenging)`);
    }

    console.log(`\n✅ Migration complete! ${lessonsData.lessons.length} lessons with 540 exercises created.`);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  }
}
