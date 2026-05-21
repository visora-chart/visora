import { createMDX } from "fumadocs-mdx/next";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const withMDX = createMDX();
const __dirname = dirname(fileURLToPath(import.meta.url));

const srcAlias = {
  "@visora/react": resolve(__dirname, "../../packages/react/src/index.ts"),
  "@visora/core": resolve(__dirname, "../../packages/core/src/index.ts"),
  "@visora/themes": resolve(__dirname, "../../packages/themes/src/index.ts"),
  "@visora/animations": resolve(
    __dirname,
    "../../packages/animations/src/index.ts",
  ),
  "@visora/hooks": resolve(__dirname, "../../packages/hooks/src/index.ts"),
  "@visora/tokens": resolve(__dirname, "../../packages/tokens/src/index.ts"),
  "@visora/utils": resolve(__dirname, "../../packages/utils/src/index.ts"),
};

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  transpilePackages: [
    "@visora/react",
    "@visora/core",
    "@visora/themes",
    "@visora/animations",
    "@visora/hooks",
    "@visora/tokens",
    "@visora/utils",
  ],
  webpack: (webpackConfig) => {
    webpackConfig.resolve.alias = {
      ...(webpackConfig.resolve.alias ?? {}),
      ...srcAlias,
    };
    return webpackConfig;
  },
};

export default withMDX(config);
