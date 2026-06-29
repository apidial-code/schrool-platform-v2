CREATE TABLE `achievementBadges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lessonId` int NOT NULL,
	`badgeName` varchar(255) NOT NULL,
	`badgeIcon` text,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `achievementBadges_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leaderboardStats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonsCompleted` int NOT NULL DEFAULT 0,
	`totalScore` int NOT NULL DEFAULT 0,
	`averageScore` decimal(5,2) NOT NULL DEFAULT 0,
	`badgesEarned` int NOT NULL DEFAULT 0,
	`certificatesEarned` int NOT NULL DEFAULT 0,
	`lastUpdated` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leaderboardStats_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lessonCertificates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonId` int NOT NULL,
	`certificateId` varchar(255) NOT NULL,
	`certificateUrl` text,
	`completedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lessonCertificates_id` PRIMARY KEY(`id`),
	CONSTRAINT `lessonCertificates_certificateId_unique` UNIQUE(`certificateId`)
);
--> statement-breakpoint
CREATE TABLE `userAchievementBadges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`badgeId` int NOT NULL,
	`earnedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userAchievementBadges_id` PRIMARY KEY(`id`)
);
