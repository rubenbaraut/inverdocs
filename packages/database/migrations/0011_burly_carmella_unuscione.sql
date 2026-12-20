CREATE TABLE `liability_bonifications` (
	`id` text PRIMARY KEY NOT NULL,
	`liability_id` text NOT NULL,
	`label` text NOT NULL,
	`discount_basis_points` integer NOT NULL,
	`active` integer DEFAULT true NOT NULL,
	`notes` text,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`liability_id`) REFERENCES `liabilities`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `liability_bonifications_liability_id_idx` ON `liability_bonifications` (`liability_id`);--> statement-breakpoint
ALTER TABLE `liabilities` ADD `tracking_mode` text DEFAULT 'manual' NOT NULL;--> statement-breakpoint
ALTER TABLE `liabilities` ADD `bank` text;--> statement-breakpoint
ALTER TABLE `liabilities` ADD `interest_rate_type` text;--> statement-breakpoint
ALTER TABLE `liabilities` ADD `interest_rate_basis_points` integer;--> statement-breakpoint
ALTER TABLE `liabilities` ADD `reference_index_name` text;--> statement-breakpoint
ALTER TABLE `liabilities` ADD `spread_basis_points` integer;--> statement-breakpoint
ALTER TABLE `liabilities` ADD `original_amount_cents` integer;--> statement-breakpoint
ALTER TABLE `liabilities` ADD `term_years` integer;--> statement-breakpoint
ALTER TABLE `liabilities` ADD `start_date` text;