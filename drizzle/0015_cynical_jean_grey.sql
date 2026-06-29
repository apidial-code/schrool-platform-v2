CREATE TABLE `studentBadges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentId` int NOT NULL,
	`badgeType` varchar(100) NOT NULL,
	`badgeTier` enum('bronze','silver','gold','platinum') NOT NULL,
	`category` varchar(50) NOT NULL,
	`milestone` int NOT NULL,
	`earnedAt` timestamp NOT NULL DEFAULT (now()),
	`notified` int NOT NULL DEFAULT 0,
	CONSTRAINT `studentBadges_id` PRIMARY KEY(`id`)
);
