ALTER TABLE `exercises` MODIFY COLUMN `solutionVideoId` varchar(512);--> statement-breakpoint
ALTER TABLE `exercises` ADD `options` text;--> statement-breakpoint
ALTER TABLE `exercises` ADD `imageUrl` text;