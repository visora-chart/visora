import type { ChartDefinition, ChartKind } from "../types/chart";

const definitions: Record<ChartKind, ChartDefinition> = {
  line: {
    kind: "line",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  "multi-line": {
    kind: "multi-line",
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
  "stacked-area": {
    kind: "stacked-area",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  spline: {
    kind: "spline",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: true,
  },
  "step-line": {
    kind: "step-line",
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
  "horizontal-bar": {
    kind: "horizontal-bar",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  "grouped-bar": {
    kind: "grouped-bar",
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
  combo: {
    kind: "combo",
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
  "polar-area": {
    kind: "polar-area",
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
  scatter: {
    kind: "scatter",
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
  ohlc: {
    kind: "ohlc",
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
  sankey: {
    kind: "sankey",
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
  realtime: {
    kind: "realtime",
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
  streamgraph: {
    kind: "streamgraph",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
  "parallel-coordinates": {
    kind: "parallel-coordinates",
    supportsCartesian: true,
    supportsPolar: false,
    supportsRealtime: false,
  },
};

export const getChartDefinition = (kind: ChartKind): ChartDefinition =>
  definitions[kind];
export const listChartDefinitions = (): ChartDefinition[] =>
  Object.values(definitions);
