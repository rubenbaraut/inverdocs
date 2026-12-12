CREATE TABLE `asset_valuations` (
	`id` text PRIMARY KEY NOT NULL,
	`asset_id` text NOT NULL,
	`value_cents` integer NOT NULL,
	`as_of_date` text NOT NULL,
	`source` text DEFAULT 'manual' NOT NULL,
	`note` text,
	`entered_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`asset_id`) REFERENCES `assets`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `asset_valuations_asset_id_idx` ON `asset_valuations` (`asset_id`);--> statement-breakpoint
CREATE INDEX `asset_valuations_as_of_idx` ON `asset_valuations` (`asset_id`,`as_of_date`);--> statement-breakpoint
CREATE TABLE `assets` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`ownership_permille` integer DEFAULT 1000 NOT NULL,
	`notes` text,
	`archived_at` integer,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `assets_user_id_idx` ON `assets` (`user_id`);--> statement-breakpoint
CREATE TABLE `dashboard_preferences` (
	`user_id` text PRIMARY KEY NOT NULL,
	`privacy_mode` integer DEFAULT false NOT NULL,
	`widgets_json` text,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `liabilities` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`ownership_permille` integer DEFAULT 1000 NOT NULL,
	`linked_asset_id` text,
	`notes` text,
	`archived_at` integer,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`linked_asset_id`) REFERENCES `assets`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `liabilities_user_id_idx` ON `liabilities` (`user_id`);--> statement-breakpoint
CREATE TABLE `liability_valuations` (
	`id` text PRIMARY KEY NOT NULL,
	`liability_id` text NOT NULL,
	`value_cents` integer NOT NULL,
	`as_of_date` text NOT NULL,
	`source` text DEFAULT 'manual' NOT NULL,
	`note` text,
	`entered_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`liability_id`) REFERENCES `liabilities`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `liability_valuations_liability_id_idx` ON `liability_valuations` (`liability_id`);--> statement-breakpoint
CREATE INDEX `liability_valuations_as_of_idx` ON `liability_valuations` (`liability_id`,`as_of_date`);--> statement-breakpoint
CREATE TABLE `movements` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`type` text NOT NULL,
	`date` text NOT NULL,
	`amount_cents` integer NOT NULL,
	`asset_id` text,
	`liability_id` text,
	`transfer_to_asset_id` text,
	`principal_cents` integer,
	`interest_cents` integer,
	`category` text,
	`note` text,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`asset_id`) REFERENCES `assets`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`liability_id`) REFERENCES `liabilities`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`transfer_to_asset_id`) REFERENCES `assets`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `movements_user_id_idx` ON `movements` (`user_id`);--> statement-breakpoint
CREATE INDEX `movements_date_idx` ON `movements` (`user_id`,`date`);