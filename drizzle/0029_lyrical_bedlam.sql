CREATE TABLE `smsLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`phoneNumber` varchar(20) NOT NULL,
	`message` text NOT NULL,
	`templateType` varchar(100),
	`status` varchar(50) NOT NULL DEFAULT 'pending',
	`externalMessageId` varchar(255),
	`sentAt` timestamp,
	`deliveredAt` timestamp,
	`failureReason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `smsLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `smsPreferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`phoneNumber` varchar(20) NOT NULL,
	`enrollmentAlerts` boolean NOT NULL DEFAULT true,
	`sessionReminders` boolean NOT NULL DEFAULT true,
	`progressUpdates` boolean NOT NULL DEFAULT true,
	`paymentReminders` boolean NOT NULL DEFAULT true,
	`marketingMessages` boolean NOT NULL DEFAULT false,
	`optOutAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `smsPreferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `smsPreferences_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `smsTemplates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`templateType` varchar(100) NOT NULL,
	`templateName` varchar(255) NOT NULL,
	`messageBody` text NOT NULL,
	`variables` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `smsTemplates_id` PRIMARY KEY(`id`),
	CONSTRAINT `smsTemplates_templateType_unique` UNIQUE(`templateType`)
);
