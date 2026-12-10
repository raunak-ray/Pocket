import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { Categories } from "./categories";
import { sql } from "drizzle-orm";

export const Transactions = sqliteTable("tbl_transactions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("text").notNull(),
  category_id: integer("category_id")
    .references(() => Categories.id)
    .notNull(),
  type: text("type", { enum: ["expense", "income"] }).default("income"),
  amount: integer("amount", { mode: "number" }).default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});
