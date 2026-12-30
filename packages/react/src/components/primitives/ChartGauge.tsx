import { useChartContext } from "../../context/ChartContext";
import type { GenericDatum } from "./types";

export const ChartGauge = <T extends GenericDatum>({
  valueKey,
  labelKey,
  color,
}: {
  valueKey: string;
  labelKey?: string;
  color?: string;
}) => {
  const { data, layout, color: defaultColor } = useChartContext<T>();
  const cx = layout.innerWidth / 2;
  const cy = layout.innerHeight * 0.55;
  const r = Math.max(40, Math.min(layout.innerWidth, layout.innerHeight) * 0.35);
  const val = Number(data[0]?.[valueKey]) || 0;
  const max = Math.max(1, ...data.map((d) => Number(d[valueKey]) || 0));
  const ratio = Math.min(1, val / max);
  const label = labelKey ? String(data[0]?.[labelKey] ?? "") : "";

  const valueEnd = Math.PI - Math.PI * ratio;
  const arcGen = (start: number, end: number) => {
    const sx = cx + Math.cos(start) * r;
    const sy = cy - Math.sin(start) * r;
    const ex = cx + Math.cos(end) * r;
    const ey = cy - Math.sin(end) * r;
    const large = Math.abs(end - start) > Math.PI ? 1 : 0;
    return `M ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${ex} ${ey}`;
  };
  return (
    <g>
      <path
        d={arcGen(Math.PI, 0)}
        fill="none"
        stroke="#e5edf0"
        strokeWidth={16}
        strokeLinecap="round"
      />
      <path
        d={arcGen(Math.PI, valueEnd)}
        fill="none"
        stroke={color ?? defaultColor}
        strokeWidth={16}
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={cy}
        x2={cx + Math.cos(valueEnd) * (r - 12)}
        y2={cy - Math.sin(valueEnd) * (r - 12)}
        stroke="#334"
        strokeWidth={3}
      />
      <circle cx={cx} cy={cy} r={5} fill="#334" />
      {label && (
        <text
          x={cx}
          y={cy + 36}
          textAnchor="middle"
          fill="currentColor"
          fontSize={14}
          fontFamily="var(--visora-font-sans, sans-serif)"
        >
          {label}
        </text>
      )}
    </g>
  );
};
