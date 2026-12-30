import { useChartContext } from "../../context/ChartContext";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartSunburst = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, layout, xKey, yKey, color: defaultColor } = useChartContext<T>();
  const fill = color ?? defaultColor;

  const items = data
    .map((d) => ({ label: String(d[xKey] ?? d[yKey] ?? ""), value: Math.max(0, Number(d[yKey]) || 1) }))
    .sort((a, b) => b.value - a.value);
  if (items.length === 0) return null;
  const total = items.reduce((s, i) => s + i.value, 0);
  if (total === 0) return null;

  const cx = layout.innerWidth / 2;
  const cy = layout.innerHeight / 2;
  const maxR = Math.min(layout.innerWidth, layout.innerHeight) / 2 * 0.85;
  const rings = Math.min(items.length, 4);
  const ringH = maxR / rings;
  const itemsPerRing = Math.ceil(items.length / rings);

  const ringArcs: { label: string; value: number; startAngle: number; endAngle: number; r: number; color: string }[] = [];

  let startAngle = 0;
  items.forEach((item, i) => {
    const ringIdx = Math.min(Math.floor(i / itemsPerRing), rings - 1);
    const angle = (item.value / total) * Math.PI * 2;
    ringArcs.push({
      label: item.label,
      value: item.value,
      startAngle,
      endAngle: startAngle + angle,
      r: (ringIdx + 1) * ringH,
      color: fill,
    });
    startAngle += angle;
  });

  return (
    <g transform={`translate(${cx},${cy})`}>
      {ringArcs.map((arc, i) => {
        const r0 = arc.r - ringH;
        const r1 = arc.r;
        const a0 = arc.startAngle;
        const a1 = arc.endAngle;
        const cosA0 = Math.cos(a0 - Math.PI / 2);
        const sinA0 = Math.sin(a0 - Math.PI / 2);
        const cosA1 = Math.cos(a1 - Math.PI / 2);
        const sinA1 = Math.sin(a1 - Math.PI / 2);
        const x0 = r0 * cosA0;
        const y0 = r0 * sinA0;
        const x1 = r1 * cosA0;
        const y1 = r1 * sinA0;
        const x2 = r1 * cosA1;
        const y2 = r1 * sinA1;
        const x3 = r0 * cosA1;
        const y3 = r0 * sinA1;
        const largeArc = a1 - a0 > Math.PI ? 1 : 0;

        const d = [
          `M ${x0} ${y0}`,
          `L ${x1} ${y1}`,
          `A ${r1} ${r1} 0 ${largeArc} 1 ${x2} ${y2}`,
          `L ${x3} ${y3}`,
          `A ${r0} ${r0} 0 ${largeArc} 0 ${x0} ${y0}`,
          "Z",
        ].join(" ");

        return (
          <g key={i}>
            <path d={d} fill={arc.color} fillOpacity={0.2 + (arc.value / total) * 0.6} stroke="#fff" strokeWidth={0.5} />
            {arc.r - ringH / 2 > 10 && (
              <text
                x={(r0 + r1) / 2 * Math.cos((a0 + a1) / 2 - Math.PI / 2)}
                y={(r0 + r1) / 2 * Math.sin((a0 + a1) / 2 - Math.PI / 2)}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={fill}
                fontSize={9}
              >
                {arc.label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};
