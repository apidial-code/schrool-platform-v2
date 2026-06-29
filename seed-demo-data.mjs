import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './drizzle/schema.js';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

const connection = await mysql.createConnection(DATABASE_URL);
const db = drizzle(connection, { schema, mode: 'default' });

console.log('🌱 Seeding demo data for board presentation...\n');

// 1. Create demo teacher
console.log('Creating demo teacher: Ms. Sarah Johnson...');
const [teacherUser] = await db.insert(schema.user).values({
  openId: 'demo-teacher-001',
  name: 'Ms. Sarah Johnson',
  email: 'sarah.johnson@schrool-demo.com',
  role: 'teacher',
  createdAt: new Date(),
}).execute();

const teacherId = teacherUser.insertId;

// Create teacher profile
await db.insert(schema.teacherProfiles).values({
  userId: teacherId,
  specializations: JSON.stringify(['Year 7']),
  timezone: 'Australia/Sydney',
  availability: JSON.stringify({
    monday: ['09:00-17:00'],
    tuesday: ['09:00-17:00'],
    wednesday: ['09:00-17:00'],
    thursday: ['09:00-17:00'],
    friday: ['09:00-17:00'],
  }),
  status: 'approved',
  createdAt: new Date(),
}).execute();

console.log('✅ Demo teacher created (ID:', teacherId, ')\n');

// 2. Create demo student
console.log('Creating demo student: Alex Chen...');
const [studentUser] = await db.insert(schema.user).values({
  openId: 'demo-student-001',
  name: 'Alex Chen',
  email: 'alex.chen@schrool-demo.com',
  role: 'student',
  createdAt: new Date(),
}).execute();

const studentId = studentUser.insertId;
console.log('✅ Demo student created (ID:', studentId, ')\n');

// 3. Create demo parent
console.log('Creating demo parent: Jennifer Chen...');
const [parentUser] = await db.insert(schema.user).values({
  openId: 'demo-parent-001',
  name: 'Jennifer Chen',
  email: 'jennifer.chen@schrool-demo.com',
  role: 'parent',
  createdAt: new Date(),
}).execute();

const parentId = parentUser.insertId;

// Link parent to student
await db.insert(schema.parentStudent).values({
  parentId: parentId,
  studentId: studentId,
  createdAt: new Date(),
}).execute();

console.log('✅ Demo parent created and linked to student (ID:', parentId, ')\n');

// 4. Get Year 7 course
console.log('Finding Year 7 course...');
const [year7Course] = await db.select().from(schema.courses).where(
  schema.courses.yearLevel.eq('Year 7')
).execute();

if (!year7Course) {
  console.error('❌ Year 7 course not found in database');
  process.exit(1);
}

console.log('✅ Year 7 course found (ID:', year7Course.id, ')\n');

// 5. Create Elite enrollment
console.log('Creating Elite enrollment for Alex Chen...');
const [enrollment] = await db.insert(schema.enrollments).values({
  userId: studentId,
  courseId: year7Course.id,
  tier: 'elite',
  status: 'active',
  paymentStatus: 'paid',
  teacherId: teacherId,
  enrolledAt: new Date(),
  createdAt: new Date(),
}).execute();

const enrollmentId = enrollment.insertId;
console.log('✅ Elite enrollment created (ID:', enrollmentId, ')\n');

// 6. Create sample Zoom sessions (first 8 sessions for demo)
console.log('Creating sample Zoom sessions...');
const sessions = [];
const startDate = new Date();
startDate.setDate(startDate.getDate() + 1); // Start tomorrow

for (let i = 0; i < 8; i++) {
  const sessionDate = new Date(startDate);
  sessionDate.setDate(sessionDate.getDate() + (i * 3)); // Every 3 days
  sessionDate.setHours(14, 0, 0, 0); // 2 PM

  sessions.push({
    enrollmentId: enrollmentId,
    teacherId: teacherId,
    scheduledTime: sessionDate,
    zoomMeetingId: `demo-zoom-${enrollmentId}-${i + 1}`,
    zoomJoinUrl: `https://zoom.us/j/demo${enrollmentId}${i + 1}`,
    status: i === 0 ? 'completed' : 'scheduled',
    createdAt: new Date(),
  });
}

await db.insert(schema.zoomSessions).values(sessions).execute();
console.log(`✅ Created ${sessions.length} Zoom sessions\n`);

// 7. Add lesson progress (first 5 lessons completed)
console.log('Adding lesson progress...');
const lessons = await db.select().from(schema.lessons).limit(5).execute();

for (const lesson of lessons) {
  await db.insert(schema.userProgress).values({
    userId: studentId,
    lessonId: lesson.id,
    completed: 1,
    score: Math.floor(Math.random() * 20) + 80, // 80-100% scores
    completedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random within last week
    createdAt: new Date(),
  }).execute();
}

console.log('✅ Added progress for 5 lessons\n');

// 8. Add sample student question
console.log('Adding sample student question...');
await db.insert(schema.studentQuestions).values({
  studentId: studentId,
  lessonId: lessons[2].id,
  questionText: 'Can you explain the difference between proper and improper fractions?',
  status: 'answered',
  response: 'Great question, Alex! A proper fraction has a numerator smaller than the denominator (like 3/4), while an improper fraction has a numerator equal to or greater than the denominator (like 5/4 or 4/4).',
  teacherId: teacherId,
  createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
}).execute();

console.log('✅ Added sample Q&A\n');

console.log('🎉 Demo data seeding complete!\n');
console.log('Demo Accounts:');
console.log('- Teacher: sarah.johnson@schrool-demo.com');
console.log('- Student: alex.chen@schrool-demo.com');
console.log('- Parent: jennifer.chen@schrool-demo.com');
console.log('\n✅ All dashboards now have realistic demo data!');

await connection.end();
