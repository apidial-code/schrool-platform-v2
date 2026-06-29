CREATE TABLE `teacherBankAccounts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`accountName` varchar(255) NOT NULL,
	`bsb` varchar(10) NOT NULL,
	`accountNumber` varchar(20) NOT NULL,
	`bankName` varchar(255) NOT NULL,
	`verified` int NOT NULL DEFAULT 0,
	`verifiedAt` timestamp,
	`verifiedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `teacherBankAccounts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `teacherPayments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`periodStart` timestamp NOT NULL,
	`periodEnd` timestamp NOT NULL,
	`totalSessions` int NOT NULL,
	`ratePerSession` decimal(10,2) NOT NULL DEFAULT '30.00',
	`totalAmount` decimal(10,2) NOT NULL,
	`status` enum('pending','approved','paid','failed') NOT NULL DEFAULT 'pending',
	`approvedBy` int,
	`approvedAt` timestamp,
	`paidAt` timestamp,
	`paymentMethod` varchar(100),
	`paymentReference` varchar(255),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `teacherPayments_id` PRIMARY KEY(`id`)
);
