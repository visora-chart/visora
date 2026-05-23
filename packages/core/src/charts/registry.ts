import type { ChartDefinition, ChartKind } from "../types/chart";

const definitions: Record<ChartKind, ChartDefinition> = {
  line: {
    kind: "line",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  area: {
    kind: "area",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  bar: {
    kind: "bar",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  "stacked-bar": {
    kind: "stacked-bar",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  mixed: {
    kind: "mixed",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  pie: {
    kind: "pie",
    supportsCartesian: false,
    supportsPolar: true,
    supportsRealtime: false,
  },
  donut: {
    kind: "donut",
    supportsCartesian: false,
    supportsPolar: true,
    supportsRealtime: false,
  },
  "radial-bar": {
    kind: "radial-bar",
    supportsCartesian: false,
    supportsPolar: true,
    supportsRealtime: false,
  },
  gauge: {
    kind: "gauge",
    supportsCartesian: false,
    supportsPolar: true,
    supportsRealtime: true,
  },
  radar: {
    kind: "radar",
    supportsCartesian: false,
    supportsPolar: true,
    supportsRealtime: false,
  },
  "scatter-plot": {
    kind: "scatter-plot",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  bubble: {
    kind: "bubble",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  histogram: {
    kind: "histogram",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  "box-plot": {
    kind: "box-plot",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  "violin-plot": {
    kind: "violin-plot",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  heatmap: {
    kind: "heatmap",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  treemap: {
    kind: "treemap",
    supportsCartesian: false,
    supportsPolar: false,
    supportsRealtime: false,
  },
  sunburst: {
    kind: "sunburst",
    supportsCartesian: false,
    supportsPolar: false,
    supportsRealtime: false,
  },
  candlestick: {
    kind: "candlestick",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  funnel: {
    kind: "funnel",
    supportsCartesian: false,
    supportsPolar: false,
    supportsRealtime: false,
  },
  timeline: {
    kind: "timeline",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  sparkline: {
    kind: "sparkline",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
};

export const getChartDefinition = (kind: ChartKind): ChartDefinition =>
  definitions[kind];
export const listChartDefinitions = (): ChartDefinition[] =>
  Object.values(definitions);
