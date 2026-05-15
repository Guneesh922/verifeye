CREATE TABLE `analyses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`imageUrl` text NOT NULL,
	`status` enum('verified','fake','uncertain','pending') NOT NULL DEFAULT 'pending',
	`confidence` int NOT NULL,
	`summary` text,
	`redFlags` text,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `analyses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `community_reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`imageUrl` text NOT NULL,
	`reason` text NOT NULL,
	`category` enum('conflict','scam','fake-news','other') NOT NULL DEFAULT 'other',
	`status` enum('pending','reviewed','approved','rejected') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `community_reports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `trending_fakes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`imageUrl` text NOT NULL,
	`sourceUrl` text,
	`category` enum('conflict','scam','fake-news','other') NOT NULL DEFAULT 'other',
	`timesShared` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `trending_fakes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `analyses` ADD CONSTRAINT `analyses_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `community_reports` ADD CONSTRAINT `community_reports_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;