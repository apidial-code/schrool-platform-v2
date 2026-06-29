# SCHROOL PLATFORM - COMPLETE DEVELOPMENT PLAN
**Created:** 2026-01-14  
**Status:** 🚀 ACTIVE DEVELOPMENT

---

## 🎯 PROJECT OVERVIEW

**Platform Name:** SCHROOL Learning Platform  
**Domain:** schrool.com  
**Launch Target:** Phase 1 (Year 5/6 Course)  
**Technology Stack:** React 19 + Tailwind 4 + Express 4 + tRPC 11 + MySQL + Bunny.net + Zoom API

---

## 📚 COURSE STRUCTURE

### **Phase 1: Year 5/6 Mathematics**
- **23 lessons**
- **23 quizzes** (30 questions each: 10 easy + 10 medium + 10 challenging)
- **690 total questions**
- **23 video lessons** (Bunny.net)
- **690 solution videos** (one per question)

### **Phase 2: Additional Courses** (Post-Launch)
- Year 7 Mathematics: 32 lessons
- Year 8 Mathematics: 43 lessons
- Year 9 Mathematics: 39 lessons
- **Total:** 137 lessons, 4,110 questions

### **Duplicate Lessons:**
- 120 unique videos (some lessons appear in multiple year levels)
- Same video reused across years with different quiz difficulty

---

## 🎓 UNIQUE QUIZ SYSTEM REQUIREMENTS

### **Quiz Structure:**
- **30 questions per lesson** (10 easy + 10 medium + 10 challenging)
- **Single quiz format** (not 3 separate quizzes)
- **80% passing grade** (24/30 correct)
- **Unlimited retries** until passing

### **Solution Viewing System:**
- ✅ Students can view solution videos **at any time** (before or after attempting)
- ✅ Each question has a "View Solution" link to Bunny.net video
- ✅ **Penalty Rule:** Viewing solution = Question becomes NULL AND VOID
- ✅ Even if student answers correctly AFTER viewing solution, it doesn't count
- ✅ **Scoring Formula:** (Correct Answers) - (Solutions Viewed) = Final Score

### **Example Scenario:**
```
30-question quiz
Student views 5 solutions (Questions #3, #7, #12, #18, #25)
Student answers all 30 questions
Student gets 28/30 correct (including the 5 they viewed solutions for)

Calculation:
- Base score: 28 correct
- Minus 5 null/void questions (viewed solutions): -5
- Final score: 28 - 5 = 23/30 (76.67%)
- Result: FAIL (needs 24/30 = 80%)
```

### **Technical Requirements:**
- Track which solutions each student viewed (per question, per attempt)
- Store in database: `student_id`, `quiz_attempt_id`, `question_id`, `solution_viewed` (boolean), `answer_given`, `is_correct`
- Calculate adjusted score on quiz submission
- Display breakdown: "Correct: 28, Solutions Viewed: 5, Final Score: 23/30 (76.67%)"

---

## 👥 USER ROLES & DASHBOARDS

### **1. Student Dashboard**
- View enrolled courses
- Access lessons (video + quiz)
- View progress (lessons completed, quiz scores)
- View solution viewing history
- Create 5 questions (before 2nd Zoom meeting)
- Access Zoom links (Elite tier only)
- View parent account (if linked)

### **2. Parent Dashboard**
- View child's progress
- View quiz scores and solution viewing patterns
- Receive notifications (lesson completed, quiz passed/failed)
- View upcoming Zoom sessions (Elite tier)
- Cannot access course content directly

### **3. Teacher Dashboard**
- View all assigned students
- View student progress and quiz performance
- View solution viewing patterns (identify struggling students)
- Schedule Zoom sessions (Elite tier students)
- Review student-created 5 questions
- Provide feedback and grades
- Mark students as "certified" after mastery demonstration

### **4. Admin Dashboard**
- Manage all courses, lessons, quizzes
- Manage users (students, parents, teachers)
- Manage enrollments (Standard vs Elite)
- View platform analytics
- Manage payments and subscriptions
- Configure Zoom API settings
- Manage Bunny.net video library

---

## 💰 DUAL-TIER ENROLLMENT SYSTEM

### **Standard Tier**
- **Price:** TBD (e.g., $49/month or $499/year)
- **Features:**
  - Access to all video lessons
  - Access to all quizzes with solution viewing
  - Progress tracking
  - Parent dashboard access
  - Email support

### **Elite Tier**
- **Price:** TBD (e.g., $199/month or $1,999/year)
- **Features:**
  - Everything in Standard tier
  - **PLUS:** Weekly live Zoom sessions with certified teachers
  - Priority support
  - 1-on-1 teacher feedback on 5-question assignments
  - Personalized learning recommendations

### **Payment Processing:**
- Stripe integration (credit card, Apple Pay, Google Pay)
- Subscription management (monthly/yearly)
- Automatic renewal
- Cancellation handling
- Refund processing

---

## 🎥 ZOOM INTEGRATION (Elite Tier Only)

### **Requirements:**
- Zoom API integration
- Teacher can schedule sessions from dashboard
- Automatic Zoom link generation
- Email notifications to Elite students
- Calendar integration
- Session recording (optional)
- Attendance tracking

### **Workflow:**
1. Teacher schedules Zoom session (date, time, duration)
2. System generates Zoom meeting link
3. Email sent to all Elite students in that course
4. Students click link to join at scheduled time
5. System tracks attendance
6. Recording saved (if enabled) for students who missed

---

## 📝 5-QUESTION CREATION SYSTEM

### **Requirements:**
- Students must create 5 questions before 2nd Zoom meeting
- Questions demonstrate mastery of lesson content
- Teacher reviews and provides feedback
- Weak students: Teacher may create questions for them

### **Technical Implementation:**
- Form: Question text, 4 multiple choice options, correct answer, explanation
- Submit to teacher for review
- Teacher can approve, reject, or request revisions
- Track submission status per student per lesson

---

## 🗄️ DATABASE SCHEMA (High-Level)

### **Core Tables:**
```sql
users (id, email, password, role, created_at)
students (id, user_id, parent_id, enrollment_tier, enrolled_at)
parents (id, user_id, created_at)
teachers (id, user_id, certified, specialization)
courses (id, title, description, year_level, lesson_count)
lessons (id, course_id, title, video_url, order)
quizzes (id, lesson_id, passing_score)
questions (id, quiz_id, text, difficulty, solution_video_url, correct_answer)
quiz_attempts (id, student_id, quiz_id, score, adjusted_score, passed, attempt_number, created_at)
question_responses (id, attempt_id, question_id, answer_given, is_correct, solution_viewed, viewed_at)
student_questions (id, student_id, lesson_id, question_text, options, correct_answer, teacher_feedback, status)
zoom_sessions (id, teacher_id, course_id, scheduled_at, zoom_link, recording_url)
enrollments (id, student_id, course_id, tier, payment_status, started_at, expires_at)
payments (id, student_id, amount, tier, status, stripe_payment_id, created_at)
```

---

## 🎨 UI/UX DESIGN PRINCIPLES

### **Student-Facing:**
- Clean, distraction-free learning interface
- Large video player with controls
- Clear quiz interface with progress indicator
- Prominent "View Solution" buttons with warning tooltip
- Real-time score calculation display
- Encouraging messages on pass/fail

### **Teacher Dashboard:**
- Data-rich tables with filtering and sorting
- Student progress visualizations (charts, graphs)
- Quick actions (schedule Zoom, send message, grade questions)
- Color-coded status indicators (at-risk students in red)

### **Parent Dashboard:**
- Simple, easy-to-understand progress summaries
- Weekly email digests
- Notification preferences

---

## 🚀 DEVELOPMENT PHASES

### **Phase 1: Foundation (Days 1-3)**
- ✅ Project initialized (schrool-platform)
- Database schema design
- Authentication system (Manus OAuth)
- User role management

### **Phase 2: Course Content (Days 4-6)**
- Lesson listing and detail pages
- Bunny.net video embedding
- Course navigation
- Progress tracking

### **Phase 3: Quiz System (Days 7-10)**
- Quiz interface (30 questions)
- Solution viewing with tracking
- Custom scoring algorithm
- Attempt history
- Pass/fail logic

### **Phase 4: Dashboards (Days 11-14)**
- Student dashboard
- Parent dashboard
- Teacher dashboard
- Admin dashboard

### **Phase 5: Enrollment & Payments (Days 15-17)**
- Stripe integration
- Subscription management
- Tier-based access control
- Payment history

### **Phase 6: Zoom Integration (Days 18-19)**
- Zoom API setup
- Session scheduling
- Email notifications
- Attendance tracking

### **Phase 7: Testing & Launch (Days 20-21)**
- Comprehensive testing
- Bug fixes
- Performance optimization
- Deploy to schrool.com

---

## 📋 NEXT IMMEDIATE STEPS

1. ✅ Review existing schrool-platform project
2. ✅ Create todo.md with all features
3. ✅ Design database schema
4. ✅ Implement course and lesson models
5. ✅ Build video lesson pages
6. ✅ Build quiz system with solution tracking
7. ✅ Build dashboards
8. ✅ Integrate payments
9. ✅ Integrate Zoom
10. ✅ Test and deploy

---

**Let's build this, General! 🫡**
