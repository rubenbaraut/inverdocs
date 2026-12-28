ALTER TABLE `assets` ADD `purchase_price_cents` integer;--> statement-breakpoint
ALTER TABLE `assets` ADD `purchase_date` text;--> statement-breakpoint
ALTER TABLE `assets` ADD `estimated_value_cents` integer;--> statement-breakpoint
ALTER TABLE `assets` ADD `estimated_value_date` text;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_purchase_tax_cents` integer;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_agency_fee_cents` integer;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_mortgage_fees_cents` integer;--> statement-breakpoint
ALTER TABLE `assets` ADD `property_furniture_cents` integer;