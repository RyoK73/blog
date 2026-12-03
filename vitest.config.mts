import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true, // Enables it, expect and describe without imports, and cleans up rendered components automatically.
    setupFiles: "./src/setupTests.ts",
    env: {
      DEBUG_PRINT_LIMIT: "100",
    },
    reporters: ["verbose"],
  },
  resolve: { tsconfigPaths: true }, // Resolves the path aliases defined in tsconfig.json.
});
