import { useMemo } from "react";
import { normalizeSeries, buildLinePath } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";
import { type SeriesPrimitiveProps, type GenericDatum } from "./types";

export const ChartLine = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, color: defaultColor } = useChartContext<T>();
  const path = useMemo(() => {
    const series = normalizeSeries({ id: "line", data, xKey, yKey });
    return buildLinePath(series.points, xScale, yScale);
  }, [data, xKey, yKey, xScale, yScale]);
  return (
    <path d={path} fill="none" stroke={color ?? defaultColor} strokeWidth={2} />
  );
};
