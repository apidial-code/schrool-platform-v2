CREATE TABLE `paymentSchedules` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`frequency` enum('weekly','fortnightly','monthly') NOT NULL DEFAULT 'monthly',
	`enabled` int NOT NULL DEFAULT 1,
	`lastProcessedAt` timestamp,
	`nextProcessAt` timestamp NOT NULL,
	`emailNotifications` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `paymentSchedules_id` PRIMARY KEY(`id`)
);
