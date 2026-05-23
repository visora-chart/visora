import { useMemo } from "react";
import { normalizeSeries, buildAreaPath } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";
import { type SeriesPrimitiveProps, type GenericDatum } from "./types";

export const ChartArea = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, color: defaultColor } = useChartContext<T>();

  const path = useMemo(() => {
    const series = normalizeSeries({ id: "area", data, xKey, yKey });
    return buildAreaPath(series.points, xScale, yScale, 0);
  }, [data, xKey, yKey, xScale, yScale]);

  return (
    <path
      d={path}
      fill={color ?? defaultColor}
      fillOpacity={0.2}
      stroke="none"
    />
  );
};
