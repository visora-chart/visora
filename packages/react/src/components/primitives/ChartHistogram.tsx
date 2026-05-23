import { useChartContext } from "../../context/ChartContext";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartHistogram = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, layout, color: defaultColor } = useChartContext<T>();
  const values = data.map((d) => Number(d[yKey]) || 0);
  const bins = Math.min(values.length, 10);
  if (bins === 0) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const binWidth = (max - min) / bins || 1;
  const counts = Array(bins).fill(0);
  const labels: string[] = [];
  for (let i = 0; i < bins; i++) {
    const lo = min + i * binWidth;
    const hi = lo + binWidth;
    labels.push(`${lo.toFixed(1)}`);
    for (const v of values) {
      if (v >= lo && (i === bins - 1 ? v <= hi : v < hi)) counts[i]++;
    }
  }
  const maxCount = Math.max(1, ...counts);
  const barW = layout.innerWidth / Math.max(1, bins) * 0.8;
  return (
    <g>
      {counts.map((c, i) => {
        const x = (layout.innerWidth / bins) * i + (layout.innerWidth / bins - barW) / 2;
        const y = yScale(c / maxCount * max);
        const h = Math.max(0, layout.innerHeight - y);
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={barW}
            height={h}
            fill={color ?? defaultColor}
            opacity={0.8}
          />
        );
      })}
    </g>
  );
};
