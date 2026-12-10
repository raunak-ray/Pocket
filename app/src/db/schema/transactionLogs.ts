import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { Transactions } from "./transactions";
import { sql } from "drizzle-orm";

export const TransactionLogs = sqliteTable("tbl_transaction_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  transaction_id: integer("transaction_id").references(() => Transactions.id),
  action: text("action", { enum: ["CREATE", "UPDATE", "DELETE"] }).default(
    "CREATE",
  ),
  data_before: text("data_before", { mode: "json" }),
  data_after: text("data_after", { mode: "json" }),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});
