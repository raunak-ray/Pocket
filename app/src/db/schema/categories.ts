import { sql } from "drizzle-orm";
import {
  sqliteTable,
  integer,
  text,
  unique,
  check,
} from "drizzle-orm/sqlite-core";

export const Categories = sqliteTable(
  "tbl_categories",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),

    name: text("name").notNull(),

    icon: text("icon").default("badge-question-mark"),

    color: text("color").default("#eaffd0"),

    type: text("type", {
      enum: ["income", "expense"],
    }).notNull(),

    createdAt: integer("created_at", {
      mode: "timestamp",
    })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (table) => [
    unique("uqx_categories_idx").on(table.name, table.type),

    check("chk_categories_type", sql`${table.type} IN ('income', 'expense')`),
  ],
);

export const CATEGORY_TYPES = ["income", "expense"] as const;

export type CategoryTypes = (typeof CATEGORY_TYPES)[number];