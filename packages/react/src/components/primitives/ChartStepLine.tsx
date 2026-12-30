import { useMemo } from "react";
import { normalizeSeries, buildLinePath } from "@visora/core";
import { curveStepAfter } from "d3-shape";
import { useChartContext } from "../../context/ChartContext";
import { type SeriesPrimitiveProps, type GenericDatum } from "./types";

export const ChartStepLine = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, color: defaultColor } = useChartContext<T>();
  const path = useMemo(() => {
    const series = normalizeSeries({ id: "step", data, xKey, yKey });
    return buildLinePath(series.points, xScale, yScale, curveStepAfter);
  }, [data, xKey, yKey, xScale, yScale]);
  return <path d={path} fill="none" stroke={color ?? defaultColor} strokeWidth={2} />;
};
