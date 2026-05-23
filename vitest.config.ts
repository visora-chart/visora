import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@visora/react": resolve(
        __dirname,
        "packages/react/src/index.ts",
      ),
      "@visora/core": resolve(__dirname, "packages/core/src/index.ts"),
      "@visora/themes": resolve(
        __dirname,
        "packages/themes/src/index.ts",
      ),
      "@visora/animations": resolve(
        __dirname,
        "packages/animations/src/index.ts",
      ),
      "@visora/hooks": resolve(
        __dirname,
        "packages/hooks/src/index.ts",
      ),
      "@visora/tokens": resolve(
        __dirname,
        "packages/tokens/src/index.ts",
      ),
      "@visora/utils": resolve(
        __dirname,
        "packages/utils/src/index.ts",
      ),
    },
  },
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
