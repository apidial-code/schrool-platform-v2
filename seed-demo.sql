-- Demo Data Seeding for SCHROOL Board Presentation
-- Creates: 1 Teacher, 1 Student, 1 Parent, 1 Elite Enrollment, 8 Zoom Sessions, 5 Lesson Progress Records

-- 1. Create demo teacher
INSERT INTO user (openId, name, email, role, createdAt) 
VALUES ('demo-teacher-sarah', 'Ms. Sarah Johnson', 'sarah.johnson@schrool-demo.com', 'teacher', NOW());

SET @teacherId = LAST_INSERT_ID();

INSERT INTO teacherProfiles (userId, specializations, timezone, availability, status, createdAt)
VALUES (
  @teacherId,
  '["Year 7"]',
  'Australia/Sydney',
  '{"monday":["09:00-17:00"],"tuesday":["09:00-17:00"],"wednesday":["09:00-17:00"],"thursday":["09:00-17:00"],"friday":["09:00-17:00"]}',
  'approved',
  NOW()
);

-- 2. Create demo student
INSERT INTO user (openId, name, email, role, createdAt)
VALUES ('demo-student-alex', 'Alex Chen', 'alex.chen@schrool-demo.com', 'student', NOW());

SET @studentId = LAST_INSERT_ID();

-- 3. Create demo parent
INSERT INTO user (openId, name, email, role, createdAt)
VALUES ('demo-parent-jennifer', 'Jennifer Chen', 'jennifer.chen@schrool-demo.com', 'parent', NOW());

SET @parentId = LAST_INSERT_ID();

-- Link parent to student
INSERT INTO parentStudent (parentId, studentId, createdAt)
VALUES (@parentId, @studentId, NOW());

-- 4. Get Year 7 course ID
SET @courseId = (SELECT id FROM courses WHERE yearLevel = 'Year 7' LIMIT 1);

-- 5. Create Elite enrollment
INSERT INTO enrollments (userId, courseId, tier, status, paymentStatus, teacherId, enrolledAt, createdAt)
VALUES (@studentId, @courseId, 'elite', 'active', 'paid', @teacherId, NOW(), NOW());

SET @enrollmentId = LAST_INSERT_ID();

-- 6. Create 8 sample Zoom sessions
INSERT INTO zoomSessions (enrollmentId, teacherId, scheduledTime, zoomMeetingId, zoomJoinUrl, status, createdAt) VALUES
(@enrollmentId, @teacherId, DATE_ADD(NOW(), INTERVAL 1 DAY), CONCAT('demo-zoom-', @enrollmentId, '-1'), CONCAT('https://zoom.us/j/demo', @enrollmentId, '1'), 'completed', NOW()),
(@enrollmentId, @teacherId, DATE_ADD(NOW(), INTERVAL 4 DAY), CONCAT('demo-zoom-', @enrollmentId, '-2'), CONCAT('https://zoom.us/j/demo', @enrollmentId, '2'), 'scheduled', NOW()),
(@enrollmentId, @teacherId, DATE_ADD(NOW(), INTERVAL 7 DAY), CONCAT('demo-zoom-', @enrollmentId, '-3'), CONCAT('https://zoom.us/j/demo', @enrollmentId, '3'), 'scheduled', NOW()),
(@enrollmentId, @teacherId, DATE_ADD(NOW(), INTERVAL 10 DAY), CONCAT('demo-zoom-', @enrollmentId, '-4'), CONCAT('https://zoom.us/j/demo', @enrollmentId, '4'), 'scheduled', NOW()),
(@enrollmentId, @teacherId, DATE_ADD(NOW(), INTERVAL 13 DAY), CONCAT('demo-zoom-', @enrollmentId, '-5'), CONCAT('https://zoom.us/j/demo', @enrollmentId, '5'), 'scheduled', NOW()),
(@enrollmentId, @teacherId, DATE_ADD(NOW(), INTERVAL 16 DAY), CONCAT('demo-zoom-', @enrollmentId, '-6'), CONCAT('https://zoom.us/j/demo', @enrollmentId, '6'), 'scheduled', NOW()),
(@enrollmentId, @teacherId, DATE_ADD(NOW(), INTERVAL 19 DAY), CONCAT('demo-zoom-', @enrollmentId, '-7'), CONCAT('https://zoom.us/j/demo', @enrollmentId, '7'), 'scheduled', NOW()),
(@enrollmentId, @teacherId, DATE_ADD(NOW(), INTERVAL 22 DAY), CONCAT('demo-zoom-', @enrollmentId, '-8'), CONCAT('https://zoom.us/j/demo', @enrollmentId, '8'), 'scheduled', NOW());

-- 7. Add lesson progress for first 5 lessons
INSERT INTO userProgress (userId, lessonId, completed, score, completedAt, createdAt)
SELECT 
  @studentId,
  id,
  1,
  FLOOR(80 + RAND() * 20),
  DATE_SUB(NOW(), INTERVAL FLOOR(RAND() * 7) DAY),
  NOW()
FROM lessons
LIMIT 5;

-- 8. Add sample student question
INSERT INTO studentQuestions (studentId, lessonId, questionText, status, response, teacherId, createdAt)
VALUES (
  @studentId,
  (SELECT id FROM lessons LIMIT 1 OFFSET 2),
  'Can you explain the difference between proper and improper fractions?',
  'answered',
  'Great question, Alex! A proper fraction has a numerator smaller than the denominator (like 3/4), while an improper fraction has a numerator equal to or greater than the denominator (like 5/4 or 4/4).',
  @teacherId,
  DATE_SUB(NOW(), INTERVAL 2 DAY)
);

SELECT 
  '✅ Demo data seeding complete!' AS message,
  CONCAT('Teacher ID: ', @teacherId) AS teacher,
  CONCAT('Student ID: ', @studentId) AS student,
  CONCAT('Parent ID: ', @parentId) AS parent,
  CONCAT('Enrollment ID: ', @enrollmentId) AS enrollment;
