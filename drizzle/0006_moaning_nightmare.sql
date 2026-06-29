ALTER TABLE `exercises` ADD `difficulty` enum('easy','medium','challenging') DEFAULT 'easy' NOT NULL;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `easyScore` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `easyTotal` int DEFAULT 10;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `easyCompleted` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `mediumScore` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `mediumTotal` int DEFAULT 10;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `mediumCompleted` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `challengingScore` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `challengingTotal` int DEFAULT 10;--> statement-breakpoint
ALTER TABLE `userProgress` ADD `challengingCompleted` int DEFAULT 0;