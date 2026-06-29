CREATE TABLE `assessmentAttempts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`module` varchar(100) NOT NULL,
	`attemptNumber` int NOT NULL,
	`questionsData` text NOT NULL,
	`answersData` text NOT NULL,
	`score` int NOT NULL,
	`totalQuestions` int NOT NULL,
	`correctAnswers` int NOT NULL,
	`startedAt` timestamp NOT NULL,
	`completedAt` timestamp,
	`testingWindowStart` timestamp NOT NULL,
	`testingWindowEnd` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `assessmentAttempts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `assessmentQuestions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`module` varchar(100) NOT NULL,
	`questionText` text NOT NULL,
	`options` text NOT NULL,
	`correctAnswer` varchar(10) NOT NULL,
	`difficulty` enum('easy','medium','hard') NOT NULL,
	`bloomLevel` enum('remember','understand','apply','analyze','evaluate','create') NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `assessmentQuestions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `teacherCertifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`module` varchar(100) NOT NULL,
	`finalScore` int NOT NULL,
	`certificationLevel` enum('pass','merit','distinction') NOT NULL,
	`certificateId` varchar(50) NOT NULL,
	`attemptCount` int NOT NULL,
	`completedAt` timestamp NOT NULL,
	`expiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `teacherCertifications_id` PRIMARY KEY(`id`),
	CONSTRAINT `teacherCertifications_certificateId_unique` UNIQUE(`certificateId`)
);
--> statement-breakpoint
CREATE TABLE `teacherCompliance` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`termsAccepted` int NOT NULL DEFAULT 0,
	`privacyAccepted` int NOT NULL DEFAULT 0,
	`gdprAccepted` int NOT NULL DEFAULT 0,
	`ndaSigned` int NOT NULL DEFAULT 0,
	`termsAcceptedAt` timestamp,
	`privacyAcceptedAt` timestamp,
	`gdprAcceptedAt` timestamp,
	`ndaSignedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `teacherCompliance_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `teacherDocuments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`documentType` enum('background_check','teaching_certificate','identity_document') NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`fileUrl` text NOT NULL,
	`fileKey` text NOT NULL,
	`fileSize` int,
	`mimeType` varchar(100),
	`verificationStatus` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`verifiedBy` int,
	`verifiedAt` timestamp,
	`rejectionReason` text,
	`uploadedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `teacherDocuments_id` PRIMARY KEY(`id`)
);
