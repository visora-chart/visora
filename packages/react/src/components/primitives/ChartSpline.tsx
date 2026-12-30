import { useMemo } from "react";
import { normalizeSeries, buildLinePath } from "@visora/core";
import { curveCatmullRom } from "d3-shape";
import { useChartContext } from "../../context/ChartContext";
import { type SeriesPrimitiveProps, type GenericDatum } from "./types";

export const ChartSpline = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, color: defaultColor } = useChartContext<T>();
  const path = useMemo(() => {
    const series = normalizeSeries({ id: "spline", data, xKey, yKey });
    return buildLinePath(series.points, xScale, yScale, curveCatmullRom);
  }, [data, xKey, yKey, xScale, yScale]);
  return <path d={path} fill="none" stroke={color ?? defaultColor} strokeWidth={2} />;
};
