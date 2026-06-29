#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const lessonsDir = '/home/ubuntu/schrool-platform/scripts/lesson-sql';
const dbName = process.env.DB_NAME || 'schrool';
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbHost = process.env.DB_HOST || 'localhost';

async function loadLessons() {
  console.log('🚀 Loading all 23 lessons...\n');
  
  let successCount = 0;
  
  for (let i = 1; i <= 23; i++) {
    const lessonFile = path.join(lessonsDir, `lesson_${String(i).padStart(2, '0')}.sql`);
    
    if (!fs.existsSync(lessonFile)) {
      console.log(`❌ Lesson ${i}: File not found`);
      continue;
    }
    
    try {
      const sqlContent = fs.readFileSync(lessonFile, 'utf-8');
      
      // Execute the SQL
      const cmd = `mysql -h ${dbHost} -u ${dbUser} ${dbPassword ? `-p${dbPassword}` : ''} ${dbName} -e "${sqlContent.replace(/"/g, '\\"')}"`;
      execSync(cmd, { stdio: 'pipe' });
      
      console.log(`✅ Lesson ${String(i).padStart(2, '0')}: Loaded successfully`);
      successCount++;
    } catch (error) {
      console.log(`❌ Lesson ${String(i).padStart(2, '0')}: Error - ${error.message}`);
    }
  }
  
  console.log(`\n✅ Successfully loaded ${successCount}/23 lessons!`);
}

loadLessons().catch(console.error);
