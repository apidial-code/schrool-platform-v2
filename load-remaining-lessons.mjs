#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import mysql from 'mysql2/promise';

const lessonsDir = '/home/ubuntu/schrool-platform/scripts/lesson-sql';
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'schrool',
};

async function loadLessons() {
  const connection = await mysql.createConnection(dbConfig);
  console.log('✅ Connected to database!');
  
  let successCount = 0;
  let errorCount = 0;
  
  // Load lessons 4-23
  for (let i = 4; i <= 23; i++) {
    const lessonFile = path.join(lessonsDir, `lesson_${String(i).padStart(2, '0')}.sql`);
    
    if (!fs.existsSync(lessonFile)) {
      console.log(`⚠️  Lesson ${i}: File not found`);
      continue;
    }
    
    try {
      const sqlContent = fs.readFileSync(lessonFile, 'utf-8');
      await connection.query(sqlContent);
      console.log(`✅ Lesson ${String(i).padStart(2, '0')}: Loaded successfully`);
      successCount++;
    } catch (error) {
      console.log(`❌ Lesson ${String(i).padStart(2, '0')}: Error - ${error.message}`);
      errorCount++;
    }
  }
  
  await connection.end();
  console.log(`\n✅ Successfully loaded ${successCount}/20 lessons!`);
  if (errorCount > 0) console.log(`⚠️  Failed: ${errorCount} lessons`);
}

loadLessons().catch(console.error);
