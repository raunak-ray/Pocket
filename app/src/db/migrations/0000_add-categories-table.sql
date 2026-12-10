CREATE TABLE `tbl_categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`icon` text DEFAULT 'badge-question-mark',
	`color` text DEFAULT '#eaffd0',
	`type` text DEFAULT 'income' NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL
);
