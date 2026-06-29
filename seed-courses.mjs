import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './drizzle/schema.js';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL not found in environment');
  process.exit(1);
}

const connection = await mysql.createConnection(DATABASE_URL);
const db = drizzle(connection, { schema, mode: 'default' });

console.log('🌱 Seeding courses...');

const courses = [
  {
    yearLevel: 'Year 5/6',
    durationWeeks: 24,
    sessionsCount: 48,
    standardPrice: '299.00',
    elitePrice: '899.00',
    description: 'Foundation mathematics for Year 5 and 6 students covering fractions, decimals, and basic algebra',
    isActive: 1,
  },
  {
    yearLevel: 'Year 7',
    durationWeeks: 32,
    sessionsCount: 64,
    standardPrice: '399.00',
    elitePrice: '1199.00',
    description: 'Year 7 mathematics including advanced fractions, percentages, and introduction to geometry',
    isActive: 1,
  },
  {
    yearLevel: 'Year 8',
    durationWeeks: 43,
    sessionsCount: 86,
    standardPrice: '499.00',
    elitePrice: '1499.00',
    description: 'Year 8 mathematics covering algebra, geometry, statistics, and probability',
    isActive: 1,
  },
  {
    yearLevel: 'Year 9',
    durationWeeks: 39,
    sessionsCount: 78,
    standardPrice: '549.00',
    elitePrice: '1649.00',
    description: 'Year 9 mathematics including advanced algebra, trigonometry, and coordinate geometry',
    isActive: 1,
  },
];

try {
  for (const course of courses) {
    await db.insert(schema.courses).values(course);
    console.log(`✅ Created course: ${course.yearLevel}`);
  }
  
  console.log('✅ All courses seeded successfully!');
} catch (error) {
  console.error('❌ Error seeding courses:', error);
  process.exit(1);
} finally {
  await connection.end();
}
