ALTER TABLE `enrollments` MODIFY COLUMN `userId` int;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `studentName` varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `studentAge` int NOT NULL;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `studentGrade` varchar(50) NOT NULL;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `parentName` varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `parentEmail` varchar(320) NOT NULL;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `parentPhone` varchar(50) NOT NULL;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `addressStreet` varchar(500);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `addressCity` varchar(100);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `addressState` varchar(100);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `addressPostcode` varchar(20);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `diagnosticTestScore` int;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `suggestedEnrollmentDate` date;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `termsAccepted` boolean DEFAULT false NOT NULL;