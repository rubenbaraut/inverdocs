CREATE TABLE `calendar_occurrences` (
	`id` text PRIMARY KEY NOT NULL,
	`series_id` text NOT NULL,
	`user_id` text NOT NULL,
	`date` text NOT NULL,
	`original_date` text NOT NULL,
	`amount_cents` integer,
	`status` text DEFAULT 'previsto' NOT NULL,
	`is_exception` integer DEFAULT false NOT NULL,
	`movement_id` text,
	`note` text,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`series_id`) REFERENCES `calendar_series`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`movement_id`) REFERENCES `movements`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `calendar_occurrences_user_id_idx` ON `calendar_occurrences` (`user_id`);--> statement-breakpoint
CREATE INDEX `calendar_occurrences_date_idx` ON `calendar_occurrences` (`user_id`,`date`);--> statement-breakpoint
CREATE INDEX `calendar_occurrences_series_id_idx` ON `calendar_occurrences` (`series_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `calendar_occurrences_movement_id_unique` ON `calendar_occurrences` (`movement_id`);--> statement-breakpoint
CREATE TABLE `calendar_preferences` (
	`user_id` text PRIMARY KEY NOT NULL,
	`timezone` text DEFAULT 'Europe/Madrid' NOT NULL,
	`reminder_days_before` integer DEFAULT 3 NOT NULL,
	`email_reminders_enabled` integer DEFAULT true NOT NULL,
	`weekly_summary_enabled` integer DEFAULT false NOT NULL,
	`monthly_summary_enabled` integer DEFAULT true NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `calendar_reminder_log` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`kind` text NOT NULL,
	`occurrence_id` text,
	`scheduled_for` text NOT NULL,
	`status` text DEFAULT 'sent' NOT NULL,
	`attempts` integer DEFAULT 1 NOT NULL,
	`sent_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`occurrence_id`) REFERENCES `calendar_occurrences`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `calendar_reminder_log_user_id_idx` ON `calendar_reminder_log` (`user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `calendar_reminder_log_dedup_unique` ON `calendar_reminder_log` (`user_id`,`kind`,`occurrence_id`,`scheduled_for`);--> statement-breakpoint
CREATE TABLE `calendar_series` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`title` text NOT NULL,
	`category` text NOT NULL,
	`asset_id` text,
	`liability_id` text,
	`amount_cents` integer,
	`cashflow_kind` text DEFAULT 'expense' NOT NULL,
	`amount_certain` integer DEFAULT true NOT NULL,
	`date_certain` integer DEFAULT true NOT NULL,
	`start_date` text NOT NULL,
	`freq` text DEFAULT 'none' NOT NULL,
	`interval_count` integer DEFAULT 1 NOT NULL,
	`end_mode` text DEFAULT 'never' NOT NULL,
	`end_count` integer,
	`end_until` text,
	`source` text DEFAULT 'manual' NOT NULL,
	`template_key` text,
	`notes` text,
	`archived_at` integer,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`asset_id`) REFERENCES `assets`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`liability_id`) REFERENCES `liabilities`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `calendar_series_user_id_idx` ON `calendar_series` (`user_id`);