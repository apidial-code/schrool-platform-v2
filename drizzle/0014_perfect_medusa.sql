CREATE TABLE `teacherAchievements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`achievementType` varchar(100) NOT NULL,
	`badgeTier` enum('bronze','silver','gold','platinum') NOT NULL,
	`monthYear` varchar(7),
	`sessionsCount` int,
	`averageRating` decimal(3,2),
	`bonusAmount` decimal(10,2),
	`earnedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `teacherAchievements_id` PRIMARY KEY(`id`)
);
