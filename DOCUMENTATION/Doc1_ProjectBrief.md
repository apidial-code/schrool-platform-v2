# SCHROOL Learning Platform - Complete Project Brief

**Date Created:** March 28, 2026
**Project Status:** Active Development
**Current Phase:** 23-Lesson Integration & Deployment

---

## EXECUTIVE SUMMARY

SCHROOL is a comprehensive online learning platform for UK primary school mathematics (Year 5-9). The platform provides interactive lessons with embedded video solutions, progress tracking, and role-based access for students, parents, and teachers.

---

## PROJECT VISION

Create a world-class mathematics learning platform that:
- ✅ Provides structured, video-based lessons for Years 5-9
- ✅ Tracks student progress with accountability for parents/teachers
- ✅ Offers flexible enrollment (Standard & Elite tiers)
- ✅ Integrates Zoom sessions for Elite members
- ✅ Maintains highest educational standards

---

## PLATFORM STRUCTURE

### User Roles
1. **Students** - Access lessons, complete exercises, track progress
2. **Parents** - Monitor child's progress, view activity logs, communicate with teachers
3. **Teachers** - Manage students, schedule Zoom sessions, provide resources
4. **Admins** - System management, analytics, user management

### Courses Available
- **Year 5/6** - 23 lessons (PRIMARY FOCUS)
- **Year 7** - To be developed
- **Year 8** - To be developed
- **Year 9** - To be developed

### Enrollment Tiers
1. **Standard** - Self-paced lessons only ($997 or payment plan)
2. **Elite** - Lessons + 2x weekly Zoom sessions with teacher ($5,987-$7,987 depending on year)

---

## YEAR 5/6 CURRICULUM (23 Lessons)

### Lesson List with Video IDs

**Lesson 1: What is a Fraction**
- Intro: aad4a2e1-f031-4f1f-a9b0-f48eb79b832b
- 30 solution videos (IDs embedded in HTML)

**Lesson 2: Equivalent Fractions**
- Intro: 8a0d6e7f-3c2a-4d8e-b1f9-c5e2a8d1b4f7
- 30 solution videos

**Lesson 3: Addition and Subtraction of Fractions**
- Intro: 5f2e1a9c-7b4d-4c8f-a3e1-d9b2c5f8e1a4
- 30 solution videos

**Lesson 4: Multiplication of Fractions**
- Intro: 9c3f2e1d-5a7b-4c9e-b2f1-e8a3d6c9f2b5
- 30 solution videos

**Lesson 5: Division of Fractions**
- Intro: 2b8e4f1a-6c3d-4e9f-a1b5-c7d2e9f3a6b8
- 30 solution videos

**Lesson 6: BODMAS**
- Intro: 7d1c5f2e-4a8b-3d9e-c2f1-a5b8e1d4c7f9
- 30 solution videos

**Lesson 7: What is a Decimal**
- Intro: 4a9e2c1f-6b3d-5e8f-a4c2-d7e1f9b2c5a8
- 30 solution videos

**Lesson 8: Adding Decimals**
- Intro: b3433d9b-5d2f-4d83-a571-5d5651a56159
- 30 solution videos

**Lesson 9: Subtraction of Decimals**
- Intro: 6e2f1a4c-7b5d-3e9c-a1f2-b8c3d6e9f1a4
- 30 solution videos

**Lesson 10: Ordering Decimals**
- Intro: b3433d9b-5d2f-4d83-a571-5d5651a56159
- 30 solution videos

**Lesson 11: Changing Fractions to Decimals**
- Intro: 9da0183e-911e-40ec-ba16-946c55c46f52
- 30 solution videos

**Lesson 12: Percentages are Special Fractions**
- Intro: 05f0ff76-892d-4c75-8845-ac7d10dac24d
- 30 solution videos

**Lesson 13: Factors and Multiples**
- Intro: e9e61563-4825-44b5-9dbc-fe2073c95e51
- 30 solution videos

**Lesson 14: The Factor Tree**
- Intro: 8db02d8e-d9a1-46ab-b7a5-ef127a1e00bd
- 30 solution videos

**Lesson 15: Highest Common Factor (HCF)**
- Intro: 191857b2-c0d5-4b5b-be86-429acbfef425
- 30 solution videos

**Lesson 16: Lowest Common Multiple (LCM)**
- Intro: c08ddcf4-65c1-4e96-a032-08633595e21d
- 30 solution videos

**Lesson 17: HCF and LCM of Large Numbers**
- Intro: 04ee6ac4-2503-4c41-91b4-f3f4010ae9c9
- 30 solution videos

**Lesson 18: Square and Cube Roots**
- Intro: f863006b-0b1b-43da-a536-75458f6ee5ce
- 29 solution videos (Sol30 missing - to be added later)

**Lesson 19: Prime and Composite Numbers**
- Intro: 306b7570-8e9c-4225-b421-8944379ada3b
- 30 solution videos

**Lesson 20: Directed Numbers**
- Intro: d6384b26-3f39-4011-a46d-5f374dd2fb94
- 30 solution videos

**Lesson 21: Multiplication of Directed Numbers**
- Intro: f098b391-0070-4885-8624-f88bb430d18a
- 30 solution videos

**Lesson 22: The Number Line**
- Intro: 1546dfa1-03d9-477e-b4d0-9b703ac8fb0b
- 30 solution videos

**Lesson 23: Multiplication by Two Digits**
- Intro: 3916da3d-78aa-46c2-8893-68b5ebb47bcf
- 30 solution videos

---

## LESSON STRUCTURE

Each lesson contains:
- **1 Intro Video** - Overview and explanation
- **30 Exercises** organized by difficulty:
  - Easy (Q1-10) - Foundation concepts
  - Medium (Q11-20) - Intermediate challenges (unlock at 8/10 Easy)
  - Challenging (Q21-30) - Advanced problems (unlock at 8/10 Medium)
- **30 Solution Videos** - One per exercise
- **8/10 Passing Rule** - Must score 8/10 to unlock next difficulty level
- **Progress Tracking** - Tracks completion, time spent, attempts
- **Certificate** - Generated upon lesson completion

---

## TECHNICAL ARCHITECTURE

### Technology Stack
- **Frontend:** React 19 + Tailwind CSS 4 + TypeScript
- **Backend:** Express 4 + tRPC 11
- **Database:** MySQL/TiDB with Drizzle ORM
- **Video Streaming:** Bunny.net (mediadelivery.net)
- **Authentication:** JWT + Manus OAuth
- **Payments:** Stripe (test mode currently)
- **Email:** Brevo (transactional emails)

### Key Components
- **LessonPlayer.tsx** - Main lesson interface
- **DashboardLayout.tsx** - Student/Parent/Teacher dashboards
- **VideoPlayer.tsx** - Bunny.net video integration
- **ProgressTracker.tsx** - Exercise progress and scoring
- **CertificateGenerator.tsx** - Certificate creation

### Database Tables
- `users` - User accounts (students, parents, teachers, admins)
- `lessons` - Lesson metadata and video IDs
- `exercises` - Individual exercises with questions and solutions
- `user_progress` - Student progress tracking
- `enrollments` - Course enrollments with tier selection
- `zoom_sessions` - Scheduled Zoom sessions for Elite tier
- `promo_codes` - Promotional codes for discounts
- `activity_logs` - Complete audit trail of student activities

---

## CURRENT STATUS

### Completed ✅
- All 23 lesson HTML files created with complete data
- Database schema designed and implemented
- Authentication system (JWT + OAuth)
- Student dashboard with lesson display
- Parent dashboard with progress monitoring
- Teacher dashboard with student management
- Admin dashboard with analytics
- Stripe payment integration (test mode)
- Promo code system (backend complete)
- Bunny.net video player integration
- Email system (Brevo)
- Zoom integration for Elite tier

### In Progress ⏳
- Full 23-lesson database import
- Course template UI refinement
- Video streaming verification
- Comprehensive testing

### Pending 📋
- Year 7 curriculum development
- Year 8 curriculum development
- Year 9 curriculum development
- Advanced analytics dashboard
- Mobile app development

---

## STAKEHOLDERS

### Primary
- **Chairman** - Project sponsor, decision maker
- **Board Members** - Oversight and governance
- **Project Owner** - Overall vision and direction

### Secondary
- **Students** - End users
- **Parents** - Progress monitoring
- **Teachers** - Content delivery and support

---

## SUCCESS METRICS

1. ✅ All 23 Year 5/6 lessons fully functional
2. ✅ Video streaming working flawlessly
3. ✅ Progress tracking accurate and real-time
4. ✅ User experience smooth across all devices
5. ✅ Chairman able to test and validate system
6. ✅ Ready for board presentation and public launch

---

## NEXT STEPS

1. Complete 23-lesson integration to database
2. Deploy to production server
3. Comprehensive testing and QA
4. Chairman testing and feedback
5. Board presentation
6. Public launch with marketing campaign

---

**Document Version:** 1.0
**Last Updated:** March 28, 2026
**Status:** Active Project
