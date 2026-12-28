CREATE TABLE `reminder_templates` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`scope` text NOT NULL,
	`scope_value` text NOT NULL,
	`event_type` text NOT NULL,
	`label` text NOT NULL,
	`lead_days` integer NOT NULL,
	`active` integer DEFAULT true NOT NULL,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `reminder_templates_user_id_idx` ON `reminder_templates` (`user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `reminder_templates_unique` ON `reminder_templates` (`user_id`,`scope`,`scope_value`,`event_type`);--> statement-breakpoint
ALTER TABLE `assets` ADD `property_ibi_payment_date` text;--> statement-breakpoint
ALTER TABLE `calendar_series` ADD `reminder_lead_days` integer;--> statement-breakpoint
ALTER TABLE `insurance_policies` ADD `category` text;