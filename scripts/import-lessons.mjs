import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Database connection
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'schrool',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Lesson mapping with titles
const lessonTitles = {
  'Lesson1_WhatIsAFraction': 'What is a Fraction?',
  'Lesson2_EquivalentFractions': 'Equivalent Fractions',
  'Lesson3_AdditionAndSubtraction': 'Addition and Subtraction of Fractions',
  'Lesson4_MultiplicationOfFractions': 'Multiplication of Fractions',
  'Lesson5_DivisionOfFractions': 'Division of Fractions',
  'Lesson6_CombinationOfAllPrinciples': 'BODMAS',
  'Lesson7_WhatIsADecimal': 'What is a Decimal?',
  'Lesson8_AddingDecimals': 'Adding Decimals',
  'Lesson9_SubtractionOfDecimals': 'Subtraction of Decimals',
  'Lesson10_OrderingDecimals': 'Ordering Decimals',
  'Lesson11_ChangingFractionsToDecimals': 'Changing Fractions to Decimals',
  'Lesson12_PercentagesAreSpecialFractions': 'Percentages are Special Fractions',
  'Lesson13_FactorsandMultiples': 'Factors and Multiples',
  'Lesson14_TheFactorTree': 'The Factor Tree',
  'Lesson15_HighestCommonFactor': 'Highest Common Factor (HCF)',
  'Lesson16_LowestCommonMultiple': 'Lowest Common Multiple (LCM)',
  'Lesson17_HCFandLCMofLargeNumbers': 'HCF and LCM of Large Numbers',
  'Lesson18_SquareandCubeRoots': 'Square and Cube Roots',
  'Lesson19_PrimeandCompositeNumbers': 'Prime and Composite Numbers',
  'Lesson20_DirectedNumbers': 'Directed Numbers',
  'Lesson21_MultiplicationofDirectedNumbers': 'Multiplication of Directed Numbers',
  'Lesson22_TheNumberLine': 'The Number Line',
  'Lesson23_MultiplicationbyTwoDigits': 'Multiplication by Two Digits',
};

async function extractLessonData(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // Extract questions from the HTML
    const questionsMatch = content.match(/"questions":\s*\[([\s\S]*?)\]/);
    if (!questionsMatch) {
      console.log(`No questions found in ${filePath}`);
      return null;
    }

    const questionsStr = '[' + questionsMatch[1] + ']';
    const questions = JSON.parse(questionsStr);

    return questions;
  } catch (error) {
    console.error(`Error extracting data from ${filePath}:`, error.message);
    return null;
  }
}

async function importLessons() {
  const connection = await pool.getConnection();
  
  try {
    console.log('🚀 Starting lesson import...\n');

    const lessonsDir = path.join(__dirname, '../lessons');
    const lessonFiles = fs.readdirSync(lessonsDir)
      .filter(f => f.startsWith('Lesson') && f.endsWith('.html'))
      .sort((a, b) => {
        const numA = parseInt(a.match(/\d+/)[0]);
        const numB = parseInt(b.match(/\d+/)[0]);
        return numA - numB;
      });

    for (const file of lessonFiles) {
      const fileNameWithoutExt = file.replace('.html', '');
      const lessonTitle = lessonTitles[fileNameWithoutExt] || fileNameWithoutExt;
      const lessonNumber = parseInt(file.match(/\d+/)[0]);

      console.log(`📖 Processing ${file}...`);

      const questions = await extractLessonData(path.join(lessonsDir, file));
      
      if (!questions || questions.length === 0) {
        console.log(`⚠️  Skipping ${file} - no questions found`);
        continue;
      }

      // Insert lesson
      const [lessonResult] = await connection.execute(
        'INSERT INTO lessons (title, description, videoId, orderIndex, category) VALUES (?, ?, ?, ?, ?)',
        [
          lessonTitle,
          `Learn about ${lessonTitle.toLowerCase()}`,
          'intro-video', // Placeholder
          lessonNumber,
          'Mathematics'
        ]
      );

      const lessonId = lessonResult.insertId;
      console.log(`  ✅ Lesson created with ID: ${lessonId}`);

      // Insert exercises
      let exerciseCount = 0;
      for (const question of questions) {
        try {
          const options = question.options ? JSON.stringify(question.options) : '[]';
          
          await connection.execute(
            `INSERT INTO exercises 
             (lessonId, difficulty, question, correctAnswer, options, solutionVideoId, orderIndex) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
              lessonId,
              question.difficulty || 'easy',
              question.question || '',
              question.correctAnswer || '',
              options,
              question.videoId || '', // Solution video ID
              question.id || exerciseCount + 1
            ]
          );
          exerciseCount++;
        } catch (error) {
          console.error(`  ❌ Error inserting exercise: ${error.message}`);
        }
      }

      console.log(`  ✅ Added ${exerciseCount} exercises\n`);
    }

    console.log('✅ Lesson import completed successfully!');
    
  } catch (error) {
    console.error('❌ Error during import:', error);
  } finally {
    await connection.release();
    await pool.end();
  }
}

// Run import
importLessons().catch(console.error);
