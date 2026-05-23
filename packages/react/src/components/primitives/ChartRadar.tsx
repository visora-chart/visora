import { useChartContext } from "../../context/ChartContext";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartRadar = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xKey, yKey, color: defaultColor } = useChartContext<T>();
  const values = data.map((d) => Number(d[yKey]) || 0);
  const max = Math.max(1, ...values);
  const cx = 100;
  const cy = 100;
  const radius = 80;
  const n = data.length;
  const pointAt = (index: number, scale = 1) => {
    const angle = -Math.PI / 2 + (index / Math.max(1, n)) * Math.PI * 2;
    return {
      x: cx + Math.cos(angle) * radius * scale,
      y: cy + Math.sin(angle) * radius * scale,
    };
  };
  const polygon = data
    .map((d, i) => {
      const s = (Number(d[yKey]) || 0) / max;
      const p = pointAt(i, s);
      return `${p.x},${p.y}`;
    })
    .join(" ");
  return (
    <g>
      {[1, 0.75, 0.5, 0.25].map((s) => (
        <polygon
          key={s}
          points={data
            .map((_, i) => {
              const p = pointAt(i, s);
              return `${p.x},${p.y}`;
            })
            .join(" ")}
          fill="none"
          stroke="#d5e0e2"
          strokeWidth={1}
        />
      ))}
      <polygon
        points={polygon}
        fill={color ?? defaultColor}
        fillOpacity={0.2}
        stroke={color ?? defaultColor}
        strokeWidth={2}
      />
      {data.map((d, i) => {
        const p = pointAt(i, 1.08);
        return (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            fontSize={10}
            fill="#5b6f74"
          >
            {String(d[xKey])}
          </text>
        );
      })}
    </g>
  );
};
