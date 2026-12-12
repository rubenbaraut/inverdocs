CREATE TABLE `ai_assistant_proposals` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`operation_type` text NOT NULL,
	`operation_payload_json` text,
	`answer_text` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`applied_movement_id` text,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`expires_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`applied_movement_id`) REFERENCES `movements`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `ai_assistant_proposals_user_id_idx` ON `ai_assistant_proposals` (`user_id`);--> statement-breakpoint
CREATE TABLE `ai_settings` (
	`id` text PRIMARY KEY DEFAULT 'global' NOT NULL,
	`enabled` integer DEFAULT false NOT NULL,
	`extraction_enabled` integer DEFAULT false NOT NULL,
	`assistant_enabled` integer DEFAULT false NOT NULL,
	`provider` text DEFAULT 'mock' NOT NULL,
	`monthly_budget_cents` integer DEFAULT 0 NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `ai_usage_log` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`feature` text NOT NULL,
	`estimated_cost_cents` integer NOT NULL,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `ai_usage_log_created_at_idx` ON `ai_usage_log` (`created_at`);--> statement-breakpoint
CREATE TABLE `document_extractions` (
	`id` text PRIMARY KEY NOT NULL,
	`document_id` text NOT NULL,
	`user_id` text NOT NULL,
	`status` text DEFAULT 'pending_review' NOT NULL,
	`confidence_permille` integer NOT NULL,
	`evidence_json` text NOT NULL,
	`proposed_fields_json` text NOT NULL,
	`content_hash` text NOT NULL,
	`applied_movement_id` text,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`reviewed_at` integer,
	FOREIGN KEY (`document_id`) REFERENCES `documents`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`applied_movement_id`) REFERENCES `movements`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `document_extractions_document_id_idx` ON `document_extractions` (`document_id`);--> statement-breakpoint
CREATE INDEX `document_extractions_content_hash_idx` ON `document_extractions` (`content_hash`);