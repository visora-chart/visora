export type Primitive = string | number | Date;

export type DataRecord = Record<string, Primitive | null | undefined>;

export type Accessor<T extends DataRecord, K extends keyof T> = (
  datum: T,
  index: number,
) => T[K];

export type ChartKind =
  | "line"
  | "area"
  | "bar"
  | "stacked-bar"
  | "mixed"
  | "pie"
  | "donut"
  | "radial-bar"
  | "gauge"
  | "radar"
  | "scatter-plot"
  | "bubble"
  | "histogram"
  | "box-plot"
  | "violin-plot"
  | "heatmap"
  | "treemap"
  | "sunburst"
  | "candlestick"
  | "funnel"
  | "timeline"
  | "sparkline";

export type Domain = [number, number] | [Date, Date] | readonly string[];

export type CartesianMargin = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type CartesianLayout = {
  width: number;
  height: number;
  innerWidth: number;
  innerHeight: number;
  margin: CartesianMargin;
};

export type SeriesPoint<X = Primitive, Y = number> = {
  x: X;
  y: Y;
};

export type NormalizedSeries = {
  id: string;
  points: SeriesPoint[];
};

export type TooltipAnchor = {
  x: number;
  y: number;
};

export type TooltipPosition = {
  left: number;
  top: number;
};

export type ChartDefinition = {
  kind: ChartKind;
  supportsCartesian: boolean;
  supportsPolar: boolean;
  supportsRealtime: boolean;
};
