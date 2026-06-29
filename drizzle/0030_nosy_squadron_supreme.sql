CREATE TABLE `activityLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonId` int,
	`exerciseId` int,
	`activityType` enum('lesson_started','lesson_completed','exercise_attempted','exercise_passed','exercise_failed','solution_viewed','level_completed') NOT NULL,
	`difficulty` enum('easy','medium','challenging'),
	`score` int,
	`timeSpentSeconds` int,
	`startedAt` timestamp NOT NULL,
	`completedAt` timestamp,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activityLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `campaigns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`startDate` timestamp NOT NULL,
	`endDate` timestamp NOT NULL,
	`campaignType` enum('board_member_preview','promotional','seasonal','referral','loyalty') NOT NULL,
	`status` enum('draft','active','paused','ended') DEFAULT 'draft',
	`totalCodesGenerated` int DEFAULT 0,
	`totalCodesUsed` int DEFAULT 0,
	`totalRevenueImpact` decimal(12,2) DEFAULT '0.00',
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `campaigns_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `promoCodeUsage` (
	`id` int AUTO_INCREMENT NOT NULL,
	`promoCodeId` int NOT NULL,
	`userId` int NOT NULL,
	`enrollmentId` int,
	`accessGrantedAt` timestamp NOT NULL,
	`accessExpiresAt` timestamp NOT NULL,
	`accessRevokedAt` timestamp,
	`discountApplied` decimal(10,2),
	`finalPrice` decimal(10,2),
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `promoCodeUsage_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `promoCodes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`code` varchar(50) NOT NULL,
	`discountType` enum('percentage','fixed_amount','free_access') NOT NULL DEFAULT 'fixed_amount',
	`discountValue` decimal(10,2) DEFAULT '1.00',
	`maxUses` int DEFAULT 1,
	`usedCount` int DEFAULT 0,
	`isActive` boolean DEFAULT true,
	`expiresAt` timestamp,
	`accessDurationDays` int DEFAULT 7,
	`applicableCourses` text,
	`applicableTiers` text,
	`campaignName` varchar(255),
	`campaignId` int,
	`description` text,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `promoCodes_id` PRIMARY KEY(`id`),
	CONSTRAINT `promoCodes_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `userProgressEnhanced` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonId` int NOT NULL,
	`difficulty` enum('easy','medium','challenging') NOT NULL,
	`lessonStartedAt` timestamp,
	`lessonCompletedAt` timestamp,
	`totalTimeSpentSeconds` int DEFAULT 0,
	`attempts` int DEFAULT 0,
	`score` int DEFAULT 0,
	`passed` boolean DEFAULT false,
	`status` enum('not_started','in_progress','completed','abandoned') DEFAULT 'not_started',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userProgressEnhanced_id` PRIMARY KEY(`id`)
);
