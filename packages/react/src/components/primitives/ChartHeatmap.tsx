import { useChartContext } from "../../context/ChartContext";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartHeatmap = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, layout, color: defaultColor } = useChartContext<T>();
  const values = data.map((d) => Number(d[yKey]));
  const max = Math.max(1, ...values);
  const cols = Math.ceil(Math.sqrt(data.length));
  const cellW = layout.innerWidth / Math.max(1, cols);
  const cellH = layout.innerHeight / Math.max(1, Math.ceil(data.length / cols));
  return (
    <g>
      {data.map((d, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = xScale(Number(d[xKey]));
        const intensity = Number(d[yKey]) / max;
        return (
          <rect
            key={i}
            x={col * cellW}
            y={row * cellH}
            width={cellW - 2}
            height={cellH - 2}
            fill={color ?? defaultColor}
            opacity={0.2 + intensity * 0.8}
            rx={2}
          >
            <title>{`${String(d[xKey])}: ${d[yKey]}`}</title>
          </rect>
        );
      })}
    </g>
  );
};
