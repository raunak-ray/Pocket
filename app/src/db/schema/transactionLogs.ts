import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, check } from "drizzle-orm/sqlite-core";

import { Transactions } from "./transactions";

export const TransactionLogs = sqliteTable(
  "tbl_transaction_logs",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),

    transactionId: integer("transaction_id")
      .notNull()
      .references(() => Transactions.id, {
        onDelete: "restrict",
      }),

    action: text("action", {
      enum: ["CREATE", "UPDATE", "DELETE"],
    }).notNull(),

    dataBefore: text("data_before", { mode: "json" }),

    dataAfter: text("data_after", { mode: "json" }),

    createdAt: integer("created_at", {
      mode: "timestamp",
    })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (table) => [
    check(
      "chk_transaction_logs_action",
      sql`${table.action} IN ('CREATE', 'UPDATE', 'DELETE')`,
    ),
  ],
);
