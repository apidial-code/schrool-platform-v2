CREATE TABLE `importantNotes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`category` enum('methodology','study_tips','quick_reference') NOT NULL,
	`title` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`fileUrl` text,
	`fileKey` text,
	`orderIndex` int NOT NULL DEFAULT 0,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `importantNotes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `studentQuestions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentId` int NOT NULL,
	`lessonId` int,
	`subject` varchar(255) NOT NULL,
	`questionText` text NOT NULL,
	`status` enum('pending','answered','archived') NOT NULL DEFAULT 'pending',
	`teacherId` int,
	`responseText` text,
	`respondedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `studentQuestions_id` PRIMARY KEY(`id`)
);
