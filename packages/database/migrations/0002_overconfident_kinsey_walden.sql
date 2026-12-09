CREATE TABLE `playground_cases` (
	`id` text PRIMARY KEY NOT NULL,
	`owner_token_hash` text NOT NULL,
	`client_token_hash` text NOT NULL,
	`template` text NOT NULL,
	`title` text NOT NULL,
	`locale` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`expires_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `playground_cases_owner_token_hash_unique` ON `playground_cases` (`owner_token_hash`);--> statement-breakpoint
CREATE UNIQUE INDEX `playground_cases_client_token_hash_unique` ON `playground_cases` (`client_token_hash`);--> statement-breakpoint
CREATE TABLE `playground_documents` (
	`id` text PRIMARY KEY NOT NULL,
	`case_id` text NOT NULL,
	`label` text NOT NULL,
	`required` integer DEFAULT true NOT NULL,
	`position` integer DEFAULT 0 NOT NULL,
	`sample_file_id` text,
	`status` text DEFAULT 'pending' NOT NULL,
	`rejection_reason` text,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`case_id`) REFERENCES `playground_cases`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `playground_documents_case_id_idx` ON `playground_documents` (`case_id`);