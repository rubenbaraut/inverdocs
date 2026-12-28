CREATE TABLE `insurance_policies` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`asset_id` text,
	`liability_id` text,
	`name` text NOT NULL,
	`insurer` text,
	`policy_number` text,
	`premium_cents` integer NOT NULL,
	`payment_frequency` text DEFAULT 'yearly' NOT NULL,
	`start_date` text,
	`renewal_date` text NOT NULL,
	`auto_renews` integer DEFAULT true NOT NULL,
	`notes` text,
	`archived_at` integer,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`asset_id`) REFERENCES `assets`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`liability_id`) REFERENCES `liabilities`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `insurance_policies_user_id_idx` ON `insurance_policies` (`user_id`);--> statement-breakpoint
CREATE INDEX `insurance_policies_asset_id_idx` ON `insurance_policies` (`asset_id`);--> statement-breakpoint
ALTER TABLE `assets` ADD `property_is_rented` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_rental_type` text;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_rent_amount_cents` integer;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_rent_collection_day` integer;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_rental_contract_date` text;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_rental_renewal_months` integer;