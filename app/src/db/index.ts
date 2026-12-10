import { openDatabaseSync } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";

export const sqlite = openDatabaseSync("expense-tracker.db", {
  enableChangeListener: true,
});

sqlite.execSync("PRAGMA foreign_keys = ON;");

export const db = drizzle(sqlite);
