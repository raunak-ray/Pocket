CREATE TABLE `tbl_categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`icon` text DEFAULT 'badge-question-mark',
	`color` text DEFAULT '#eaffd0',
	`type` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	CONSTRAINT "chk_categories_type" CHECK("tbl_categories"."type" IN ('income', 'expense'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `uqx_categories_idx` ON `tbl_categories` (`name`,`type`);