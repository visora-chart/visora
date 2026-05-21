import { ChartRoot } from "./ChartRoot";
import {
  ChartArea,
  ChartAxis,
  ChartBar,
  ChartLegend,
  ChartLine,
  ChartScatter,
  ChartTooltip,
  ChartMultiLine,
  ChartStackedArea,
  ChartStackedBar,
  ChartStepLine,
  ChartHorizontalBar,
  ChartGroupedBar,
  ChartMixed,
  ChartCombo,
  ChartPie,
  ChartDonut,
  ChartPolarArea,
  ChartRadialBar,
  ChartGauge,
  ChartRadar,
  ChartBubble,
  ChartHistogram,
  ChartBoxPlot,
  ChartViolinPlot,
  ChartHeatmap,
  ChartTreemap,
  ChartSunburst,
} from "./ChartPrimitives";

import type { FC } from "react";

export interface ChartComponents {
  Root: typeof ChartRoot;
  // Grid: typeof ChartGrid; // Not exported
  Axis: typeof ChartAxis;
  Line: typeof ChartLine;
  MultiLine: typeof ChartMultiLine;
  Area: typeof ChartArea;
  StackedArea: typeof ChartStackedArea;
  // Spline: typeof ChartSpline; // Not exported
  StepLine: typeof ChartStepLine;
  Bar: typeof ChartBar;
  HorizontalBar: typeof ChartHorizontalBar;
  GroupedBar: typeof ChartGroupedBar;
  StackedBar: typeof ChartStackedBar;
  Mixed: typeof ChartMixed;
  Combo: typeof ChartCombo;
  Pie: typeof ChartPie;
  Donut: typeof ChartDonut;
  PolarArea: typeof ChartPolarArea;
  RadialBar: typeof ChartRadialBar;
  Gauge: typeof ChartGauge;
  Radar: typeof ChartRadar;
  Scatter: typeof ChartScatter;
  Bubble: typeof ChartBubble;
  Histogram: typeof ChartHistogram;
  BoxPlot: typeof ChartBoxPlot;
  ViolinPlot: typeof ChartViolinPlot;
  Heatmap: typeof ChartHeatmap;
  Treemap: typeof ChartTreemap;
  Sunburst: typeof ChartSunburst;
  // Candlestick, OHLC, Funnel, Sankey, Timeline, Realtime, Sparkline, Streamgraph, ParallelCoordinates: not exported
  Tooltip: typeof ChartTooltip;
  Legend: typeof ChartLegend;
}

export const Chart: ChartComponents = {
  Root: ChartRoot,
  Axis: ChartAxis,
  Line: ChartLine,
  MultiLine: ChartMultiLine,
  Area: ChartArea,
  StackedArea: ChartStackedArea,
  StepLine: ChartStepLine,
  Bar: ChartBar,
  HorizontalBar: ChartHorizontalBar,
  GroupedBar: ChartGroupedBar,
  StackedBar: ChartStackedBar,
  Mixed: ChartMixed,
  Combo: ChartCombo,
  Pie: ChartPie,
  Donut: ChartDonut,
  PolarArea: ChartPolarArea,
  RadialBar: ChartRadialBar,
  Gauge: ChartGauge,
  Radar: ChartRadar,
  Scatter: ChartScatter,
  Bubble: ChartBubble,
  Histogram: ChartHistogram,
  BoxPlot: ChartBoxPlot,
  ViolinPlot: ChartViolinPlot,
  Heatmap: ChartHeatmap,
  Treemap: ChartTreemap,
  Sunburst: ChartSunburst,
  Tooltip: ChartTooltip,
  Legend: ChartLegend,
};
