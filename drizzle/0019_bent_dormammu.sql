ALTER TABLE `emailQueue` ADD `subject` varchar(500) NOT NULL;--> statement-breakpoint
ALTER TABLE `emailQueue` ADD `bodyHtml` text NOT NULL;--> statement-breakpoint
ALTER TABLE `emailQueue` ADD `bodyText` text NOT NULL;--> statement-breakpoint
ALTER TABLE `emailQueue` ADD `metadata` text;--> statement-breakpoint
ALTER TABLE `emailQueue` ADD `attempts` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `emailQueue` ADD `lastError` text;--> statement-breakpoint
ALTER TABLE `emailQueue` DROP COLUMN `errorMessage`;