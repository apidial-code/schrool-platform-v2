CREATE TABLE `diagnosticTestResults` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`studentName` varchar(255) NOT NULL,
	`parentName` varchar(255) NOT NULL,
	`testScore` int NOT NULL,
	`performanceTier` int NOT NULL,
	`weakTopics` text,
	`answersData` text,
	`completedAt` timestamp NOT NULL DEFAULT (now()),
	`emailSequenceTriggered` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `diagnosticTestResults_id` PRIMARY KEY(`id`)
);
