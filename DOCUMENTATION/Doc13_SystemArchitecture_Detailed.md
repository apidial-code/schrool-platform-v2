# SCHROOL Platform - System Architecture & Technical Details

**Date Created:** March 28, 2026
**Status:** Production-Ready Architecture
**Scope:** Complete system design and integrations

---

## EXECUTIVE SUMMARY

SCHROOL is built on a modern, scalable architecture using React 19, Express 4, tRPC 11, and MySQL/TiDB. The system integrates with multiple third-party services for payments, email, SMS, video streaming, and video conferencing.

---

## ARCHITECTURE OVERVIEW

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                             │
│  React 19 + TypeScript + Tailwind CSS 4 + Shadcn/UI        │
│  (Student, Parent, Teacher, Admin Dashboards)               │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      API LAYER                               │
│  tRPC 11 + Express 4 + Node.js                              │
│  (Type-safe RPC procedures, authentication, validation)     │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   BUSINESS LOGIC LAYER                       │
│  Service classes, utilities, helpers                        │
│  (Authentication, payments, email, Zoom, etc.)             │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE LAYER                             │
│  MySQL/TiDB + Drizzle ORM                                   │
│  (15+ tables, optimized queries, indexes)                   │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│              EXTERNAL INTEGRATIONS                           │
│  Stripe | Brevo | Twilio | Zoom | Bunny.net | S3           │
└─────────────────────────────────────────────────────────────┘
```

---

## TECHNOLOGY STACK

### Frontend
- **Framework:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Components:** Shadcn/ui
- **Routing:** Wouter
- **API Client:** tRPC
- **State Management:** React Hooks + tRPC caching
- **Charts:** Chart.js
- **Markdown:** Markdown rendering library

### Backend
- **Runtime:** Node.js
- **Framework:** Express 4
- **API:** tRPC 11
- **Language:** TypeScript
- **ORM:** Drizzle ORM
- **Database:** MySQL/TiDB
- **Authentication:** JWT + Manus OAuth
- **Password Hashing:** bcrypt
- **Email:** Brevo API
- **SMS:** Twilio API
- **Payments:** Stripe API
- **Video Conferencing:** Zoom API
- **File Storage:** S3

### Infrastructure
- **Hosting:** Manus Platform
- **Database:** MySQL/TiDB (managed)
- **CDN:** Bunny.net (video streaming)
- **File Storage:** S3 (document storage)
- **Email Service:** Brevo (transactional emails)
- **SMS Service:** Twilio (SMS notifications)
- **Payment Processing:** Stripe (payment processing)
- **Video Conferencing:** Zoom (live sessions)

---

## DATABASE SCHEMA

### Core Tables

#### 1. users
- **Purpose:** User accounts (students, parents, teachers, admins)
- **Key Fields:** id, email, passwordHash, role, status, createdAt, updatedAt
- **Relationships:** One-to-many with enrollments, progress, messages

#### 2. lessons
- **Purpose:** Lesson metadata and video IDs
- **Key Fields:** id, title, description, intro_video_id, order, status
- **Relationships:** One-to-many with exercises

#### 3. exercises
- **Purpose:** Individual exercises with questions
- **Key Fields:** id, lesson_id, question, options (JSON), correct_answer, difficulty, solution_video_id, order
- **Relationships:** Many-to-one with lessons, one-to-many with progress

#### 4. user_progress
- **Purpose:** Track student progress
- **Key Fields:** id, user_id, exercise_id, score, attempts, time_spent, completed_at
- **Relationships:** Many-to-one with users and exercises

#### 5. enrollments
- **Purpose:** Course enrollments
- **Key Fields:** id, user_id, year_level, tier, status, start_date, end_date, amount_paid
- **Relationships:** Many-to-one with users

#### 6. payments
- **Purpose:** Payment records
- **Key Fields:** id, user_id, amount, status, stripe_payment_id, invoice_url, created_at
- **Relationships:** Many-to-one with users

#### 7. promo_codes
- **Purpose:** Discount codes
- **Key Fields:** id, code, discount_percentage, max_uses, uses_remaining, expiry_date, status
- **Relationships:** One-to-many with enrollments

#### 8. zoom_sessions
- **Purpose:** Scheduled Zoom meetings
- **Key Fields:** id, user_id, teacher_id, zoom_meeting_id, scheduled_at, duration, status, recording_url
- **Relationships:** Many-to-one with users and teachers

#### 9. email_queue
- **Purpose:** Email scheduling and delivery
- **Key Fields:** id, recipient_email, subject, body_html, scheduled_for, sent_at, status, attempts
- **Relationships:** One-to-many with email_logs

#### 10. email_logs
- **Purpose:** Email delivery tracking
- **Key Fields:** id, email_queue_id, status, sent_at, error_message
- **Relationships:** Many-to-one with email_queue

#### 11. sms_logs
- **Purpose:** SMS delivery tracking
- **Key Fields:** id, recipient_phone, message, sent_at, status, twilio_id
- **Relationships:** None (independent)

#### 12. activity_logs
- **Purpose:** Audit trail of all activities
- **Key Fields:** id, user_id, action, details, ip_address, user_agent, created_at
- **Relationships:** Many-to-one with users

#### 13. messages
- **Purpose:** In-app messaging
- **Key Fields:** id, sender_id, recipient_id, subject, body, read_at, created_at
- **Relationships:** Many-to-one with users

#### 14. announcements
- **Purpose:** Class announcements
- **Key Fields:** id, teacher_id, class_id, title, content, created_at, updated_at
- **Relationships:** Many-to-one with teachers

#### 15. reports
- **Purpose:** Generated reports
- **Key Fields:** id, user_id, type, file_url, generated_at, expires_at
- **Relationships:** Many-to-one with users

---

## API ARCHITECTURE

### tRPC Procedures

#### Authentication Procedures
- `auth.register` - User registration
- `auth.login` - User login
- `auth.logout` - User logout
- `auth.me` - Get current user
- `auth.verifyEmail` - Email verification
- `auth.forgotPassword` - Password reset request
- `auth.resetPassword` - Password reset

#### Lesson Procedures
- `lessons.getAll` - Get all lessons
- `lessons.getById` - Get specific lesson
- `lessons.create` - Create lesson (admin only)
- `lessons.update` - Update lesson (admin only)
- `lessons.delete` - Delete lesson (admin only)

#### Exercise Procedures
- `exercises.getByLessonId` - Get exercises for lesson
- `exercises.getById` - Get specific exercise
- `exercises.create` - Create exercise (admin only)
- `exercises.update` - Update exercise (admin only)
- `exercises.delete` - Delete exercise (admin only)

#### Progress Procedures
- `progress.recordScore` - Record exercise score
- `progress.getStudentProgress` - Get student progress
- `progress.getChildProgress` - Get child progress (parent)
- `progress.getClassProgress` - Get class progress (teacher)
- `progress.getRecentActivity` - Get recent activities

#### Enrollment Procedures
- `enrollments.create` - Create enrollment
- `enrollments.getStudentEnrollment` - Get student enrollment
- `enrollments.getChildEnrollment` - Get child enrollment (parent)
- `enrollments.upgrade` - Upgrade tier
- `enrollments.downgrade` - Downgrade tier
- `enrollments.cancel` - Cancel enrollment
- `enrollments.extend` - Extend duration

#### Payment Procedures
- `payments.createPaymentIntent` - Create Stripe payment intent
- `payments.confirmPayment` - Confirm payment
- `payments.getPaymentHistory` - Get payment history
- `payments.issueRefund` - Issue refund (admin only)

#### Promo Code Procedures
- `promoCodes.validate` - Validate promo code
- `promoCodes.create` - Create promo code (admin only)
- `promoCodes.update` - Update promo code (admin only)
- `promoCodes.delete` - Delete promo code (admin only)
- `promoCodes.getAll` - Get all promo codes (admin only)

#### Zoom Procedures
- `zoom.scheduleSession` - Schedule Zoom session
- `zoom.rescheduleSession` - Reschedule session
- `zoom.cancelSession` - Cancel session
- `zoom.getTeacherSessions` - Get teacher's sessions
- `zoom.getStudentSessions` - Get student's sessions
- `zoom.getSessionRecording` - Get session recording

#### Message Procedures
- `messages.send` - Send message
- `messages.getMessages` - Get messages
- `messages.markAsRead` - Mark message as read
- `messages.delete` - Delete message

#### Admin Procedures
- `admin.getSystemStats` - Get system statistics
- `admin.getUsers` - Get all users
- `admin.updateUser` - Update user
- `admin.deleteUser` - Delete user
- `admin.getEnrollments` - Get all enrollments
- `admin.getPayments` - Get all payments
- `admin.generateReport` - Generate report

---

## AUTHENTICATION FLOW

### Registration Flow
1. User enters email and password
2. Validate email format and password strength
3. Hash password with bcrypt
4. Create user record in database
5. Generate email verification token
6. Send verification email via Brevo
7. User clicks verification link
8. Mark email as verified
9. Auto-login user
10. Redirect to dashboard

### Login Flow
1. User enters email and password
2. Find user by email
3. Compare password with hash
4. If valid, generate JWT token
5. Store token in secure cookie
6. Redirect to dashboard
7. On subsequent requests, verify token
8. Extract user from token
9. Continue with authenticated request

### OAuth Flow
1. User clicks "Login with Manus"
2. Redirect to Manus OAuth endpoint
3. User authorizes SCHROOL
4. Manus redirects back with code
5. Exchange code for access token
6. Fetch user info from Manus
7. Create or update user record
8. Generate JWT token
9. Store token in secure cookie
10. Redirect to dashboard

---

## PAYMENT FLOW

### Enrollment Payment Flow
1. Student selects tier and clicks "Enroll"
2. Redirect to payment page
3. Display Stripe payment form
4. Student enters card details
5. Create Stripe payment intent
6. Submit payment
7. Stripe processes payment
8. Stripe sends webhook to SCHROOL
9. Verify webhook signature
10. Create enrollment record
11. Send confirmation email
12. Redirect to dashboard
13. Display success message

### Refund Flow
1. Admin initiates refund
2. Calculate refund amount
3. Call Stripe refund API
4. Stripe processes refund
5. Update payment status
6. Send refund email to student
7. Log refund in activity log

---

## EMAIL SYSTEM

### Email Architecture
- **Provider:** Brevo (transactional email service)
- **Queue System:** Email queue table with cron processor
- **Templates:** 7 HTML email templates
- **Automation:** 7-email onboarding sequence

### Email Templates
1. **Welcome Email** - Sent on registration
2. **Email Verification** - Sent on registration
3. **Password Reset** - Sent on password reset request
4. **Enrollment Confirmation** - Sent on successful enrollment
5. **Progress Report** - Sent monthly to parents
6. **Achievement Notification** - Sent when badge earned
7. **Session Reminder** - Sent before Zoom session

### Email Automation
- **Cron Job:** Runs every 5 minutes
- **Queue Processing:** Sends pending emails
- **Retry Logic:** Up to 5 retry attempts
- **Error Handling:** Logs errors for debugging
- **Tracking:** Records sent/failed status

---

## ZOOM INTEGRATION

### Zoom OAuth Setup
1. Teacher connects Zoom account via OAuth
2. SCHROOL receives Zoom access token
3. Store token in database (encrypted)
4. Use token for API calls
5. Refresh token automatically

### Session Creation Flow
1. Teacher schedules Zoom session
2. Call Zoom API to create meeting
3. Store meeting ID in database
4. Generate join link
5. Send invite email to student
6. Student clicks link to join
7. Session starts in Zoom
8. Optional: Record session
9. After session: Store recording link
10. Student can watch recording later

### Rolling Window Implementation
1. On Elite enrollment creation
2. Generate 8 initial Zoom sessions
3. Spread across 8 weeks
4. When session completed
5. Automatically generate next session
6. Always maintain 8 sessions ahead
7. Continue until all 24 sessions used

---

## VIDEO STREAMING

### Bunny.net Integration
- **Provider:** Bunny.net CDN
- **Videos:** 713 total (23 intro + 690 solutions)
- **Format:** MP4 with adaptive bitrate
- **Streaming:** iframe embed with UUID
- **Quality:** Auto-adaptive based on connection

### Video Embedding
```html
<iframe 
  src="https://iframe.mediadelivery.net/embed/{videoId}"
  allowFullScreen
  allow="autoplay"
  style="width: 100%; height: 100%; border: none;"
></iframe>
```

### Video Performance
- **Load Time:** < 3 seconds
- **Buffering:** Minimal with adaptive streaming
- **Quality:** 1080p or better
- **Mobile:** Optimized for mobile devices
- **Global:** Fast delivery via CDN

---

## FILE STORAGE

### S3 Integration
- **Provider:** Amazon S3 (via Manus platform)
- **Purpose:** Store PDFs, documents, certificates
- **Access:** Presigned URLs for downloads
- **Lifecycle:** Auto-delete after 30 days (configurable)

### File Types Stored
- Payment receipts (PDF)
- Progress reports (PDF)
- Certificates (PDF)
- User uploads (documents)
- Resources (teaching materials)

---

## SECURITY MEASURES

### Data Protection
- **HTTPS:** All data encrypted in transit
- **Database:** Encrypted at rest
- **Passwords:** Bcrypt hashing with salt
- **Tokens:** JWT with secure signing
- **Cookies:** HttpOnly, Secure flags set

### Access Control
- **Authentication:** Required for all protected routes
- **Authorization:** Role-based access control
- **Session:** Automatic expiration after inactivity
- **Rate Limiting:** Prevent brute force attacks
- **CORS:** Configured for allowed origins

### Audit Trail
- **Activity Logging:** All actions logged
- **Change Tracking:** Track all data modifications
- **Access Logs:** Record who accessed what and when
- **Security Monitoring:** Detect suspicious activity

---

## PERFORMANCE OPTIMIZATION

### Frontend Optimization
- **Code Splitting:** Load code on demand
- **Lazy Loading:** Load components as needed
- **Memoization:** Prevent unnecessary re-renders
- **Image Optimization:** Compress and optimize images
- **Caching:** Cache frequently accessed data

### Backend Optimization
- **Database Indexes:** Index frequently queried fields
- **Query Optimization:** Efficient database queries
- **Caching:** Cache query results
- **Connection Pooling:** Reuse database connections
- **Batch Operations:** Batch multiple operations

### Infrastructure Optimization
- **CDN:** Bunny.net for video delivery
- **S3:** Fast file storage and delivery
- **Database:** Optimized MySQL/TiDB setup
- **API:** Fast tRPC endpoint responses
- **Monitoring:** Monitor performance metrics

---

## SCALABILITY

### Horizontal Scaling
- **Stateless API:** Can run multiple instances
- **Load Balancing:** Distribute requests across instances
- **Database Replication:** Read replicas for scaling reads
- **CDN:** Global content delivery

### Vertical Scaling
- **Database:** Upgrade to larger instance
- **API Server:** Increase server resources
- **Memory:** Add more RAM for caching
- **Storage:** Expand database storage

### Future Scaling
- **Microservices:** Split into microservices if needed
- **Message Queue:** Add message queue for async tasks
- **Cache Layer:** Add Redis for caching
- **Search:** Add Elasticsearch for full-text search

---

## MONITORING & LOGGING

### Application Monitoring
- **Error Tracking:** Log all errors
- **Performance Metrics:** Track response times
- **User Activity:** Log user actions
- **System Health:** Monitor system status
- **Alerts:** Alert on critical issues

### Logging Strategy
- **Application Logs:** Errors, warnings, info
- **Access Logs:** API requests, responses
- **Audit Logs:** User actions, changes
- **Performance Logs:** Response times, queries
- **Security Logs:** Authentication, authorization

---

## DEPLOYMENT

### Development Environment
- **Local Development:** Node.js, MySQL locally
- **Dev Server:** Running on port 3000
- **Database:** Local MySQL instance
- **Testing:** Comprehensive test suite

### Staging Environment
- **Staging Server:** Manus platform
- **Database:** Staging MySQL/TiDB instance
- **Testing:** Full testing before production
- **Monitoring:** Monitor staging performance

### Production Environment
- **Production Server:** Manus platform
- **Database:** Production MySQL/TiDB instance
- **Backup:** Daily backups configured
- **Monitoring:** 24/7 monitoring and alerts
- **Support:** On-call support team

---

## DISASTER RECOVERY

### Backup Strategy
- **Database Backups:** Daily automated backups
- **Backup Retention:** 30-day retention policy
- **Backup Testing:** Regular restore testing
- **Backup Location:** Geographically distributed

### Recovery Procedures
- **RTO:** Recovery Time Objective - 1 hour
- **RPO:** Recovery Point Objective - 1 day
- **Failover:** Automatic failover to backup
- **Testing:** Regular disaster recovery drills

---

## FUTURE ENHANCEMENTS

### Planned Improvements
- **Mobile App:** Native iOS and Android apps
- **Advanced Analytics:** AI-powered insights
- **Personalization:** AI-powered learning paths
- **Gamification:** More game mechanics
- **Social Features:** Peer interaction
- **Offline Mode:** Offline learning capability

### Technology Upgrades
- **React 20:** Upgrade when available
- **Node.js LTS:** Keep current with LTS versions
- **Database:** Upgrade MySQL/TiDB versions
- **Dependencies:** Regular dependency updates
- **Security:** Regular security audits

---

**Document Version:** 1.0
**Last Updated:** March 28, 2026
**Status:** Production-Ready Architecture
**Confidence Level:** VERY HIGH - Solid, scalable architecture
