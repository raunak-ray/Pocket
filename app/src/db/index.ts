import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext, type SQLiteDatabase } from "expo-sqlite";
import { useMemo } from "react";

import * as schema from "./schema";

export const DATABASE_NAME = "expense-tracker.db";

export function createDb(sqlite: SQLiteDatabase) {
  return drizzle(sqlite, { schema });
}

export type Db = ReturnType<typeof createDb>;

/**
 * Returns the Drizzle client for the database opened by the nearest
 * `<SQLiteProvider>`. Must be called from a component rendered inside it.
 */
export function useDb() {
  const sqlite = useSQLiteContext();

  return useMemo(() => createDb(sqlite), [sqlite]);
}
