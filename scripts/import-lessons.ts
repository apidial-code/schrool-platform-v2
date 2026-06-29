import { drizzle } from "drizzle-orm/mysql2";
import { lessons } from "../drizzle/schema";

const lessonData = [
  {
    title: "What is a Fraction?",
    videoId: "dfb44f04-0a70-422e-8791-54e07268abb1",
    description: "Learn the fundamental concepts of fractions and their visual representations.",
    category: "Fractions",
    orderIndex: 1,
  },
  {
    title: "Equivalent Fractions",
    videoId: "bd91b73a-b05b-4756-b8c8-c9aab7fd195c",
    description: "Understand equivalent fractions and simplification techniques.",
    category: "Fractions",
    orderIndex: 2,
  },
  {
    title: "Addition/Subtraction of Fractions",
    videoId: "cea28b36-ea54-4ddf-86fc-dd45747b8577",
    description: "Master adding and subtracting fractions step by step.",
    category: "Fractions",
    orderIndex: 3,
  },
  {
    title: "Multiplication of Fractions",
    videoId: "aad4a2e1-f031-4f1f-a9b0-f48eb79b832b",
    description: "Learn to multiply fractions step by step.",
    category: "Fractions",
    orderIndex: 4,
  },
  {
    title: "Division of Fractions",
    videoId: "cd94ffc1-bd59-4448-af2f-67c9cd8d851c",
    description: "Master the division of fractions using the flip and multiply method.",
    category: "Fractions",
    orderIndex: 5,
  },
  {
    title: "What is a Decimal?",
    videoId: "c75d29f1-f067-498a-b466-f3ac4a1a1a35",
    description: "Understand decimal place value and formation.",
    category: "Decimals",
    orderIndex: 6,
  },
  {
    title: "Adding Decimals",
    videoId: "b1305af3-9e74-484c-b7f3-be57f33e15b7",
    description: "Learn to add decimal numbers accurately.",
    category: "Decimals",
    orderIndex: 7,
  },
  {
    title: "Subtracting Decimals",
    videoId: "b1b0f60f-539b-4f1c-a584-4bac2cf431ba",
    description: "Master decimal subtraction techniques.",
    category: "Decimals",
    orderIndex: 8,
  },
  {
    title: "Ordering Decimals",
    videoId: "b3433d9b-5d2f-4d83-a571-5d5651a56159",
    description: "Learn to compare and order decimal numbers.",
    category: "Decimals",
    orderIndex: 9,
  },
  {
    title: "Change Easy Fractions to Decimals",
    videoId: "9da0183e-911e-40ec-ba16-946c55c46f52",
    description: "Convert simple fractions to decimal form.",
    category: "Decimals",
    orderIndex: 10,
  },
  {
    title: "Percentages are Special Fractions",
    videoId: "05f0ff76-892d-4c75-8845-ac7d10dac24d",
    description: "Understand the relationship between percentages and fractions.",
    category: "Percentages",
    orderIndex: 11,
  },
  {
    title: "Directed Numbers",
    videoId: "d6384b26-3f39-4011-a46d-5f374dd2fb94",
    description: "Work with positive and negative numbers.",
    category: "Numbers",
    orderIndex: 12,
  },
  {
    title: "Factors and Multiples",
    videoId: "e9e61563-4825-44b5-9dbc-fe2073c95e51",
    description: "Understand factors and multiples of numbers.",
    category: "Numbers",
    orderIndex: 13,
  },
  {
    title: "Prime and Composite Numbers",
    videoId: "306b7570-8e9c-4225-b421-8944379ada3b",
    description: "Learn about prime and composite numbers.",
    category: "Numbers",
    orderIndex: 14,
  },
  {
    title: "The Factor Tree",
    videoId: "8db02d8e-d9a1-46ab-b7a5-ef127a1e00bd",
    description: "Use factor trees for prime factorization.",
    category: "Numbers",
    orderIndex: 15,
  },
  {
    title: "Highest Common Factor",
    videoId: "191857b2-c0d5-4b5b-be86-429acbfef425",
    description: "Find the highest common factor of numbers.",
    category: "Numbers",
    orderIndex: 16,
  },
  {
    title: "Lowest Common Multiple",
    videoId: "c08ddcf4-65c1-4e96-a032-08633595e21d",
    description: "Calculate the lowest common multiple.",
    category: "Numbers",
    orderIndex: 17,
  },
  {
    title: "HCF and LCM of Large Numbers",
    videoId: "04ee6ac4-2503-4c41-91b4-f3f4010ae9c9",
    description: "Work with HCF and LCM of larger numbers.",
    category: "Numbers",
    orderIndex: 18,
  },
  {
    title: "Square and Cube Roots",
    videoId: "f863006b-0b1b-43da-a536-75458f6ee5ce",
    description: "Understand square and cube roots.",
    category: "Numbers",
    orderIndex: 19,
  },
  {
    title: "Multiplication by Two Digits",
    videoId: "3916da3d-78aa-46c2-8893-68b5ebb47bcf",
    description: "Master two-digit multiplication techniques.",
    category: "Numbers",
    orderIndex: 20,
  },
  {
    title: "Multiplication of Directed Numbers",
    videoId: "f098b391-0070-4885-8624-f88bb430d18a",
    description: "Multiply positive and negative numbers.",
    category: "Numbers",
    orderIndex: 21,
  },
  {
    title: "Combination of All Principles BODMAS",
    videoId: "14372a10-334e-44c5-96aa-4eb81ad3be76",
    description: "Apply order of operations in complex calculations.",
    category: "Numbers",
    orderIndex: 22,
  },
  {
    title: "The Number Line",
    videoId: "1546dfa1-03d9-477e-b4d0-9b703ac8fb0b",
    description: "Understand number positioning and relationships.",
    category: "Numbers",
    orderIndex: 23,
  },
];

async function importLessons() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL not set");
    process.exit(1);
  }

  const db = drizzle(process.env.DATABASE_URL);

  console.log("Importing 23 lessons...");

  for (const lesson of lessonData) {
    await db.insert(lessons).values(lesson);
    console.log(`✓ Imported: ${lesson.title}`);
  }

  console.log("\n✅ All 23 lessons imported successfully!");
  process.exit(0);
}

importLessons().catch((error) => {
  console.error("Error importing lessons:", error);
  process.exit(1);
});
