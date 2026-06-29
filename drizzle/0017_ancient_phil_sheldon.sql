ALTER TABLE `enrollments` ADD `paymentType` enum('upfront','payment_plan') NOT NULL;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `depositAmount` decimal(10,2);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `monthlyAmount` decimal(10,2);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `installmentsTotal` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `installmentsPaid` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `enrollments` ADD `stripeCustomerId` varchar(255);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `stripeSubscriptionId` varchar(255);--> statement-breakpoint
ALTER TABLE `enrollments` ADD `stripePaymentIntentId` varchar(255);