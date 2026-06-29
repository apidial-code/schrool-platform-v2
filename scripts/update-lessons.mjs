import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { lessons, exercises } from "../drizzle/schema.ts";
import { eq } from "drizzle-orm";

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection);

// 23 lessons with real Bunny.net video IDs
const lessonUpdates = [
  { id: 1, title: "What is a Fraction?", videoId: "dfb44f04-0a70-422e-8791-54e07268abb1", description: "Learn the fundamental concepts of fractions and their visual representations." },
  { id: 2, title: "Equivalent Fractions", videoId: "bd91b73a-b05b-4756-b8c8-c9aab7fd195c", description: "Understand equivalent fractions and simplification techniques." },
  { id: 3, title: "Addition and Subtraction of Fractions", videoId: "cea28b36-ea54-4ddf-86fc-dd45747b8577", description: "Master adding and subtracting fractions step by step." },
  { id: 4, title: "Multiplication of Fractions", videoId: "aad4a2e1-f031-4f1f-a9b0-f48eb79b832b", description: "Learn to multiply fractions step by step." },
  { id: 5, title: "Division of Fractions", videoId: "cd94ffc1-bd59-4448-af2f-67c9cd8d851c", description: "Master the division of fractions using the flip and multiply method." },
  { id: 6, title: "What is a Decimal?", videoId: "c75d29f1-f067-498a-b466-f3ac4a1a1a35", description: "Understand decimal place value and formation." },
  { id: 7, title: "Adding Decimals", videoId: "b1305af3-9e74-484c-b7f3-be57f33e15b7", description: "Learn to add decimal numbers accurately." },
  { id: 8, title: "Subtraction of Decimals", videoId: "b1b0f60f-539b-4f1c-a584-4bac2cf431ba", description: "Master decimal subtraction techniques." },
  { id: 9, title: "Ordering Decimals", videoId: "b3433d9b-5d2f-4d83-a571-5d5651a56159", description: "Learn to compare and order decimal numbers." },
  { id: 10, title: "Change Easy Fractions to Decimals", videoId: "9da0183e-911e-40ec-ba16-946c55c46f52", description: "Convert simple fractions to decimal form." },
  { id: 11, title: "Percentages are Special Fractions", videoId: "05f0ff76-892d-4c75-8845-ac7d10dac24d", description: "Understand the relationship between percentages and fractions." },
  { id: 12, title: "Directed Numbers", videoId: "d6384b26-3f39-4011-a46d-5f374dd2fb94", description: "Work with positive and negative numbers." },
  { id: 13, title: "Factors and Multiples", videoId: "e9e61563-4825-44b5-9dbc-fe2073c95e51", description: "Understand factors and multiples of numbers." },
  { id: 14, title: "Prime and Composite Numbers", videoId: "306b7570-8e9c-4225-b421-8944379ada3b", description: "Learn about prime and composite numbers." },
  { id: 15, title: "The Factor Tree", videoId: "8db02d8e-d9a1-46ab-b7a5-ef127a1e00bd", description: "Use factor trees for prime factorization." },
  { id: 16, title: "Highest Common Factor", videoId: "191857b2-c0d5-4b5b-be86-429acbfef425", description: "Find the highest common factor of numbers." },
  { id: 17, title: "Lowest Common Multiple", videoId: "c08ddcf4-65c1-4e96-a032-08633595e21d", description: "Calculate the lowest common multiple." },
  { id: 18, title: "HCF and LCM of Large Numbers", videoId: "04ee6ac4-2503-4c41-91b4-f3f4010ae9c9", description: "Work with HCF and LCM of larger numbers." },
  { id: 19, title: "Square and Cube Roots", videoId: "f863006b-0b1b-43da-a536-75458f6ee5ce", description: "Understand square and cube roots." },
  { id: 20, title: "Multiplication by Two Digits", videoId: "3916da3d-78aa-46c2-8893-68b5ebb47bcf", description: "Master two-digit multiplication techniques." },
  { id: 21, title: "Multiplication of Directed Numbers", videoId: "f098b391-0070-4885-8624-f88bb430d18a", description: "Multiply positive and negative numbers." },
  { id: 22, title: "Combination of All Principles (BODMAS)", videoId: "14372a10-334e-44c5-96aa-4eb81ad3be76", description: "Apply order of operations in complex calculations." },
  { id: 23, title: "The Number Line", videoId: "1546dfa1-03d9-477e-b4d0-9b703ac8fb0b", description: "Understand number positioning and relationships." }
];

try {
  console.log('Updating lessons with correct video IDs...\n');
  
  for (const lesson of lessonUpdates) {
    await db.update(lessons)
      .set({
        title: lesson.title,
        videoId: lesson.videoId,
        description: lesson.description
      })
      .where(eq(lessons.id, lesson.id));
    
    console.log(`✓ Updated Lesson ${lesson.id}: ${lesson.title}`);
    console.log(`  Video ID: ${lesson.videoId}`);
    
    // Update exercises to use the lesson video as solution video
    await db.update(exercises)
      .set({ solutionVideoId: lesson.videoId })
      .where(eq(exercises.lessonId, lesson.id));
    
    console.log(`  ✓ Updated solution videos for all exercises\n`);
  }
  
  console.log('✅ All lessons updated successfully!');
  
} catch (error) {
  console.error('❌ Update failed:', error);
} finally {
  await connection.end();
}
