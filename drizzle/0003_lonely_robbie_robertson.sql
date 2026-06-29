ALTER TABLE `teacherProfiles` MODIFY COLUMN `status` enum('pending','approved','rejected','suspended') NOT NULL DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `teacherAvailability` ADD `timezone` varchar(100) NOT NULL;--> statement-breakpoint
ALTER TABLE `teacherProfiles` ADD `approvedBy` int;--> statement-breakpoint
ALTER TABLE `teacherProfiles` ADD `isActive` int DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE `teacherProfiles` ADD `experience` text;