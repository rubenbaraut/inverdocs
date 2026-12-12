ALTER TABLE `movements` ADD `import_hash` text;--> statement-breakpoint
CREATE INDEX `movements_import_hash_idx` ON `movements` (`user_id`,`import_hash`);