CREATE TABLE `tbl_transactions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`text` text NOT NULL,
	`category_id` integer NOT NULL,
	`type` text DEFAULT 'income',
	`amount` integer DEFAULT 0,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `tbl_categories`(`id`) ON UPDATE no action ON DELETE no action
);
