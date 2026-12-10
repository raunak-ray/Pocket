import { sql } from "drizzle-orm";
import { sqliteTable, integer, text, check } from "drizzle-orm/sqlite-core";

import { Categories } from "./categories";

export const Transactions = sqliteTable(
  "tbl_transactions",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),

    title: text("title").notNull(),

    categoryId: integer("category_id")
      .notNull()
      .references(() => Categories.id, {
        onDelete: "restrict",
      }),

    amount: integer("amount").notNull(),

    description: text("description"),

    createdAt: integer("created_at", {
      mode: "timestamp",
    })
      .notNull()
      .default(sql`(unixepoch())`),

    updatedAt: integer("updated_at", {
      mode: "timestamp",
    })
      .notNull()
      .default(sql`(unixepoch())`),

    isDeleted: integer("is_deleted").notNull().default(0),
  },
  (table) => [
    check("chk_transactions_amount", sql`${table.amount} > 0`),
    check("chk_transactions_deleted", sql`${table.isDeleted} IN (0, 1)`),
  ],
);

export type Transaction = typeof Transactions.$inferSelect;
