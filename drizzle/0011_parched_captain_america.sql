CREATE TABLE `impersonationLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`adminId` int NOT NULL,
	`adminName` varchar(255) NOT NULL,
	`targetUserId` int NOT NULL,
	`targetUserName` varchar(255) NOT NULL,
	`targetUserRole` enum('student','parent','teacher','admin') NOT NULL,
	`startedAt` timestamp NOT NULL DEFAULT (now()),
	`endedAt` timestamp,
	`durationSeconds` int,
	`ipAddress` varchar(45),
	`userAgent` text,
	`reason` text,
	CONSTRAINT `impersonationLogs_id` PRIMARY KEY(`id`)
);
