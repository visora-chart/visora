import { useChartContext } from "../../context/ChartContext";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartBoxPlot = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, xKey, yKey, layout, color: defaultColor } = useChartContext<T>();
  const fill = color ?? defaultColor;

  const groups = new Map<string, number[]>();
  const groupX = new Map<string, number>();
  for (const d of data) {
    const key = String(d[xKey]);
    const val = Number(d[yKey]);
    if (!Number.isNaN(val)) {
      const g = groups.get(key) ?? [];
      g.push(val);
      groups.set(key, g);
      if (!groupX.has(key)) groupX.set(key, Number(d[xKey]));
    }
  }

  const sorted = (arr: number[]) => [...arr].sort((a, b) => a - b);
  const quantile = (arr: number[], q: number) => {
    const s = sorted(arr);
    const pos = q * (s.length - 1);
    const lo = Math.floor(pos);
    const hi = Math.ceil(pos);
    const loVal = s[lo];
    const hiVal = s[hi];
    if (lo === hi) return loVal ?? 0;
    if (lo < 0) return s[0] ?? 0;
    if (hi >= s.length) return s[s.length - 1] ?? 0;
    return (loVal ?? 0) + (pos - lo) * ((hiVal ?? 0) - (loVal ?? 0));
  };

  const keys = [...groups.keys()];
  const groupSpacing = keys.length > 1
    ? Math.abs(xScale(Number(groupX.get(keys[1]!) ?? 0)) - xScale(Number(groupX.get(keys[0]!) ?? 0)))
    : layout.innerWidth;
  const boxW = Math.max(8, groupSpacing * 0.5);

  return (
    <g>
      {keys.map((key) => {
        const vals = groups.get(key) ?? [];
        const s = sorted(vals);
        if (s.length < 3) return null;
        const q1 = quantile(s, 0.25);
        const med = quantile(s, 0.5);
        const q3 = quantile(s, 0.75);
        const iqr = q3 - q1;
        const lowerFence = q1 - 1.5 * iqr;
        const upperFence = q3 + 1.5 * iqr;
        const whiskerLow = Math.max(Math.min(...vals), lowerFence);
        const whiskerHigh = Math.min(Math.max(...vals), upperFence);
        const outliers = vals.filter((v) => v < lowerFence || v > upperFence);
        const cx = xScale(Number(groupX.get(key) ?? 0));
        const yQ1 = layout.innerHeight - yScale(q1);
        const yMed = layout.innerHeight - yScale(med);
        const yQ3 = layout.innerHeight - yScale(q3);
        const yLow = layout.innerHeight - yScale(whiskerLow);
        const yHigh = layout.innerHeight - yScale(whiskerHigh);

        const boxY = Math.min(yQ1, yQ3);
        const boxH = Math.max(1, Math.abs(yQ3 - yQ1));

        return (
          <g key={key}>
            <line x1={cx} y1={yLow} x2={cx} y2={boxY} stroke={fill} strokeWidth={1.5} />
            <line x1={cx} y1={boxY + boxH} x2={cx} y2={yHigh} stroke={fill} strokeWidth={1.5} />
            <line x1={cx - boxW / 2} y1={yLow} x2={cx + boxW / 2} y2={yLow} stroke={fill} strokeWidth={1.5} />
            <line x1={cx - boxW / 2} y1={yHigh} x2={cx + boxW / 2} y2={yHigh} stroke={fill} strokeWidth={1.5} />
            <rect x={cx - boxW / 2} y={boxY} width={boxW} height={boxH} fill={fill} fillOpacity={0.3} stroke={fill} strokeWidth={1.5} />
            <line x1={cx - boxW / 2} y1={yMed} x2={cx + boxW / 2} y2={yMed} stroke={fill} strokeWidth={2} />
            {outliers.map((v, i) => (
              <circle key={i} cx={cx} cy={layout.innerHeight - yScale(v)} r={2.5} fill={fill} opacity={0.6} />
            ))}
          </g>
        );
      })}
    </g>
  );
};
