CREATE TABLE `tbl_transaction_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`transaction_id` integer,
	`action` text DEFAULT 'CREATE',
	`data_before` text,
	`data_after` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`transaction_id`) REFERENCES `tbl_transactions`(`id`) ON UPDATE no action ON DELETE no action
);
