import { useChartContext } from "../../context/ChartContext";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartBubble = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, color: defaultColor } = useChartContext<T>();
  const values = data.map((d) => Number(d[yKey]) || 0);
  const max = Math.max(1, ...values);
  return (
    <g>
      {data.map((d, i) => {
        const x = xScale(Number(d[xKey]));
        const y = yScale(Number(d[yKey]));
        const r = Math.max(4, (Number(d[yKey]) / max) * 20);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill={color ?? defaultColor}
            fillOpacity={0.4}
            stroke={color ?? defaultColor}
            strokeWidth={1.5}
          />
        );
      })}
    </g>
  );
};
