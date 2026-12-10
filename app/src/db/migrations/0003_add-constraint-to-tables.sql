PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_tbl_transactions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`category_id` integer NOT NULL,
	`amount` integer NOT NULL,
	`description` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	`is_deleted` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `tbl_categories`(`id`) ON UPDATE no action ON DELETE restrict,
	CONSTRAINT "chk_transactions_amount" CHECK("__new_tbl_transactions"."amount" > 0),
	CONSTRAINT "chk_transactions_deleted" CHECK("__new_tbl_transactions"."is_deleted" IN (0, 1))
);
--> statement-breakpoint
INSERT INTO `__new_tbl_transactions`("id", "title", "category_id", "amount", "description", "created_at", "updated_at", "is_deleted") SELECT "id", "title", "category_id", "amount", "description", "created_at", "updated_at", "is_deleted" FROM `tbl_transactions`;--> statement-breakpoint
DROP TABLE `tbl_transactions`;--> statement-breakpoint
ALTER TABLE `__new_tbl_transactions` RENAME TO `tbl_transactions`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_tbl_transaction_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`transaction_id` integer NOT NULL,
	`action` text NOT NULL,
	`data_before` text,
	`data_after` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`transaction_id`) REFERENCES `tbl_transactions`(`id`) ON UPDATE no action ON DELETE restrict,
	CONSTRAINT "chk_transaction_logs_action" CHECK("__new_tbl_transaction_logs"."action" IN ('CREATE', 'UPDATE', 'DELETE'))
);
--> statement-breakpoint
INSERT INTO `__new_tbl_transaction_logs`("id", "transaction_id", "action", "data_before", "data_after", "created_at") SELECT "id", "transaction_id", "action", "data_before", "data_after", "created_at" FROM `tbl_transaction_logs`;--> statement-breakpoint
DROP TABLE `tbl_transaction_logs`;--> statement-breakpoint
ALTER TABLE `__new_tbl_transaction_logs` RENAME TO `tbl_transaction_logs`;--> statement-breakpoint
CREATE TABLE `__new_tbl_categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`icon` text DEFAULT 'badge-question-mark',
	`color` text DEFAULT '#eaffd0',
	`type` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	CONSTRAINT "chk_categories_type" CHECK("__new_tbl_categories"."type" IN ('income', 'expense'))
);
--> statement-breakpoint
INSERT INTO `__new_tbl_categories`("id", "name", "icon", "color", "type", "created_at") SELECT "id", "name", "icon", "color", "type", "created_at" FROM `tbl_categories`;--> statement-breakpoint
DROP TABLE `tbl_categories`;--> statement-breakpoint
ALTER TABLE `__new_tbl_categories` RENAME TO `tbl_categories`;--> statement-breakpoint
CREATE UNIQUE INDEX `uqx_categories_idx` ON `tbl_categories` (`name`,`type`);