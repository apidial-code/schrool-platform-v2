import { mysqlTable, int, varchar, text, timestamp, mysqlEnum, boolean, decimal } from "drizzle-orm/mysql-core";

/**
 * Super Admin System Tables
 * These tables support the Super Admin functionality for manual user creation,
 * course assignment, group management, and nominee backup access.
 */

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
