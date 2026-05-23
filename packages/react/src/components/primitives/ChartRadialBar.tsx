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
  const { data, color: defaultColor } = useChartContext<T>();
  const max = Math.max(1, ...data.map((d) => Number(d[valueKey]) || 0));
  const cx = 100;
  const cy = 100;
  return (
    <g transform={`translate(${cx},${cy})`}>
      {data.slice(0, 8).map((d, i) => {
        const r = 20 + i * 18;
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
