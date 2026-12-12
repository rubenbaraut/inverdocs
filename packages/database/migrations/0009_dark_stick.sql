CREATE TABLE `collaborator_agreements` (
	`id` text PRIMARY KEY NOT NULL,
	`collaborator_id` text NOT NULL,
	`type` text NOT NULL,
	`amount_cents` integer,
	`percentage_permille` integer,
	`valid_from` text NOT NULL,
	`valid_until` text,
	`conditions` text,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`collaborator_id`) REFERENCES `collaborators`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `collaborator_agreements_collaborator_id_idx` ON `collaborator_agreements` (`collaborator_id`);--> statement-breakpoint
CREATE TABLE `collaborator_attribution_codes` (
	`id` text PRIMARY KEY NOT NULL,
	`collaborator_id` text NOT NULL,
	`code` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`collaborator_id`) REFERENCES `collaborators`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `collaborator_attribution_codes_code_unique` ON `collaborator_attribution_codes` (`code`);--> statement-breakpoint
CREATE TABLE `collaborator_requests` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`collaborator_id` text NOT NULL,
	`asset_id` text,
	`liability_id` text,
	`shared_fields_json` text NOT NULL,
	`purpose` text NOT NULL,
	`status` text DEFAULT 'solicitado' NOT NULL,
	`commission_cents` integer,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`collaborator_id`) REFERENCES `collaborators`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`asset_id`) REFERENCES `assets`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`liability_id`) REFERENCES `liabilities`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `collaborator_requests_user_id_idx` ON `collaborator_requests` (`user_id`);--> statement-breakpoint
CREATE INDEX `collaborator_requests_collaborator_id_idx` ON `collaborator_requests` (`collaborator_id`);--> statement-breakpoint
CREATE TABLE `collaborator_rules` (
	`id` text PRIMARY KEY NOT NULL,
	`collaborator_id` text NOT NULL,
	`asset_type` text,
	`liability_type` text,
	`hidden` integer DEFAULT false NOT NULL,
	`display_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	FOREIGN KEY (`collaborator_id`) REFERENCES `collaborators`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `collaborator_rules_collaborator_id_idx` ON `collaborator_rules` (`collaborator_id`);--> statement-breakpoint
CREATE TABLE `collaborators` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`country_coverage_json` text DEFAULT '["ES"]' NOT NULL,
	`region_coverage_json` text,
	`active` integer DEFAULT false NOT NULL,
	`notes` text,
	`created_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch('subsec') * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `collaborators_category_idx` ON `collaborators` (`category`);--> statement-breakpoint
ALTER TABLE `users` ADD `referred_by_collaborator_code` text;