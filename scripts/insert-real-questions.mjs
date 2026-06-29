#!/usr/bin/env node
/**
 * Insert real questions from extracted JSON into the database
 */

import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read the JSON file with questions
const questionsPath = path.join(__dirname, 'real-questions.json');
const questions = JSON.parse(fs.readFileSync(questionsPath, 'utf-8'));

console.log(`Loaded ${questions.length} questions from JSON`);

// Database connection
const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.error('DATABASE_URL not set');
  process.exit(1);
}

// Parse DATABASE_URL
const url = new URL(dbUrl);
const config = {
  host: url.hostname,
  port: parseInt(url.port) || 4000,
  user: url.username,
  password: url.password,
  database: url.pathname.slice(1),
  ssl: { rejectUnauthorized: true }
};

async function main() {
  const connection = await mysql.createConnection(config);
  console.log('Connected to database');

  let inserted = 0;
  let errors = 0;

  for (const q of questions) {
    try {
      const sql = `INSERT INTO exercises (lessonId, difficulty, question, correctAnswer, options, orderIndex, solutionVideoId, imageUrl, createdAt) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`;
      
      await connection.execute(sql, [
        q.lesson_id,
        q.difficulty,
        q.question,
        q.correct_answer,
        q.options,
        q.order_index,
        q.solution_video_url || null,
        q.image_url || null
      ]);
      inserted++;
    } catch (err) {
      console.error(`Error inserting question: ${err.message}`);
      errors++;
    }
  }

  console.log(`\nInserted ${inserted} questions`);
  console.log(`Errors: ${errors}`);

  // Verify counts
  const [rows] = await connection.execute(`
    SELECT lessonId, COUNT(*) as count 
    FROM exercises 
    GROUP BY lessonId 
    ORDER BY lessonId
  `);
  
  console.log('\nQuestions per lesson:');
  for (const row of rows) {
    console.log(`  Lesson ${row.lessonId}: ${row.count} questions`);
  }

  await connection.end();
  console.log('\nDone!');
}

main().catch(console.error);
