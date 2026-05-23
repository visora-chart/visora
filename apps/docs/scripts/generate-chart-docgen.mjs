import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const docsRoot = resolve(__dirname, "..");
const workspaceRoot = resolve(docsRoot, "../..");

const componentsDir = join(docsRoot, "content/docs/components");
const examplesDir = join(docsRoot, "content/docs/examples");
const outputJsonPath = join(docsRoot, "src/lib/generated/chart-docgen.json");
const outputTsPath = join(docsRoot, "src/lib/generated/chart-docgen.ts");

const componentSlugs = new Set(
  readdirSync(componentsDir)
    .filter((name) => name.endsWith(".mdx") && name !== "meta.json")
    .map((name) => name.replace(/\.mdx$/, "")),
);

const exampleSlugs = new Set(
  readdirSync(examplesDir)
    .filter((name) => name.endsWith(".mdx") && name !== "meta.json")
    .map((name) => name.replace(/\.mdx$/, "")),
);

const kebab = (value) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/\s+/g, "-")
    .toLowerCase();

const chartEntries = [];
const seen = new Set();

for (const slug of componentSlugs) {
  chartEntries.push({
    name: `${slug.charAt(0).toUpperCase() + slug.slice(1)}`,
    slug,
    implementation: "custom",
    docsPath: `/docs/components/${slug}`,
    docsReady: true,
    propsType: slug === "pie" || slug === "donut" || slug === "radial-bar" || slug === "gauge" ? "PieProps" : "CartesianProps",
  });
}

for (const slug of exampleSlugs) {
  chartEntries.push({
    name: `${slug.charAt(0).toUpperCase() + slug.slice(1)}`,
    slug,
    implementation: "custom",
    docsPath: `/docs/examples/${slug}`,
    docsReady: true,
    propsType: "CartesianProps",
  });
}

chartEntries.sort((a, b) => a.slug.localeCompare(b.slug));

const cartesianProps = [
  { name: "data", type: "readonly T[]", required: true, description: "Chart data array" },
  { name: "xKey", type: "Extract<keyof T, string>", required: false, description: "Key for x-axis values" },
  { name: "yKey", type: "Extract<keyof T, string>", required: false, description: "Key for y-axis values" },
  { name: "width", type: "number", required: false, description: "Chart width in px" },
  { name: "height", type: "number", required: false, description: "Chart height in px" },
  { name: "margin", type: "Partial<CartesianMargin>", required: false, description: "Chart margin" },
  { name: "className", type: "string", required: false, description: "CSS class name" },
  { name: "ariaLabel", type: "string", required: false, description: "Accessible label" },
  { name: "color", type: "string", required: false, description: "Accent color" },
  { name: "theme", type: "VisoraTheme", required: false, description: "Custom theme" },
  { name: "children", type: "ReactNode", required: false, description: "Child elements" },
];

const pieProps = [
  { name: "data", type: "readonly PieChartDatum[]", required: true, description: "Pie chart data" },
  { name: "width", type: "number", required: false, description: "Chart width in px" },
  { name: "height", type: "number", required: false, description: "Chart height in px" },
  { name: "valueKey", type: "string", required: true, description: "Key for slice values" },
  { name: "labelKey", type: "string", required: false, description: "Key for slice labels" },
  { name: "colors", type: "string[]", required: false, description: "Slice color palette" },
  { name: "ariaLabel", type: "string", required: false, description: "Accessible label" },
  { name: "color", type: "string", required: false, description: "Accent color" },
  { name: "theme", type: "VisoraTheme", required: false, description: "Custom theme" },
];

const payload = {
  generatedAt: new Date().toISOString(),
  counts: {
    totalCharts: chartEntries.length,
    docsReady: chartEntries.filter((chart) => chart.docsReady).length,
    native: 0,
    alias: 0,
    wrapper: 0,
  },
  propsByType: {
    CartesianProps: cartesianProps,
    PieProps: pieProps,
  },
  charts: chartEntries,
};

const serialized = JSON.stringify(payload, null, 2);

writeFileSync(outputJsonPath, `${serialized}\n`, "utf8");

const typedModule = `import type { ChartDocgenPayload } from "../chart-docgen-schema";

export const chartDocgen: ChartDocgenPayload = ${serialized};

export default chartDocgen;
`;

writeFileSync(outputTsPath, typedModule, "utf8");
console.log(`Generated chart docgen JSON: ${outputJsonPath}`);
console.log(`Generated chart docgen TS: ${outputTsPath}`);
