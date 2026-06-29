import { boolean, date, decimal, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }), // Legacy Manus field - will be removed
  name: text("name"),
  firstName: varchar("firstName", { length: 100 }),
  lastName: varchar("lastName", { length: 100 }),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  passwordHash: text("passwordHash"), // For email/password auth
  emailVerified: int("emailVerified").default(0).notNull(), // 0 = not verified, 1 = verified
  // Note: email uniqueness will be enforced at application level for non-null emails
  verificationToken: varchar("verificationToken", { length: 255 }), // For email verification
  passwordResetToken: varchar("passwordResetToken", { length: 255 }), // For password reset
  passwordResetExpires: timestamp("passwordResetExpires"), // Password reset token expiration
  role: mysqlEnum("role", ["student", "parent", "teacher", "admin"]).default("student").notNull(),
  roleSelected: int("roleSelected").default(0).notNull(), // 0 = not selected, 1 = selected
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Lessons table for video content
export const lessons = mysqlTable("lessons", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  videoId: varchar("videoId", { length: 255 }).notNull(),
  thumbnailUrl: text("thumbnailUrl"),
  duration: int("duration"),
  orderIndex: int("orderIndex").notNull(),
  category: varchar("category", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Exercises table (30 per lesson - 10 easy, 10 medium, 10 challenging)
export const exercises = mysqlTable("exercises", {
  id: int("id").autoincrement().primaryKey(),
  lessonId: int("lessonId").notNull(),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "challenging"]).default("easy").notNull(),
  question: text("question").notNull(),
  correctAnswer: text("correctAnswer").notNull(),
  options: text("options"), // JSON array of 5 answer options
  solutionVideoId: varchar("solutionVideoId", { length: 512 }), // Solution video URL
  imageUrl: text("imageUrl"), // Optional image for visual questions
  orderIndex: int("orderIndex").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// User progress tracking with 8/10 rule and 3-level system
export const userProgress = mysqlTable("userProgress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: int("lessonId").notNull(),
  // Legacy fields (kept for backward compatibility)
  correctAnswers: int("correctAnswers").default(0).notNull(),
  totalAttempts: int("totalAttempts").default(0).notNull(),
  completed: int("completed").default(0).notNull(),
  // 3-level system tracking
  easyScore: int("easyScore").default(0),
  easyTotal: int("easyTotal").default(10),
  easyCompleted: int("easyCompleted").default(0),
  mediumScore: int("mediumScore").default(0),
  mediumTotal: int("mediumTotal").default(10),
  mediumCompleted: int("mediumCompleted").default(0),
  challengingScore: int("challengingScore").default(0),
  challengingTotal: int("challengingTotal").default(10),
  challengingCompleted: int("challengingCompleted").default(0),
  lastAttemptAt: timestamp("lastAttemptAt"),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Parent-student relationships
export const parentStudents = mysqlTable("parentStudents", {
  id: int("id").autoincrement().primaryKey(),
  parentId: int("parentId").notNull(),
  studentId: int("studentId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Resources (PDFs for teachers, parents, students)
export const resources = mysqlTable("resources", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  fileUrl: text("fileUrl").notNull(),
  fileKey: text("fileKey").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  targetRole: mysqlEnum("targetRole", ["student", "parent", "teacher", "all"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Courses table (Year 5/6/7/8/9)
export const courses = mysqlTable("courses", {
  id: int("id").autoincrement().primaryKey(),
  yearLevel: varchar("yearLevel", { length: 50 }).notNull(), // "Year 5/6", "Year 7", "Year 8", "Year 9"
  durationWeeks: int("durationWeeks").notNull(), // 24, 32, 43, 39
  sessionsCount: int("sessionsCount").notNull(), // 48, 64, 86, 78 (2x per week)
  standardPrice: decimal("standardPrice", { precision: 10, scale: 2 }).notNull(),
  elitePrice: decimal("elitePrice", { precision: 10, scale: 2 }).notNull(),
  description: text("description"),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Enrollments table
export const enrollments = mysqlTable("enrollments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"), // student user ID (null for public enrollments before account creation)
  courseId: int("courseId").notNull(),
  // Public enrollment form fields
  studentName: varchar("studentName", { length: 255 }).notNull(),
  studentAge: int("studentAge").notNull(),
  studentGrade: varchar("studentGrade", { length: 50 }), // e.g., "Year 5", "Year 6" (optional)
  parentName: varchar("parentName", { length: 255 }).notNull(),
  parentEmail: varchar("parentEmail", { length: 320 }).notNull(),
  parentPhone: varchar("parentPhone", { length: 50 }).notNull(),
  addressStreet: varchar("addressStreet", { length: 500 }),
  addressCity: varchar("addressCity", { length: 100 }),
  addressState: varchar("addressState", { length: 100 }),
  addressPostcode: varchar("addressPostcode", { length: 20 }),
  diagnosticTestScore: int("diagnosticTestScore"), // Optional: if they took diagnostic test
  suggestedEnrollmentDate: date("suggestedEnrollmentDate"), // Preferred start date
  termsAccepted: boolean("termsAccepted").default(false).notNull(),
  tier: mysqlEnum("tier", ["standard", "elite"]).notNull(),
  status: mysqlEnum("status", ["pending", "active", "completed", "cancelled"]).default("pending").notNull(),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "paid", "failed", "refunded"]).default("pending").notNull(),
  paymentType: mysqlEnum("paymentType", ["upfront", "payment_plan"]).notNull(), // Payment option selected
  paymentAmount: decimal("paymentAmount", { precision: 10, scale: 2 }).notNull(),
  depositAmount: decimal("depositAmount", { precision: 10, scale: 2 }), // 30% deposit for payment plans
  monthlyAmount: decimal("monthlyAmount", { precision: 10, scale: 2 }), // Monthly installment for payment plans
  installmentsTotal: int("installmentsTotal").default(0), // Total number of installments (5 for payment plans)
  installmentsPaid: int("installmentsPaid").default(0), // Number of installments paid
  stripeCustomerId: varchar("stripeCustomerId", { length: 255 }), // Stripe customer ID
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 255 }), // Stripe subscription ID for payment plans
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }), // Stripe payment intent ID for upfront
  preferredDays: text("preferredDays"), // JSON array of preferred days for Elite
  preferredTimes: text("preferredTimes"), // JSON array of preferred times for Elite
  timezone: varchar("timezone", { length: 100 }), // Student's timezone
  assignedTeacherId: int("assignedTeacherId"), // Auto-assigned teacher for Elite
  emailVerified: int("emailVerified").default(0).notNull(), // 0 = not verified, 1 = verified
  verificationToken: varchar("verificationToken", { length: 255 }), // Email verification token
  verifiedAt: timestamp("verifiedAt"), // When email was verified
  enrolledAt: timestamp("enrolledAt").defaultNow().notNull(),
  startDate: timestamp("startDate"),
  endDate: timestamp("endDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Teacher profiles
export const teacherProfiles = mysqlTable("teacherProfiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(), // Links to users table
  specializations: text("specializations").notNull(), // JSON array: ["Year 5/6", "Year 7"]
  timezone: varchar("timezone", { length: 100 }).notNull(),
  bio: text("bio"),
  qualifications: text("qualifications"),
  status: mysqlEnum("status", ["pending", "approved", "rejected", "suspended"]).default("pending").notNull(),
  approvedAt: timestamp("approvedAt"),
  approvedBy: int("approvedBy"), // Admin user ID who approved
  isActive: int("isActive").default(1).notNull(),
  experience: text("experience"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Teacher availability slots
export const teacherAvailability = mysqlTable("teacherAvailability", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(), // Links to teacherProfiles
  dayOfWeek: int("dayOfWeek").notNull(), // 0=Sunday, 1=Monday, ..., 6=Saturday
  startTime: varchar("startTime", { length: 10 }).notNull(), // "09:00"
  endTime: varchar("endTime", { length: 10 }).notNull(), // "17:00"
  timezone: varchar("timezone", { length: 100 }).notNull(),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Zoom sessions (updated)
export const zoomSessions = mysqlTable("zoomSessions", {
  id: int("id").autoincrement().primaryKey(),
  enrollmentId: int("enrollmentId").notNull(), // Links to enrollment
  studentId: int("studentId").notNull(),
  teacherId: int("teacherId").notNull(),
  sessionNumber: int("sessionNumber").notNull(), // 1 to 48/64/86/78
  scheduledAt: timestamp("scheduledAt").notNull(),
  duration: int("duration").default(60).notNull(), // minutes
  zoomMeetingId: varchar("zoomMeetingId", { length: 255 }),
  zoomLink: text("zoomLink"),
  zoomPassword: varchar("zoomPassword", { length: 50 }),
  status: mysqlEnum("status", ["scheduled", "completed", "cancelled", "rescheduled"]).default("scheduled").notNull(),
  completedAt: timestamp("completedAt"),
  cancelledAt: timestamp("cancelledAt"),
  cancellationReason: text("cancellationReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Reschedule requests
export const rescheduleRequests = mysqlTable("rescheduleRequests", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  requestedBy: int("requestedBy").notNull(), // user ID (student/parent)
  requestedTime: timestamp("requestedTime").notNull(),
  reason: text("reason"),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  approvedBy: int("approvedBy"), // teacher or admin user ID
  responseNote: text("responseNote"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Lesson = typeof lessons.$inferSelect;
export type Exercise = typeof exercises.$inferSelect;
export type UserProgress = typeof userProgress.$inferSelect;
export type ParentStudent = typeof parentStudents.$inferSelect;
export type Resource = typeof resources.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type Enrollment = typeof enrollments.$inferSelect;
export type TeacherProfile = typeof teacherProfiles.$inferSelect;
export type TeacherAvailability = typeof teacherAvailability.$inferSelect;
export type ZoomSession = typeof zoomSessions.$inferSelect;
export type RescheduleRequest = typeof rescheduleRequests.$inferSelect;

// Teacher Certification System Tables

// Teacher legal compliance tracking
export const teacherCompliance = mysqlTable("teacherCompliance", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(), // Links to teacherProfiles
  termsAccepted: int("termsAccepted").default(0).notNull(),
  privacyAccepted: int("privacyAccepted").default(0).notNull(),
  gdprAccepted: int("gdprAccepted").default(0).notNull(),
  ndaSigned: int("ndaSigned").default(0).notNull(),
  termsAcceptedAt: timestamp("termsAcceptedAt"),
  privacyAcceptedAt: timestamp("privacyAcceptedAt"),
  gdprAcceptedAt: timestamp("gdprAcceptedAt"),
  ndaSignedAt: timestamp("ndaSignedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Teacher document uploads
export const teacherDocuments = mysqlTable("teacherDocuments", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(),
  documentType: mysqlEnum("documentType", ["background_check", "teaching_certificate", "identity_document"]).notNull(),
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileUrl: text("fileUrl").notNull(),
  fileKey: text("fileKey").notNull(),
  fileSize: int("fileSize"), // bytes
  mimeType: varchar("mimeType", { length: 100 }),
  verificationStatus: mysqlEnum("verificationStatus", ["pending", "approved", "rejected"]).default("pending").notNull(),
  verifiedBy: int("verifiedBy"), // Admin user ID
  verifiedAt: timestamp("verifiedAt"),
  rejectionReason: text("rejectionReason"),
  uploadedAt: timestamp("uploadedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Assessment questions bank
export const assessmentQuestions = mysqlTable("assessmentQuestions", {
  id: int("id").autoincrement().primaryKey(),
  module: varchar("module", { length: 100 }).notNull(), // "5QHackMath Methodology", "Bloom's Taxonomy", etc.
  questionText: text("questionText").notNull(),
  options: text("options").notNull(), // JSON array of options
  correctAnswer: varchar("correctAnswer", { length: 10 }).notNull(), // "A", "B", "C", "D"
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]).notNull(),
  bloomLevel: mysqlEnum("bloomLevel", ["remember", "understand", "apply", "analyze", "evaluate", "create"]).notNull(),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Assessment attempts
export const assessmentAttempts = mysqlTable("assessmentAttempts", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(),
  module: varchar("module", { length: 100 }).notNull(),
  attemptNumber: int("attemptNumber").notNull(),
  questionsData: text("questionsData").notNull(), // JSON: questions shown in this attempt
  answersData: text("answersData").notNull(), // JSON: answers submitted
  score: int("score").notNull(), // percentage 0-100
  totalQuestions: int("totalQuestions").notNull(),
  correctAnswers: int("correctAnswers").notNull(),
  startedAt: timestamp("startedAt").notNull(),
  completedAt: timestamp("completedAt"),
  testingWindowStart: timestamp("testingWindowStart").notNull(), // Friday 00:00
  testingWindowEnd: timestamp("testingWindowEnd").notNull(), // Sunday 23:59
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Teacher certifications
export const teacherCertifications = mysqlTable("teacherCertifications", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(),
  module: varchar("module", { length: 100 }).notNull(),
  finalScore: int("finalScore").notNull(), // percentage 0-100
  certificationLevel: mysqlEnum("certificationLevel", ["pass", "merit", "distinction"]).notNull(),
  certificateId: varchar("certificateId", { length: 50 }).notNull().unique(), // Unique verifiable ID
  attemptCount: int("attemptCount").notNull(),
  completedAt: timestamp("completedAt").notNull(),
  expiresAt: timestamp("expiresAt"), // Optional: if certifications expire
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TeacherCompliance = typeof teacherCompliance.$inferSelect;
export type TeacherDocument = typeof teacherDocuments.$inferSelect;
export type AssessmentQuestion = typeof assessmentQuestions.$inferSelect;
export type AssessmentAttempt = typeof assessmentAttempts.$inferSelect;
export type TeacherCertification = typeof teacherCertifications.$inferSelect;

// Important Notes for Students
export const importantNotes = mysqlTable("importantNotes", {
  id: int("id").autoincrement().primaryKey(),
  category: mysqlEnum("category", ["methodology", "study_tips", "quick_reference"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  fileUrl: text("fileUrl"), // Optional downloadable file
  fileKey: text("fileKey"),
  orderIndex: int("orderIndex").default(0).notNull(),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Student Questions
export const studentQuestions = mysqlTable("studentQuestions", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(), // Links to users table
  lessonId: int("lessonId"), // Optional: related lesson
  subject: varchar("subject", { length: 255 }).notNull(),
  questionText: text("questionText").notNull(),
  status: mysqlEnum("status", ["pending", "answered", "archived"]).default("pending").notNull(),
  teacherId: int("teacherId"), // Teacher who answered
  responseText: text("responseText"),
  respondedAt: timestamp("respondedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ImportantNote = typeof importantNotes.$inferSelect;
export type StudentQuestion = typeof studentQuestions.$inferSelect;

// Parent-Teacher Messages
export const messages = mysqlTable("messages", {
  id: int("id").autoincrement().primaryKey(),
  senderId: int("senderId").notNull(), // User ID of sender
  recipientId: int("recipientId").notNull(), // User ID of recipient
  subject: varchar("subject", { length: 255 }).notNull(),
  messageText: text("messageText").notNull(),
  isRead: int("isRead").default(0).notNull(),
  parentId: int("parentId"), // If sent by parent, link to parent
  studentId: int("studentId"), // If about a student, link to student
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  readAt: timestamp("readAt"),
});

// Student Achievements
export const achievements = mysqlTable("achievements", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(),
  achievementType: mysqlEnum("achievementType", ["perfect_score", "streak", "milestone", "question_master"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  iconUrl: text("iconUrl"),
  earnedAt: timestamp("earnedAt").defaultNow().notNull(),
});

// Lesson Overrides (Parent unlocking lessons for child)
export const lessonOverrides = mysqlTable("lessonOverrides", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(),
  lessonId: int("lessonId").notNull(),
  parentId: int("parentId").notNull(), // Parent who granted access
  reason: text("reason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Assignments (Elite students only)
export const assignments = mysqlTable("assignments", {
  id: int("id").autoincrement().primaryKey(),
  enrollmentId: int("enrollmentId").notNull(), // Links to enrollment
  studentId: int("studentId").notNull(),
  teacherId: int("teacherId").notNull(),
  lessonId: int("lessonId"), // Optional: related lesson
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  dueDate: timestamp("dueDate"),
  status: mysqlEnum("status", ["assigned", "submitted", "graded", "returned"]).default("assigned").notNull(),
  submissionFileUrl: text("submissionFileUrl"),
  submissionFileKey: text("submissionFileKey"),
  submissionNotes: text("submissionNotes"),
  submittedAt: timestamp("submittedAt"),
  grade: int("grade"), // 0-100
  feedback: text("feedback"),
  gradedAt: timestamp("gradedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Message = typeof messages.$inferSelect;
export type Achievement = typeof achievements.$inferSelect;
export type LessonOverride = typeof lessonOverrides.$inferSelect;
export type Assignment = typeof assignments.$inferSelect;
// Teacher Bank Accounts
export const teacherBankAccounts = mysqlTable("teacherBankAccounts", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(), // Links to teacherProfiles
  accountName: varchar("accountName", { length: 255 }).notNull(),
  bsb: varchar("bsb", { length: 10 }).notNull(),
  accountNumber: varchar("accountNumber", { length: 20 }).notNull(),
  bankName: varchar("bankName", { length: 255 }).notNull(),
  verified: int("verified").default(0).notNull(),
  verifiedAt: timestamp("verifiedAt"),
  verifiedBy: int("verifiedBy"), // Admin user ID
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Teacher Payments
export const teacherPayments = mysqlTable("teacherPayments", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(), // Links to teacherProfiles
  periodStart: timestamp("periodStart").notNull(),
  periodEnd: timestamp("periodEnd").notNull(),
  totalSessions: int("totalSessions").notNull(),
  ratePerSession: decimal("ratePerSession", { precision: 10, scale: 2 }).default("30.00").notNull(),
  totalAmount: decimal("totalAmount", { precision: 10, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "paid", "failed"]).default("pending").notNull(),
  approvedBy: int("approvedBy"), // Admin user ID
  approvedAt: timestamp("approvedAt"),
  paidAt: timestamp("paidAt"),
  paymentMethod: varchar("paymentMethod", { length: 100 }),
  paymentReference: varchar("paymentReference", { length: 255 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TeacherBankAccount = typeof teacherBankAccounts.$inferSelect;
export type TeacherPayment = typeof teacherPayments.$inferSelect;

// Payment Schedules (Automatic Payment Processing)
export const paymentSchedules = mysqlTable("paymentSchedules", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(), // Links to teacherProfiles
  frequency: mysqlEnum("frequency", ["weekly", "fortnightly", "monthly"]).default("monthly").notNull(),
  enabled: int("enabled").default(1).notNull(), // 1 = active, 0 = paused
  lastProcessedAt: timestamp("lastProcessedAt"),
  nextProcessAt: timestamp("nextProcessAt").notNull(),
  emailNotifications: int("emailNotifications").default(1).notNull(), // 1 = send emails, 0 = no emails
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PaymentSchedule = typeof paymentSchedules.$inferSelect;

// Impersonation Audit Logs
export const impersonationLogs = mysqlTable("impersonationLogs", {
  id: int("id").autoincrement().primaryKey(),
  adminId: int("adminId").notNull(), // Admin who performed impersonation
  adminName: varchar("adminName", { length: 255 }).notNull(),
  targetUserId: int("targetUserId").notNull(), // User being impersonated
  targetUserName: varchar("targetUserName", { length: 255 }).notNull(),
  targetUserRole: mysqlEnum("targetUserRole", ["student", "parent", "teacher", "admin"]).notNull(),
  startedAt: timestamp("startedAt").defaultNow().notNull(),
  endedAt: timestamp("endedAt"),
  durationSeconds: int("durationSeconds"), // Calculated when session ends
  ipAddress: varchar("ipAddress", { length: 45 }), // IPv4 or IPv6
  userAgent: text("userAgent"),
  reason: text("reason"), // Optional reason for impersonation
});

export type ImpersonationLog = typeof impersonationLogs.$inferSelect;

// Email Automation System
export const emailCampaigns = mysqlTable("emailCampaigns", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(), // "Diagnostic Test Follow-up"
  description: text("description"),
  triggerEvent: varchar("triggerEvent", { length: 100 }).notNull(), // "diagnostic_test_completed"
  enabled: int("enabled").default(1).notNull(), // 1 = active, 0 = paused
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const emailSequences = mysqlTable("emailSequences", {
  id: int("id").autoincrement().primaryKey(),
  campaignId: int("campaignId").notNull(), // Links to emailCampaigns
  sequenceOrder: int("sequenceOrder").notNull(), // 1, 2, 3, 4 (for Day 1, 3, 7, 14)
  delayDays: int("delayDays").notNull(), // 0, 2, 6, 13 (days after trigger)
  subject: varchar("subject", { length: 255 }).notNull(),
  bodyHtml: text("bodyHtml").notNull(),
  bodyText: text("bodyText").notNull(),
  enabled: int("enabled").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const emailQueue = mysqlTable("emailQueue", {
  id: int("id").autoincrement().primaryKey(),
  sequenceId: int("sequenceId").notNull(), // Links to emailSequences
  recipientId: int("recipientId").notNull(), // User ID (0 for non-users)
  recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
  recipientName: varchar("recipientName", { length: 255 }),
  subject: varchar("subject", { length: 500 }).notNull(), // Email subject
  bodyHtml: text("bodyHtml").notNull(), // HTML email body
  bodyText: text("bodyText").notNull(), // Plain text email body
  metadata: text("metadata"), // JSON metadata (testResultId, studentId, etc.)
  scheduledFor: timestamp("scheduledFor").notNull(), // When to send
  sentAt: timestamp("sentAt"),
  status: mysqlEnum("status", ["pending", "sent", "failed", "cancelled"]).default("pending").notNull(),
  attempts: int("attempts").default(0).notNull(), // Retry attempts
  lastError: text("lastError"), // Last error message
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const emailLogs = mysqlTable("emailLogs", {
  id: int("id").autoincrement().primaryKey(),
  queueId: int("queueId").notNull(), // Links to emailQueue
  recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  sentAt: timestamp("sentAt").defaultNow().notNull(),
  opened: int("opened").default(0).notNull(), // 1 = opened, 0 = not opened
  openedAt: timestamp("openedAt"),
  clicked: int("clicked").default(0).notNull(), // 1 = clicked link, 0 = no click
  clickedAt: timestamp("clickedAt"),
  bounced: int("bounced").default(0).notNull(), // 1 = bounced, 0 = delivered
  bouncedReason: text("bouncedReason"),
});

export type EmailCampaign = typeof emailCampaigns.$inferSelect;
export type EmailSequence = typeof emailSequences.$inferSelect;
export type EmailQueue = typeof emailQueue.$inferSelect;
export type EmailLog = typeof emailLogs.$inferSelect;

// Teacher Achievements & Gamification
export const teacherAchievements = mysqlTable("teacherAchievements", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(), // Links to teacherProfiles
  achievementType: varchar("achievementType", { length: 100 }).notNull(), // "monthly_top_performer", "100_sessions", "perfect_rating"
  badgeTier: mysqlEnum("badgeTier", ["bronze", "silver", "gold", "platinum"]).notNull(),
  monthYear: varchar("monthYear", { length: 7 }), // "2026-01" for monthly achievements
  sessionsCount: int("sessionsCount"), // Sessions delivered in period
  averageRating: decimal("averageRating", { precision: 3, scale: 2 }), // Average student rating
  bonusAmount: decimal("bonusAmount", { precision: 10, scale: 2 }), // Performance bonus earned
  earnedAt: timestamp("earnedAt").defaultNow().notNull(),
});

export type TeacherAchievement = typeof teacherAchievements.$inferSelect;

// Student Achievement Badges
export const studentBadges = mysqlTable("studentBadges", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(), // Links to users table
  badgeType: varchar("badgeType", { length: 100 }).notNull(), // "lesson_completion_10", "perfect_score_5", "streak_7_day"
  badgeTier: mysqlEnum("badgeTier", ["bronze", "silver", "gold", "platinum"]).notNull(),
  category: varchar("category", { length: 50 }).notNull(), // "completion", "perfection", "streak"
  milestone: int("milestone").notNull(), // 10, 25, 50, 100 for lessons; 5, 10, 20 for perfect scores; 7, 30, 100 for streaks
  earnedAt: timestamp("earnedAt").defaultNow().notNull(),
  notified: int("notified").default(0).notNull(), // 1 = parent notified, 0 = not yet notified
});

export type StudentBadge = typeof studentBadges.$inferSelect;

// Parent Notifications System
export const parentNotifications = mysqlTable("parentNotifications", {
  id: int("id").autoincrement().primaryKey(),
  parentId: int("parentId").notNull(), // Links to users table
  studentId: int("studentId").notNull(), // Links to users table (child)
  studentName: varchar("studentName", { length: 255 }).notNull(),
  notificationType: varchar("notificationType", { length: 100 }).notNull(), // "lesson_completed", "badge_earned", "needs_attention", "weekly_summary"
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high"]).default("medium").notNull(),
  sentViaEmail: int("sentViaEmail").default(0).notNull(), // 1 = sent, 0 = not sent
  sentViaSms: int("sentViaSms").default(0).notNull(), // 1 = sent, 0 = not sent
  emailSentAt: timestamp("emailSentAt"),
  smsSentAt: timestamp("smsSentAt"),
  read: int("read").default(0).notNull(), // 1 = read, 0 = unread
  readAt: timestamp("readAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ParentNotification = typeof parentNotifications.$inferSelect;

// ============================================================
// SUPER ADMIN SYSTEM TABLES
// ============================================================

// Super Admin Credentials (RichardM - main super admin)
export const superAdminCredentials = mysqlTable("superAdminCredentials", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 100 }).notNull().unique(), // "RichardM"
  passwordHash: text("passwordHash").notNull(), // Hashed password
  email: varchar("email", { length: 320 }).notNull(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  isActive: int("isActive").default(1).notNull(), // 1 = active, 0 = inactive
  lastLoginAt: timestamp("lastLoginAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Nominee/Backup Super Admin
export const superAdminNominee = mysqlTable("superAdminNominee", {
  id: int("id").autoincrement().primaryKey(),
  nomineeUsername: varchar("nomineeUsername", { length: 100 }).notNull().unique(),
  nomineePasswordHash: text("nomineePasswordHash").notNull(),
  nomineeName: varchar("nomineeName", { length: 255 }).notNull(),
  nomineeEmail: varchar("nomineeEmail", { length: 320 }).notNull(),
  nomineePhone: varchar("nomineePhone", { length: 50 }),
  relationship: varchar("relationship", { length: 100 }), // "Deputy", "Manager", "Assistant", etc.
  isActive: int("isActive").default(1).notNull(), // 1 = active, 0 = inactive
  activatedAt: timestamp("activatedAt"),
  lastLoginAt: timestamp("lastLoginAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Super Admin Created Users (Manual user creation bypassing enrollment)
export const superAdminUsers = mysqlTable("superAdminUsers", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(), // Links to users table
  username: varchar("username", { length: 100 }).notNull().unique(),
  passwordHash: text("passwordHash").notNull(),
  userType: mysqlEnum("userType", [
    "tutor",
    "student",
    "principal",
    "teacher",
    "parent",
    "group"
  ]).notNull(),
  firstName: varchar("firstName", { length: 100 }).notNull(),
  lastName: varchar("lastName", { length: 100 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  // Group-specific fields
  groupSize: int("groupSize"), // 1-20 for group type
  groupDescription: text("groupDescription"),
  // Elite program access
  hasEliteAccess: int("hasEliteAccess").default(0).notNull(), // 1 = yes, 0 = no
  elitePrograms: text("elitePrograms"), // JSON array of elite program IDs
  // Status
  isActive: int("isActive").default(1).notNull(), // 1 = active, 0 = inactive/deleted
  emailVerified: int("emailVerified").default(0).notNull(),
  verificationToken: varchar("verificationToken", { length: 255 }),
  verificationSentAt: timestamp("verificationSentAt"),
  verifiedAt: timestamp("verifiedAt"),
  // Audit
  createdBySuperAdmin: int("createdBySuperAdmin").notNull(), // Super admin ID who created
  lastModifiedBySuperAdmin: int("lastModifiedBySuperAdmin"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Super Admin User Courses Assignment
export const superAdminUserCourses = mysqlTable("superAdminUserCourses", {
  id: int("id").autoincrement().primaryKey(),
  superAdminUserId: int("superAdminUserId").notNull(), // Links to superAdminUsers
  courseId: int("courseId").notNull(), // Links to courses table
  courseType: mysqlEnum("courseType", ["standard", "elite"]).notNull(),
  assignedAt: timestamp("assignedAt").defaultNow().notNull(),
  assignedBySuperAdmin: int("assignedBySuperAdmin").notNull(),
  // For groups: track which group members have access
  groupMembersList: text("groupMembersList"), // JSON array of member names for groups
  // Status
  isActive: int("isActive").default(1).notNull(),
  removedAt: timestamp("removedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Super Admin Audit Log
export const superAdminAuditLog = mysqlTable("superAdminAuditLog", {
  id: int("id").autoincrement().primaryKey(),
  superAdminId: int("superAdminId").notNull(), // Super admin who performed action
  action: varchar("action", { length: 100 }).notNull(), // "create_user", "modify_user", "delete_user", "assign_course", "remove_course", "modify_password", "add_elite", "remove_elite"
  targetUserId: int("targetUserId"), // User affected by action
  targetUserName: varchar("targetUserName", { length: 255 }),
  details: text("details"), // JSON with action details
  ipAddress: varchar("ipAddress", { length: 45 }),
  userAgent: text("userAgent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Super Admin Login Sessions
export const superAdminSessions = mysqlTable("superAdminSessions", {
  id: int("id").autoincrement().primaryKey(),
  superAdminId: int("superAdminId").notNull(),
  sessionToken: varchar("sessionToken", { length: 255 }).notNull().unique(),
  ipAddress: varchar("ipAddress", { length: 45 }).notNull(),
  userAgent: text("userAgent"),
  expiresAt: timestamp("expiresAt").notNull(),
  loggedOutAt: timestamp("loggedOutAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Export types
export type SuperAdminCredential = typeof superAdminCredentials.$inferSelect;
export type SuperAdminNominee = typeof superAdminNominee.$inferSelect;
export type SuperAdminUser = typeof superAdminUsers.$inferSelect;
export type SuperAdminUserCourse = typeof superAdminUserCourses.$inferSelect;
export type SuperAdminAuditLog = typeof superAdminAuditLog.$inferSelect;
export type SuperAdminSession = typeof superAdminSessions.$inferSelect;

// Note: Email automation system (emailCampaigns, emailSequences, emailQueue, emailLogs)
// is defined earlier in this file (lines 461-513) and will be used for diagnostic test follow-ups


// ============================================================================
// DIAGNOSTIC TEST TRACKING (for email sequence triggers)
// ============================================================================

// Track diagnostic test completions to trigger email sequences
export const diagnosticTestResults = mysqlTable("diagnosticTestResults", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull(),
  studentName: varchar("studentName", { length: 255 }).notNull(),
  parentName: varchar("parentName", { length: 255 }).notNull(),
  testScore: int("testScore").notNull(), // 0-100
  performanceTier: int("performanceTier").notNull(), // 1=85%+, 2=70-84%, 3=55-69%, 4=<55%
  weakTopics: text("weakTopics"), // JSON array of topics student struggled with
  answersData: text("answersData"), // JSON: full test answers for analysis
  completedAt: timestamp("completedAt").defaultNow().notNull(),
  emailSequenceTriggered: int("emailSequenceTriggered").default(0).notNull(), // 1 if email sequence started
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DiagnosticTestResult = typeof diagnosticTestResults.$inferSelect;


// Badge tracking system
// Blue stripe badges: 1 stripe (Easy 10/10), 2 stripes (Medium 10/10), 3 stripes (Challenging 10/10)
// Green badge: Revision quiz 10/10 (only once per lesson)
export const userBadges = mysqlTable("userBadges", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: int("lessonId").notNull(),
  badgeType: mysqlEnum("badgeType", ["blue_1_stripe", "blue_2_stripe", "blue_3_stripe", "green_revision"]).notNull(),
  earnedAt: timestamp("earnedAt").defaultNow().notNull(),
});

export type UserBadge = typeof userBadges.$inferSelect;

// Magic Link Tokens for Passwordless Authentication
export const magicLinkTokens = mysqlTable("magicLinkTokens", {
  id: int("id").autoincrement().primaryKey(),
  token: varchar("token", { length: 255 }).notNull().unique(),
  userId: int("userId").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  used: int("used").default(0).notNull(), // 0 = not used, 1 = used
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MagicLinkToken = typeof magicLinkTokens.$inferSelect;


// Achievement Badges System
export const achievementBadges = mysqlTable("achievementBadges", {
  id: int("id").autoincrement().primaryKey(),
  lessonId: int("lessonId").notNull(),
  badgeName: varchar("badgeName", { length: 255 }).notNull(), // e.g., "Decimals Master"
  badgeIcon: text("badgeIcon"), // S3 URL to badge icon
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type AchievementBadge = typeof achievementBadges.$inferSelect;

// User Achievement Badges (tracks which badges user has earned)
export const userAchievementBadges = mysqlTable("userAchievementBadges", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  badgeId: int("badgeId").notNull(),
  earnedAt: timestamp("earnedAt").defaultNow().notNull(),
});
export type UserAchievementBadge = typeof userAchievementBadges.$inferSelect;

// Lesson Completion Certificates
export const lessonCertificates = mysqlTable("lessonCertificates", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: int("lessonId").notNull(),
  certificateId: varchar("certificateId", { length: 255 }).notNull().unique(), // Unique cert ID for verification
  certificateUrl: text("certificateUrl"), // S3 URL to PDF
  completedAt: timestamp("completedAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type LessonCertificate = typeof lessonCertificates.$inferSelect;

// Leaderboard statistics (denormalized for performance)
export const leaderboardStats = mysqlTable("leaderboardStats", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonsCompleted: int("lessonsCompleted").default(0).notNull(),
  totalScore: int("totalScore").default(0).notNull(),
  averageScore: decimal("averageScore", { precision: 5, scale: 2 }).default(0).notNull(),
  badgesEarned: int("badgesEarned").default(0).notNull(),
  certificatesEarned: int("certificatesEarned").default(0).notNull(),
  lastUpdated: timestamp("lastUpdated").defaultNow().onUpdateNow().notNull(),
});
export type LeaderboardStats = typeof leaderboardStats.$inferSelect;

// SMS Notifications System
export const smsLogs = mysqlTable("smsLogs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  phoneNumber: varchar("phoneNumber", { length: 20 }).notNull(),
  message: text("message").notNull(),
  templateType: varchar("templateType", { length: 100 }), // e.g., "enrollment_confirmation", "session_reminder"
  status: varchar("status", { length: 50 }).default("pending").notNull(), // pending, sent, failed, delivered
  externalMessageId: varchar("externalMessageId", { length: 255 }), // Twilio message SID
  sentAt: timestamp("sentAt"),
  deliveredAt: timestamp("deliveredAt"),
  failureReason: text("failureReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type SMSLog = typeof smsLogs.$inferSelect;

// SMS Templates (for customization)
export const smsTemplates = mysqlTable("smsTemplates", {
  id: int("id").autoincrement().primaryKey(),
  templateType: varchar("templateType", { length: 100 }).notNull().unique(),
  templateName: varchar("templateName", { length: 255 }).notNull(),
  messageBody: text("messageBody").notNull(),
  variables: text("variables"), // JSON array of variable names
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type SMSTemplate = typeof smsTemplates.$inferSelect;

// SMS Preferences (user opt-in/opt-out)
export const smsPreferences = mysqlTable("smsPreferences", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  phoneNumber: varchar("phoneNumber", { length: 20 }).notNull(),
  enrollmentAlerts: boolean("enrollmentAlerts").default(true).notNull(),
  sessionReminders: boolean("sessionReminders").default(true).notNull(),
  progressUpdates: boolean("progressUpdates").default(true).notNull(),
  paymentReminders: boolean("paymentReminders").default(true).notNull(),
  marketingMessages: boolean("marketingMessages").default(false).notNull(),
  optOutAt: timestamp("optOutAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type SMSPreference = typeof smsPreferences.$inferSelect;


// Activity Logs - Track all student activities for accountability
export const activityLogs = mysqlTable("activityLogs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: int("lessonId"),
  exerciseId: int("exerciseId"),
  activityType: mysqlEnum("activityType", [
    "lesson_started",
    "lesson_completed",
    "exercise_attempted",
    "exercise_passed",
    "exercise_failed",
    "solution_viewed",
    "level_completed"
  ]).notNull(),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "challenging"]),
  score: int("score"), // Score for the attempt (0-10)
  timeSpentSeconds: int("timeSpentSeconds"), // Time spent on this activity
  startedAt: timestamp("startedAt").notNull(),
  completedAt: timestamp("completedAt"),
  metadata: text("metadata"), // JSON for additional data
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type ActivityLog = typeof activityLogs.$inferSelect;

// Enhanced User Progress - Add timing and activity tracking
export const userProgressEnhanced = mysqlTable("userProgressEnhanced", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: int("lessonId").notNull(),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "challenging"]).notNull(),
  
  // Timing information
  lessonStartedAt: timestamp("lessonStartedAt"),
  lessonCompletedAt: timestamp("lessonCompletedAt"),
  totalTimeSpentSeconds: int("totalTimeSpentSeconds").default(0),
  
  // Attempt tracking
  attempts: int("attempts").default(0),
  score: int("score").default(0),
  passed: boolean("passed").default(false),
  
  // Status
  status: mysqlEnum("status", ["not_started", "in_progress", "completed", "abandoned"]).default("not_started"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type UserProgressEnhanced = typeof userProgressEnhanced.$inferSelect;

// Promo Codes - For board member access and future campaigns
export const promoCodes = mysqlTable("promoCodes", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  
  // Code properties
  discountType: mysqlEnum("discountType", ["percentage", "fixed_amount", "free_access"]).default("fixed_amount").notNull(),
  discountValue: decimal("discountValue", { precision: 10, scale: 2 }).default("1.00"), // $1 for board members
  
  // Access control
  maxUses: int("maxUses").default(1), // 1 = one-time use
  usedCount: int("usedCount").default(0),
  isActive: boolean("isActive").default(true),
  
  // Expiry
  expiresAt: timestamp("expiresAt"), // When code expires
  accessDurationDays: int("accessDurationDays").default(7), // 7-day access window
  
  // Restrictions
  applicableCourses: text("applicableCourses"), // JSON array of course IDs (null = all courses)
  applicableTiers: text("applicableTiers"), // JSON array: ["standard", "elite"] or specific tiers
  
  // Campaign tracking
  campaignName: varchar("campaignName", { length: 255 }),
  campaignId: int("campaignId"),
  
  // Metadata
  description: text("description"),
  metadata: text("metadata"), // JSON for additional data
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type PromoCode = typeof promoCodes.$inferSelect;

// Promo Code Usage - Track who used which code
export const promoCodeUsage = mysqlTable("promoCodeUsage", {
  id: int("id").autoincrement().primaryKey(),
  promoCodeId: int("promoCodeId").notNull(),
  userId: int("userId").notNull(),
  enrollmentId: int("enrollmentId"),
  
  // Access tracking
  accessGrantedAt: timestamp("accessGrantedAt").notNull(),
  accessExpiresAt: timestamp("accessExpiresAt").notNull(),
  accessRevokedAt: timestamp("accessRevokedAt"),
  
  // Usage info
  discountApplied: decimal("discountApplied", { precision: 10, scale: 2 }),
  finalPrice: decimal("finalPrice", { precision: 10, scale: 2 }),
  
  // Metadata
  metadata: text("metadata"), // JSON for additional data
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type PromoCodeUsage = typeof promoCodeUsage.$inferSelect;

// Campaigns - Manage promotional campaigns
export const campaigns = mysqlTable("campaigns", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  
  // Campaign period
  startDate: timestamp("startDate").notNull(),
  endDate: timestamp("endDate").notNull(),
  
  // Campaign type
  campaignType: mysqlEnum("campaignType", [
    "board_member_preview",
    "promotional",
    "seasonal",
    "referral",
    "loyalty"
  ]).notNull(),
  
  // Status
  status: mysqlEnum("status", ["draft", "active", "paused", "ended"]).default("draft"),
  
  // Tracking
  totalCodesGenerated: int("totalCodesGenerated").default(0),
  totalCodesUsed: int("totalCodesUsed").default(0),
  totalRevenueImpact: decimal("totalRevenueImpact", { precision: 12, scale: 2 }).default("0.00"),
  
  // Metadata
  metadata: text("metadata"), // JSON for additional data
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type Campaign = typeof campaigns.$inferSelect;


// Super Admin Delegation System - Temporary Super Admin assignments
export const superAdminDelegation = mysqlTable("superAdminDelegation", {
  id: int("id").autoincrement().primaryKey(),
  // Delegation info
  delegatedUserId: int("delegatedUserId").notNull(), // User being assigned as temporary Super Admin
  assignedByUserId: int("assignedByUserId").notNull(), // Manager/Super Admin who made the assignment
  // Delegation period
  delegationStart: timestamp("delegationStart").notNull(),
  delegationEnd: timestamp("delegationEnd").notNull(),
  // Renewal tracking
  renewalCount: int("renewalCount").default(0).notNull(),
  maxRenewals: int("maxRenewals").default(null), // null = unlimited
  lastRenewedAt: timestamp("lastRenewedAt"),
  // Status
  status: mysqlEnum("status", ["active", "expired", "revoked", "completed"]).default("active").notNull(),
  // Reason and notes
  reason: text("reason").notNull(),
  revokedReason: text("revokedReason"),
  revokedAt: timestamp("revokedAt"),
  revokedByUserId: int("revokedByUserId"), // User who revoked the delegation
  // Restrictions for temporary admin
  canAssignDelegations: int("canAssignDelegations").default(0).notNull(), // 0 = cannot assign, 1 = can assign
  canModifyUsers: int("canModifyUsers").default(1).notNull(), // 1 = can use emergency overrides
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SuperAdminDelegation = typeof superAdminDelegation.$inferSelect;
export type InsertSuperAdminDelegation = typeof superAdminDelegation.$inferInsert;
