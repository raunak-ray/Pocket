import { sql } from "drizzle-orm";
import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const Categories = sqliteTable("tbl_categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  icon: text("icon").default("badge-question-mark"),
  color: text("color").default("#eaffd0"),
  type: text("type", {
    enum: ["income", "expense"],
  })
    .notNull()
    .default("income"),

  createdAt: integer("created_at", {
    mode: "timestamp",
  })
    .notNull()
    .default(sql`(unixepoch())`),
});
