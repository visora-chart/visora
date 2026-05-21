import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = dirname(fileURLToPath(import.meta.url));
const docsRoot = resolve(__dirname, "..");
const workspaceRoot = resolve(docsRoot, "../..");
const chartsSourcePath = join(
  workspaceRoot,
  "packages/react/src/charts/HighLevelCharts.tsx",
);
const docsChartsDir = join(docsRoot, "content/docs/charts");
const outputJsonPath = join(docsRoot, "src/lib/generated/chart-docgen.json");
const outputTsPath = join(docsRoot, "src/lib/generated/chart-docgen.ts");

const sourceText = readFileSync(chartsSourcePath, "utf8");
const sourceFile = ts.createSourceFile(
  chartsSourcePath,
  sourceText,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TSX,
);

const parseTypeAlias = (typeName) => {
  let rows = [];

  const visit = (node) => {
    if (ts.isTypeAliasDeclaration(node) && node.name.text === typeName) {
      if (ts.isTypeLiteralNode(node.type)) {
        rows = node.type.members
          .filter((member) => ts.isPropertySignature(member) && member.name)
          .map((member) => {
            const name = member.name.getText(sourceFile);
            const type = member.type
              ? member.type.getText(sourceFile)
              : "unknown";
            return {
              name,
              type,
              required: !member.questionToken,
              description: "",
            };
          });
      }
    }
    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
  return rows;
};

const cartesianProps = parseTypeAlias("CartesianProps");
const pieProps = parseTypeAlias("PieProps");

const kebab = (value) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/\s+/g, "-")
    .toLowerCase();

const docsSlugs = new Set(
  readdirSync(docsChartsDir)
    .filter((name) => name.endsWith(".mdx") && name !== "index.mdx")
    .map((name) => name.replace(/\.mdx$/, "")),
);

const chartEntries = [];

const classifyImplementation = (node) => {
  if (ts.isIdentifier(node)) {
    return "alias";
  }

  if (!ts.isArrowFunction(node) && !ts.isFunctionExpression(node)) {
    return "unknown";
  }

  const bodyText = node.body.getText(sourceFile);

  if (bodyText.includes("<ChartRoot") || bodyText.includes("<PieBase")) {
    return "native";
  }

  if (
    bodyText.includes("<LineChart") ||
    bodyText.includes("<BarChart") ||
    bodyText.includes("<DonutChart") ||
    bodyText.includes("<PieChart")
  ) {
    return "wrapper";
  }

  return "custom";
};

const propsTypeFor = (name) => {
  if (
    name === "PieChart" ||
    name === "DonutChart" ||
    name === "GaugeChart" ||
    name === "RadialBarChart"
  ) {
    return "PieProps";
  }
  return "CartesianProps";
};

const visitExports = (node) => {
  if (ts.isVariableStatement(node)) {
    const isExported = node.modifiers?.some(
      (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
    );
    if (!isExported) {
      return;
    }

    for (const declaration of node.declarationList.declarations) {
      if (!ts.isIdentifier(declaration.name) || !declaration.initializer) {
        continue;
      }

      const name = declaration.name.text;
      const looksLikeChart =
        /Chart$/.test(name) ||
        /Plot$/.test(name) ||
        name === "Sparkline" ||
        name === "RealtimeChart";

      if (!looksLikeChart) {
        continue;
      }

      const slug = kebab(name.replace(/Chart$/, ""));
      const docsPath = docsSlugs.has(slug) ? `/docs/charts/${slug}` : null;

      chartEntries.push({
        name,
        slug,
        implementation: classifyImplementation(declaration.initializer),
        docsPath,
        docsReady: docsPath !== null,
        propsType: propsTypeFor(name),
      });
    }
  }
  ts.forEachChild(node, visitExports);
};

visitExports(sourceFile);

chartEntries.sort((a, b) => a.name.localeCompare(b.name));

const payload = {
  generatedAt: new Date().toISOString(),
  counts: {
    totalCharts: chartEntries.length,
    docsReady: chartEntries.filter((chart) => chart.docsReady).length,
    native: chartEntries.filter((chart) => chart.implementation === "native")
      .length,
    alias: chartEntries.filter((chart) => chart.implementation === "alias")
      .length,
    wrapper: chartEntries.filter((chart) => chart.implementation === "wrapper")
      .length,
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
