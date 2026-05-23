import { useMemo } from "react";
import { normalizeSeries } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";
import { type SeriesPrimitiveProps, type GenericDatum } from "./types";

export const ChartBar = <T extends GenericDatum>({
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
  const barWidth = Math.max(
    6,
    layout.innerWidth / Math.max(1, data.length * 1.8),
  );

  const series = useMemo(
    () => normalizeSeries({ id: "bar", data, xKey, yKey }),
    [data, xKey, yKey],
  );

  return (
    <g>
      {series.points.map((point, index) => {
        const cx = xScale(Number(point.x));
        const halfBar = barWidth / 2;
        const x = Math.max(0, Math.min(layout.innerWidth - barWidth, cx - halfBar));
        const y = yScale(point.y);
        return (
          <rect
            key={`${index}-${point.x}`}
            x={x}
            y={y}
            width={barWidth}
            height={Math.max(0, layout.innerHeight - y)}
            fill={color ?? defaultColor}
            opacity={0.9}
            tabIndex={0}
            aria-label={`Bar value ${point.y}`}
          />
        );
      })}
    </g>
  );
};
