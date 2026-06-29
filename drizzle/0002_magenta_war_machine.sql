CREATE TABLE `courses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`yearLevel` varchar(50) NOT NULL,
	`durationWeeks` int NOT NULL,
	`sessionsCount` int NOT NULL,
	`standardPrice` decimal(10,2) NOT NULL,
	`elitePrice` decimal(10,2) NOT NULL,
	`description` text,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `courses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `enrollments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`courseId` int NOT NULL,
	`tier` enum('standard','elite') NOT NULL,
	`status` enum('pending','active','completed','cancelled') NOT NULL DEFAULT 'pending',
	`paymentStatus` enum('pending','paid','failed','refunded') NOT NULL DEFAULT 'pending',
	`paymentAmount` decimal(10,2) NOT NULL,
	`preferredDays` text,
	`preferredTimes` text,
	`timezone` varchar(100),
	`assignedTeacherId` int,
	`enrolledAt` timestamp NOT NULL DEFAULT (now()),
	`startDate` timestamp,
	`endDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `enrollments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `rescheduleRequests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`requestedBy` int NOT NULL,
	`requestedTime` timestamp NOT NULL,
	`reason` text,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`approvedBy` int,
	`responseNote` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `rescheduleRequests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `teacherAvailability` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`dayOfWeek` int NOT NULL,
	`startTime` varchar(10) NOT NULL,
	`endTime` varchar(10) NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `teacherAvailability_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `teacherProfiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`specializations` text NOT NULL,
	`timezone` varchar(100) NOT NULL,
	`bio` text,
	`qualifications` text,
	`status` enum('pending','approved','suspended') NOT NULL DEFAULT 'pending',
	`approvedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `teacherProfiles_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `zoomSessions` MODIFY COLUMN `duration` int NOT NULL DEFAULT 60;--> statement-breakpoint
ALTER TABLE `zoomSessions` MODIFY COLUMN `status` enum('scheduled','completed','cancelled','rescheduled') NOT NULL DEFAULT 'scheduled';--> statement-breakpoint
ALTER TABLE `zoomSessions` ADD `enrollmentId` int NOT NULL;--> statement-breakpoint
ALTER TABLE `zoomSessions` ADD `sessionNumber` int NOT NULL;--> statement-breakpoint
ALTER TABLE `zoomSessions` ADD `zoomMeetingId` varchar(255);--> statement-breakpoint
ALTER TABLE `zoomSessions` ADD `zoomPassword` varchar(50);--> statement-breakpoint
ALTER TABLE `zoomSessions` ADD `completedAt` timestamp;--> statement-breakpoint
ALTER TABLE `zoomSessions` ADD `cancelledAt` timestamp;--> statement-breakpoint
ALTER TABLE `zoomSessions` ADD `cancellationReason` text;--> statement-breakpoint
ALTER TABLE `zoomSessions` ADD `updatedAt` timestamp DEFAULT (now()) NOT NULL ON UPDATE CURRENT_TIMESTAMP;