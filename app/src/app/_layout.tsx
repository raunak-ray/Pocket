import { drizzle } from "drizzle-orm/expo-sqlite";
import { migrate } from "drizzle-orm/expo-sqlite/migrator";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { Stack } from "expo-router";
import {
  SQLiteProvider,
  useSQLiteContext,
  type SQLiteDatabase,
} from "expo-sqlite";
import { Suspense } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { DATABASE_NAME } from "@/db";
import migrations from "@/db/migrations/migrations";

async function initializeDatabase(sqlite: SQLiteDatabase) {
  await sqlite.execAsync("PRAGMA journal_mode = WAL;");
  await sqlite.execAsync("PRAGMA foreign_keys = ON;");
  await migrate(drizzle(sqlite), migrations);
  console.log("Migration Completed");
}

/** Registers the on-device database with Drizzle Studio in the Expo dev tools. */
function DrizzleStudioBridge() {
  const sqlite = useSQLiteContext();

  useDrizzleStudio(sqlite);

  return null;
}

function LoadingScreen() {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" />
    </View>
  );
}

export default function RootLayout() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <SQLiteProvider
        databaseName={DATABASE_NAME}
        options={{ enableChangeListener: true }}
        onInit={initializeDatabase}
        useSuspense
      >
        <DrizzleStudioBridge />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </SQLiteProvider>
    </Suspense>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
