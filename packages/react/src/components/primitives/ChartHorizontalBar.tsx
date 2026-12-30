import { useMemo } from "react";
import { normalizeSeries } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";
import { type SeriesPrimitiveProps, type GenericDatum } from "./types";

export const ChartHorizontalBar = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const {
    data,
    xScale,
    yScale,
    xKey,
    yKey,
    layout,
    color: defaultColor,
  } = useChartContext<T>();
  const barHeight = Math.max(6, layout.innerHeight / Math.max(1, data.length * 1.8));

  const series = useMemo(
    () => normalizeSeries({ id: "hbar", data, xKey, yKey }),
    [data, xKey, yKey],
  );

  return (
    <g>
      {series.points.map((point, index) => {
        const cy = (layout.innerHeight / Math.max(1, series.points.length)) * (index + 0.5);
        const halfBar = barHeight / 2;
        const y = Math.max(0, Math.min(layout.innerHeight - barHeight, cy - halfBar));
        const x = xScale(point.y);
        return (
          <rect
            key={`${index}-${point.x}`}
            x={0}
            y={y}
            width={Math.max(0, x)}
            height={barHeight}
            fill={color ?? defaultColor}
            opacity={0.9}
          />
        );
      })}
    </g>
  );
};
