CREATE TABLE `tbl_transactions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`category_id` integer NOT NULL,
	`amount` integer NOT NULL,
	`description` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	`is_deleted` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `tbl_categories`(`id`) ON UPDATE no action ON DELETE restrict,
	CONSTRAINT "chk_transactions_amount" CHECK("tbl_transactions"."amount" > 0),
	CONSTRAINT "chk_transactions_deleted" CHECK("tbl_transactions"."is_deleted" IN (0, 1))
);
