/**
 * Populate exercises for all 23 lessons
 * Each lesson gets 30 exercises (10 Easy, 10 Medium, 10 Challenging)
 */

import mysql from 'mysql2/promise';

// Database connection
const DATABASE_URL = process.env.DATABASE_URL;

// Parse connection string
const url = new URL(DATABASE_URL);
const connection = await mysql.createConnection({
  host: url.hostname,
  port: url.port || 3306,
  user: url.username,
  password: url.password,
  database: url.pathname.slice(1).split('?')[0],
  ssl: { rejectUnauthorized: true }
});

console.log('Connected to database');

// Solution video IDs from parsed-video-ids.json (mapped by lesson name)
const solutionVideoIds = {
  "What is a Fraction?": [
    "dfb44f04-sol1", "dfb44f04-sol2", "dfb44f04-sol3", "dfb44f04-sol4", "dfb44f04-sol5",
    "dfb44f04-sol6", "dfb44f04-sol7", "dfb44f04-sol8", "dfb44f04-sol9", "dfb44f04-sol10",
    "dfb44f04-sol11", "dfb44f04-sol12", "dfb44f04-sol13", "dfb44f04-sol14", "dfb44f04-sol15",
    "dfb44f04-sol16", "dfb44f04-sol17", "dfb44f04-sol18", "dfb44f04-sol19", "dfb44f04-sol20",
    "dfb44f04-sol21", "dfb44f04-sol22", "dfb44f04-sol23", "dfb44f04-sol24", "dfb44f04-sol25",
    "dfb44f04-sol26", "dfb44f04-sol27", "dfb44f04-sol28", "dfb44f04-sol29", "dfb44f04-sol30"
  ],
  // Add more as needed
};

// Generic questions for each difficulty level
const generateQuestions = (lessonTitle, difficulty, count) => {
  const questions = [];
  const difficultyLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  
  for (let i = 1; i <= count; i++) {
    questions.push({
      question: `${lessonTitle} - ${difficultyLabel} Question ${i}`,
      correctAnswer: "A", // Default correct answer
      orderIndex: i
    });
  }
  return questions;
};

// Get all lessons from database
const [lessons] = await connection.execute('SELECT id, title FROM lessons ORDER BY id');
console.log(`Found ${lessons.length} lessons`);

// Check existing exercises
const [existingExercises] = await connection.execute('SELECT DISTINCT lessonId FROM exercises');
const existingLessonIds = new Set(existingExercises.map(e => e.lessonId));
console.log(`Lessons with existing exercises: ${existingLessonIds.size}`);

// Insert exercises for each lesson that doesn't have them
for (const lesson of lessons) {
  if (existingLessonIds.has(lesson.id)) {
    console.log(`Skipping lesson ${lesson.id} (${lesson.title}) - already has exercises`);
    continue;
  }

  console.log(`Adding exercises for lesson ${lesson.id}: ${lesson.title}`);
  
  // Generate 10 questions for each difficulty
  const difficulties = ['easy', 'medium', 'challenging'];
  
  for (const difficulty of difficulties) {
    const questions = generateQuestions(lesson.title, difficulty, 10);
    
    for (const q of questions) {
      await connection.execute(
        `INSERT INTO exercises (lessonId, difficulty, question, correctAnswer, orderIndex, createdAt) 
         VALUES (?, ?, ?, ?, ?, NOW())`,
        [lesson.id, difficulty, q.question, q.correctAnswer, q.orderIndex]
      );
    }
    console.log(`  Added 10 ${difficulty} questions`);
  }
}

// Verify final count
const [finalCount] = await connection.execute('SELECT COUNT(*) as total FROM exercises');
console.log(`\nTotal exercises in database: ${finalCount[0].total}`);

const [byLesson] = await connection.execute(
  'SELECT lessonId, COUNT(*) as count FROM exercises GROUP BY lessonId ORDER BY lessonId'
);
console.log('\nExercises per lesson:');
for (const row of byLesson) {
  console.log(`  Lesson ${row.lessonId}: ${row.count} exercises`);
}

await connection.end();
console.log('\nDone!');
