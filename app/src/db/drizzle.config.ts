import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema/index.ts",
  out: "./src/db/migarations",
  dialect: "sqlite",
  driver: "expo",
  verbose: true,
});
