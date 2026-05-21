"use client";

import type { ReactNode } from "react";
import {
  AreaChart,
  BarChart,
  BubbleChart,
  CandlestickChart,
  DonutChart,
  FunnelChart,
  GaugeChart,
  LineChart,
  MixedChart,
  PieChart,
  RadarChart,
  RadialBarChart,
  RealtimeChart,
  ScatterPlot,
  Sparkline,
  StackedBarChart,
  TimelineChart,
} from "@visora/react";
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
  | "bubble"
  | "candlestick"
  | "donut"
  | "funnel"
  | "gauge"
  | "mixed"
  | "radar"
  | "radial-bar"
  | "realtime"
  | "scatter-plot"
  | "sparkline"
  | "stacked-bar"
  | "timeline";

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
  candlestick: generated.propsByType.CartesianProps,
  donut: generated.propsByType.PieProps,
  funnel: generated.propsByType.CartesianProps,
  gauge: generated.propsByType.PieProps,
  mixed: generated.propsByType.CartesianProps,
  radar: generated.propsByType.CartesianProps,
  "radial-bar": generated.propsByType.PieProps,
  realtime: generated.propsByType.CartesianProps,
  "scatter-plot": generated.propsByType.CartesianProps,
  sparkline: generated.propsByType.CartesianProps,
  "stacked-bar": generated.propsByType.CartesianProps,
  timeline: generated.propsByType.CartesianProps,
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
    line: <LineChart {...cartesianProps} ariaLabel="Line chart preview" />,
    bar: <BarChart {...cartesianProps} ariaLabel="Bar chart preview" />,
    pie: <PieChart {...pieProps} ariaLabel="Pie chart preview" />,
    area: <AreaChart {...cartesianProps} ariaLabel="Area chart preview" />,
    bubble: (
      <BubbleChart {...cartesianProps} ariaLabel="Bubble chart preview" />
    ),
    candlestick: (
      <CandlestickChart
        {...cartesianProps}
        ariaLabel="Candlestick chart preview"
      />
    ),
    donut: <DonutChart {...pieProps} ariaLabel="Donut chart preview" />,
    funnel: (
      <FunnelChart {...cartesianProps} ariaLabel="Funnel chart preview" />
    ),
    gauge: <GaugeChart {...pieProps} ariaLabel="Gauge chart preview" />,
    mixed: <MixedChart {...cartesianProps} ariaLabel="Mixed chart preview" />,
    radar: <RadarChart {...cartesianProps} ariaLabel="Radar chart preview" />,
    "radial-bar": (
      <RadialBarChart {...pieProps} ariaLabel="Radial bar chart preview" />
    ),
    realtime: (
      <RealtimeChart {...cartesianProps} ariaLabel="Realtime chart preview" />
    ),
    "scatter-plot": (
      <ScatterPlot {...cartesianProps} ariaLabel="Scatter plot preview" />
    ),
    sparkline: <Sparkline {...cartesianProps} ariaLabel="Sparkline preview" />,
    "stacked-bar": (
      <StackedBarChart
        {...cartesianProps}
        ariaLabel="Stacked bar chart preview"
      />
    ),
    timeline: (
      <TimelineChart {...cartesianProps} ariaLabel="Timeline chart preview" />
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
