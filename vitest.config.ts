import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: [
      "packages/**/src/__tests__/**/*.test.ts",
      "packages/**/src/__tests__/**/*.test.tsx",
    ],
    environmentMatchGlobs: [["**/*.test.tsx", "jsdom"]],
    coverage: {
      reporter: ["text", "html"],
      reportsDirectory: "coverage",
    },
  },
});
