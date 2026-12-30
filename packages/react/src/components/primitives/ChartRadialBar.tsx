import { useChartContext } from "../../context/ChartContext";
import type { GenericDatum } from "./types";

export const ChartRadialBar = <T extends GenericDatum>({
  valueKey,
  labelKey,
  colors = [],
}: {
  valueKey: string;
  labelKey?: string;
  colors?: string[];
}) => {
  const { data, layout, color: defaultColor } = useChartContext<T>();
  const max = Math.max(1, ...data.map((d) => Number(d[valueKey]) || 0));
  const cx = layout.innerWidth / 2;
  const cy = layout.innerHeight / 2;
  return (
    <g transform={`translate(${cx},${cy})`}>
      {data.slice(0, 8).map((d, i) => {
        const baseR = Math.max(12, Math.min(layout.innerWidth, layout.innerHeight) / 2 / Math.max(4, data.length + 1));
        const r = baseR * (i + 1);
        const val = Number(d[valueKey]) || 0;
        const ratio = val / max;
        const endAngle = -Math.PI / 2 + Math.PI * 2 * ratio;
        const sx = Math.cos(-Math.PI / 2) * r;
        const sy = Math.sin(-Math.PI / 2) * r;
        const ex = Math.cos(endAngle) * r;
        const ey = Math.sin(endAngle) * r;
        const largeArc = ratio > 0.5 ? 1 : 0;
        const d2 = `M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 1 ${ex} ${ey}`;
        const label = labelKey ? String(d[labelKey] ?? "") : "";
        const lx = Math.cos(endAngle) * (r + 16);
        const ly = Math.sin(endAngle) * (r + 16);
        return (
          <g key={i}>
            <circle
              cx={0}
              cy={0}
              r={r}
              fill="none"
              stroke="#e5edf0"
              strokeWidth={12}
            />
            <path
              d={d2}
              fill="none"
              stroke={colors[i] ?? defaultColor}
              strokeWidth={12}
              strokeLinecap="round"
            />
            {label && (
              <text
                x={lx}
                y={ly}
                textAnchor="start"
                dominantBaseline="central"
                fill="currentColor"
                fontSize={10}
                fontFamily="var(--visora-font-sans, sans-serif)"
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};
