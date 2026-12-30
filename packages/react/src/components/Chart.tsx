import { ChartRoot } from "./ChartRoot";
import {
  ChartArea,
  ChartAxis,
  ChartBar,
  ChartCandlestick,
  ChartGrid,
  ChartLegend,
  ChartLine,
  ChartScatter,
  ChartTooltip,
  ChartStackedBar,
  ChartMixed,
  ChartPie,
  ChartDonut,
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
  ChartStepLine,
  ChartSpline,
  ChartHorizontalBar,
  ChartStackedArea,
} from "./primitives";

export interface ChartComponents {
  Root: typeof ChartRoot;
  Grid: typeof ChartGrid;
  Axis: typeof ChartAxis;
  Line: typeof ChartLine;
  Area: typeof ChartArea;
  Bar: typeof ChartBar;
  Candlestick: typeof ChartCandlestick;
  StackedBar: typeof ChartStackedBar;
  Mixed: typeof ChartMixed;
  Pie: typeof ChartPie;
  Donut: typeof ChartDonut;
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
  StepLine: typeof ChartStepLine;
  Spline: typeof ChartSpline;
  HorizontalBar: typeof ChartHorizontalBar;
  StackedArea: typeof ChartStackedArea;
  Tooltip: typeof ChartTooltip;
  Legend: typeof ChartLegend;
}

export const Chart: ChartComponents = {
  Root: ChartRoot,
  Grid: ChartGrid,
  Axis: ChartAxis,
  Line: ChartLine,
  Area: ChartArea,
  Bar: ChartBar,
  Candlestick: ChartCandlestick,
  StackedBar: ChartStackedBar,
  Mixed: ChartMixed,
  Pie: ChartPie,
  Donut: ChartDonut,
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
  StepLine: ChartStepLine,
  Spline: ChartSpline,
  HorizontalBar: ChartHorizontalBar,
  StackedArea: ChartStackedArea,
  Tooltip: ChartTooltip,
  Legend: ChartLegend,
};
