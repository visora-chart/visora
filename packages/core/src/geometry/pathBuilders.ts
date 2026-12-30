import {
  arc,
  area,
  line,
  pie,
  type CurveFactory,
  curveMonotoneX,
} from "d3-shape";
import type { ScaleLinear, ScaleTime } from "d3-scale";
import type { SeriesPoint } from "../types/chart";

export const buildLinePath = (
  points: readonly SeriesPoint[],
  xScale: ScaleLinear<number, number> | ScaleTime<number, number>,
  yScale: ScaleLinear<number, number>,
  curve: CurveFactory = curveMonotoneX,
): string =>
  line<SeriesPoint>()
    .x((point) => xScale(Number(point.x)))
    .y((point) => yScale(point.y))
    .curve(curve)([...points]) ?? "";

export const buildAreaPath = (
  points: readonly SeriesPoint[],
  xScale: ScaleLinear<number, number> | ScaleTime<number, number>,
  yScale: ScaleLinear<number, number>,
  baseline: number,
): string =>
  area<SeriesPoint>()
    .x((point) => xScale(Number(point.x)))
    .y0(() => yScale(baseline))
    .y1((point) => yScale(point.y))([...points]) ?? "";

export type PieArcDatum = {
  id: string;
  value: number;
};

export const buildPieArcs = (
  data: readonly PieArcDatum[],
  innerRadius: number,
  outerRadius: number,
): string[] => {
  const pieData = pie<PieArcDatum>().value((datum) => datum.value)([...data]);
  const builder = arc<(typeof pieData)[number]>()
    .innerRadius(innerRadius)
    .outerRadius(outerRadius);
  return pieData.map((segment) => builder(segment) ?? "");
};
