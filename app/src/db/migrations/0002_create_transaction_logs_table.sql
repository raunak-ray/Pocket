CREATE TABLE `tbl_transaction_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`transaction_id` integer NOT NULL,
	`action` text NOT NULL,
	`data_before` text,
	`data_after` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`transaction_id`) REFERENCES `tbl_transactions`(`id`) ON UPDATE no action ON DELETE restrict,
	CONSTRAINT "chk_transaction_logs_action" CHECK("tbl_transaction_logs"."action" IN ('CREATE', 'UPDATE', 'DELETE'))
);
