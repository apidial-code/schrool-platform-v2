ALTER TABLE `enrollments` ADD `emailVerified` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `verificationToken` varchar(255);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `verifiedAt` timestamp;