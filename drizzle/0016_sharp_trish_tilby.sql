CREATE TABLE `parentNotifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`parentId` int NOT NULL,
	`studentId` int NOT NULL,
	`studentName` varchar(255) NOT NULL,
	`notificationType` varchar(100) NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text NOT NULL,
	`priority` enum('low','medium','high') NOT NULL DEFAULT 'medium',
	`sentViaEmail` int NOT NULL DEFAULT 0,
	`sentViaSms` int NOT NULL DEFAULT 0,
	`emailSentAt` timestamp,
	`smsSentAt` timestamp,
	`read` int NOT NULL DEFAULT 0,
	`readAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `parentNotifications_id` PRIMARY KEY(`id`)
);
