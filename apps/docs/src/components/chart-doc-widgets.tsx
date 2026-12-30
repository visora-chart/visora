"use client";

import type { ReactNode } from "react";
import { Chart } from "@visora/react";
import { chartDocgen } from "@/lib/generated/chart-docgen";
import type {
  ChartDocgenEntry,
  ChartDocgenPayload,
  PropsRow,
} from "@/lib/chart-docgen-schema";

type ChartKind =
  | "line"
  | "bar"
  | "pie"
  | "area"
  | "scatter"
  | "bubble"
  | "box-plot"
  | "candlestick"
  | "donut"
  | "gauge"
  | "heatmap"
  | "histogram"
  | "mixed"
  | "radar"
  | "radial-bar"
  | "stacked-bar"
  | "sunburst"
  | "treemap"
  | "violin-plot"
  | "horizontal-bar"
  | "stacked-area"
  | "spline"
  | "step-line"
  | "grid"
  | "axis"
  | "tooltip"
  | "legend";

type ChartPreviewProps = {
  kind: ChartKind;
};

type ChartPropsTableProps = {
  kind: ChartKind;
};

const generated: ChartDocgenPayload = chartDocgen;

const cartesianData = [
  { x: 1, y: 23 },
  { x: 2, y: 34 },
  { x: 3, y: 29 },
  { x: 4, y: 41 },
  { x: 5, y: 37 },
] as const;

const pieData = [
  { label: "Search", value: 31, color: "#0f766e" },
  { label: "Payments", value: 24, color: "#2563eb" },
  { label: "Commerce", value: 19, color: "#d97706" },
  { label: "Infra", value: 14, color: "#7c3aed" },
] as const;

const candlestickData = [
  { x: 1, open: 45, high: 55, low: 40, close: 52 },
  { x: 2, open: 52, high: 58, low: 47, close: 48 },
  { x: 3, open: 48, high: 56, low: 44, close: 55 },
  { x: 4, open: 55, high: 60, low: 50, close: 53 },
  { x: 5, open: 53, high: 59, low: 49, close: 57 },
] as const;

const isPieFamily = (kind: ChartKind): boolean =>
  kind === "pie" ||
  kind === "donut" ||
  kind === "gauge" ||
  kind === "radial-bar";

const tableRows: Record<ChartKind, PropsRow[]> = {
  line: generated.propsByType.CartesianProps,
  bar: generated.propsByType.CartesianProps,
  pie: generated.propsByType.PieProps,
  area: generated.propsByType.CartesianProps,
  bubble: generated.propsByType.CartesianProps,
  "box-plot": generated.propsByType.CartesianProps,
  candlestick: generated.propsByType.CartesianProps,
  donut: generated.propsByType.PieProps,
  gauge: generated.propsByType.PieProps,
  heatmap: generated.propsByType.CartesianProps,
  histogram: generated.propsByType.CartesianProps,
  mixed: generated.propsByType.CartesianProps,
  radar: generated.propsByType.CartesianProps,
  "radial-bar": generated.propsByType.PieProps,
  scatter: generated.propsByType.CartesianProps,
  "stacked-bar": generated.propsByType.CartesianProps,
  sunburst: generated.propsByType.CartesianProps,
  treemap: generated.propsByType.CartesianProps,
  "violin-plot": generated.propsByType.CartesianProps,
  "horizontal-bar": generated.propsByType.CartesianProps,
  "stacked-area": generated.propsByType.CartesianProps,
  "spline": generated.propsByType.CartesianProps,
  "step-line": generated.propsByType.CartesianProps,
  "grid": generated.propsByType.CartesianProps,
  "axis": generated.propsByType.CartesianProps,
  "tooltip": generated.propsByType.CartesianProps,
  "legend": generated.propsByType.CartesianProps,
};

const PreviewShell = ({ children }: { children: ReactNode }) => (
  <div className="my-6 rounded-xl border bg-linear-to-b from-fd-card to-fd-background p-4">
    <p className="mb-3 text-sm font-medium text-fd-muted-foreground">
      Live Preview
    </p>
    <div className="overflow-hidden rounded-lg border bg-fd-background p-4">
      {children}
    </div>
  </div>
);

export function ChartPreview({ kind }: ChartPreviewProps) {
  const cartesianProps = {
    data: cartesianData,
    xKey: "x" as const,
    yKey: "y" as const,
  };

  const pieProps = {
    data: pieData,
  };

  const previewByKind: Record<ChartKind, ReactNode> = {
    line: (
      <Chart.Root {...cartesianProps} ariaLabel="Line chart preview">
        <Chart.Grid /><Chart.Line /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    bar: (
      <Chart.Root {...cartesianProps} ariaLabel="Bar chart preview">
        <Chart.Grid /><Chart.Bar /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    pie: (
      <Chart.Root {...pieProps} ariaLabel="Pie chart preview">
        <Chart.Pie valueKey="value" /><Chart.Tooltip />
      </Chart.Root>
    ),
    area: (
      <Chart.Root {...cartesianProps} ariaLabel="Area chart preview">
        <Chart.Grid /><Chart.Area /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    bubble: (
      <Chart.Root {...cartesianProps} ariaLabel="Bubble chart preview">
        <Chart.Grid /><Chart.Bubble /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    "box-plot": (
      <Chart.Root {...cartesianProps} ariaLabel="Box plot chart preview">
        <Chart.Grid /><Chart.BoxPlot /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    candlestick: (
      <Chart.Root
        data={candlestickData}
        xKey="x"
        yKey="high"
        ariaLabel="Candlestick chart preview"
      >
        <Chart.Grid /><Chart.Candlestick /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    donut: (
      <Chart.Root {...pieProps} ariaLabel="Donut chart preview">
        <Chart.Donut valueKey="value" /><Chart.Tooltip />
      </Chart.Root>
    ),
    gauge: (
      <Chart.Root {...pieProps} ariaLabel="Gauge chart preview">
        <Chart.Gauge valueKey="value" /><Chart.Tooltip />
      </Chart.Root>
    ),
    heatmap: (
      <Chart.Root {...cartesianProps} ariaLabel="Heatmap preview">
        <Chart.Heatmap />
      </Chart.Root>
    ),
    histogram: (
      <Chart.Root {...cartesianProps} ariaLabel="Histogram preview">
        <Chart.Grid /><Chart.Histogram /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    mixed: (
      <Chart.Root {...cartesianProps} ariaLabel="Mixed chart preview">
        <Chart.Grid /><Chart.Bar /><Chart.Line /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    radar: (
      <Chart.Root {...cartesianProps} ariaLabel="Radar chart preview">
        <Chart.Grid /><Chart.Radar /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    "radial-bar": (
      <Chart.Root {...pieProps} ariaLabel="Radial bar chart preview">
        <Chart.RadialBar valueKey="value" /><Chart.Tooltip />
      </Chart.Root>
    ),
    scatter: (
      <Chart.Root {...cartesianProps} ariaLabel="Scatter chart preview">
        <Chart.Grid /><Chart.Scatter /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    "stacked-bar": (
      <Chart.Root {...cartesianProps} ariaLabel="Stacked bar chart preview">
        <Chart.Grid /><Chart.Bar /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    sunburst: (
      <Chart.Root {...cartesianProps} ariaLabel="Sunburst preview">
        <Chart.Sunburst />
      </Chart.Root>
    ),
    treemap: (
      <Chart.Root {...cartesianProps} ariaLabel="Treemap preview">
        <Chart.Treemap />
      </Chart.Root>
    ),
    "violin-plot": (
      <Chart.Root {...cartesianProps} ariaLabel="Violin plot chart preview">
        <Chart.Grid /><Chart.ViolinPlot /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    "horizontal-bar": (
      <Chart.Root {...cartesianProps} ariaLabel="Horizontal bar chart preview">
        <Chart.Grid /><Chart.HorizontalBar /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    "stacked-area": (
      <Chart.Root data={cartesianData} xKey="x" yKey="y" ariaLabel="Stacked area chart preview">
        <Chart.StackedArea seriesKeys={["x", "y"]} xKey="x" /><Chart.Axis />
      </Chart.Root>
    ),
    "spline": (
      <Chart.Root {...cartesianProps} ariaLabel="Spline chart preview">
        <Chart.Grid /><Chart.Spline /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    "step-line": (
      <Chart.Root {...cartesianProps} ariaLabel="Step line chart preview">
        <Chart.Grid /><Chart.StepLine /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    "grid": (
      <Chart.Root {...cartesianProps} ariaLabel="Grid preview">
        <Chart.Grid /><Chart.Line /><Chart.Axis />
      </Chart.Root>
    ),
    "axis": (
      <Chart.Root {...cartesianProps} ariaLabel="Axis preview">
        <Chart.Line /><Chart.Axis />
      </Chart.Root>
    ),
    "tooltip": (
      <Chart.Root {...cartesianProps} ariaLabel="Tooltip preview">
        <Chart.Grid /><Chart.Line /><Chart.Axis /><Chart.Tooltip />
      </Chart.Root>
    ),
    "legend": (
      <Chart.Root {...cartesianProps} ariaLabel="Legend preview">
        <Chart.Line /><Chart.Legend labels={["Revenue"]} />
      </Chart.Root>
    ),
  };

  return <PreviewShell>{previewByKind[kind]}</PreviewShell>;
}

export function ChartPropsTable({ kind }: ChartPropsTableProps) {
  const rows = tableRows[kind];

  return (
    <div className="my-8 overflow-x-auto rounded-xl border">
      <table className="w-full text-sm">
        <thead className="bg-fd-muted/35 text-left">
          <tr>
            <th className="px-4 py-3 font-semibold">Prop</th>
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">Required</th>
            <th className="px-4 py-3 font-semibold">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t align-top">
              <td className="px-4 py-3 font-mono text-xs">{row.name}</td>
              <td className="px-4 py-3 font-mono text-xs">{row.type}</td>
              <td className="px-4 py-3">{row.required ? "Yes" : "No"}</td>
              <td className="px-4 py-3">
                {row.description ||
                  (isPieFamily(kind)
                    ? "Pie-family chart prop."
                    : "Cartesian chart prop.")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const implementationBadge = (mode: ChartDocgenEntry["implementation"]) => {
  if (mode === "native") {
    return "Native";
  }
  if (mode === "alias") {
    return "Alias";
  }
  if (mode === "wrapper") {
    return "Wrapper";
  }
  if (mode === "custom") {
    return "Custom";
  }
  return "Unknown";
};

export function ChartCoverageTable() {
  const { counts, charts } = generated;

  return (
    <div className="my-8 space-y-4">
      <div className="rounded-xl border bg-fd-card p-4 text-sm">
        <p>
          Charts: <strong>{counts.totalCharts}</strong> | Docs ready:{" "}
          <strong>{counts.docsReady}</strong> | Native:{" "}
          <strong>{counts.native}</strong> | Alias:{" "}
          <strong>{counts.alias}</strong> | Wrapper:{" "}
          <strong>{counts.wrapper}</strong>
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-sm">
          <thead className="bg-fd-muted/35 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Chart</th>
              <th className="px-4 py-3 font-semibold">Implementation</th>
              <th className="px-4 py-3 font-semibold">Docs</th>
              <th className="px-4 py-3 font-semibold">Props Type</th>
            </tr>
          </thead>
          <tbody>
            {charts.map((chart) => (
              <tr key={chart.name} className="border-t align-top">
                <td className="px-4 py-3 font-mono text-xs">{chart.name}</td>
                <td className="px-4 py-3">
                  {implementationBadge(chart.implementation)}
                </td>
                <td className="px-4 py-3">
                  {chart.docsReady && chart.docsPath ? (
                    <a href={chart.docsPath} className="underline">
                      Ready
                    </a>
                  ) : (
                    "Missing"
                  )}
                </td>
                <td className="px-4 py-3 font-mono text-xs">
                  {chart.propsType}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
