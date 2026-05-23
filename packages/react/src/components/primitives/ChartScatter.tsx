import { useMemo } from "react";
import { normalizeSeries } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";
import { type SeriesPrimitiveProps, type GenericDatum } from "./types";

export const ChartScatter = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, color: defaultColor } = useChartContext<T>();
  const series = useMemo(
    () => normalizeSeries({ id: "scatter", data, xKey, yKey }),
    [data, xKey, yKey],
  );

  return (
    <g>
      {series.points.map((point, index) => (
        <circle
          key={`${index}-${point.x}`}
          cx={xScale(Number(point.x))}
          cy={yScale(point.y)}
          r={4}
          fill={color ?? defaultColor}
          tabIndex={0}
          aria-label={`Point x ${point.x} y ${point.y}`}
        />
      ))}
    </g>
  );
};
