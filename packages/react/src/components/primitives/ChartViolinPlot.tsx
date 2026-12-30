import { useChartContext } from "../../context/ChartContext";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartViolinPlot = <T extends GenericDatum>({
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

  const keys = [...groups.keys()];
  const groupSpacing = keys.length > 1
    ? Math.abs(xScale(Number(groupX.get(keys[1]!) ?? 0)) - xScale(Number(groupX.get(keys[0]!) ?? 0)))
    : layout.innerWidth;
  const halfW = Math.max(6, groupSpacing * 0.35);

  const gaussian = (x: number) => Math.exp(-(x * x) / 2) / Math.sqrt(2 * Math.PI);
  const kde = (vals: number[], points: number[]) => {
    const n = vals.length;
    const sortedVals = [...vals].sort((a, b) => a - b);
    const iqr = (sortedVals[Math.floor(0.75 * n)] ?? 0) - (sortedVals[Math.floor(0.25 * n)] ?? 0);
    const h = 0.9 * Math.min(Math.sqrt(
      vals.reduce((s, v) => s + (v - vals.reduce((a, b) => a + b, 0) / n) ** 2, 0) / (n - 1),
    ), iqr / 1.34) * Math.pow(n, -0.2);
    const bandwidth = Math.max(0.1, h);
    return points.map((p) => ({
      value: p,
      density: vals.reduce((sum, v) => sum + gaussian((p - v) / bandwidth), 0) / (n * bandwidth),
    }));
  };

  return (
    <g>
      {keys.map((key) => {
        const vals = groups.get(key)!;
        const cx = xScale(Number(groupX.get(key) ?? 0));
        const domainMin = Math.min(...vals);
        const domainMax = Math.max(...vals);
        const steps = 32;
        const step = (domainMax - domainMin) / (steps - 1) || 1;
        const points = Array.from({ length: steps }, (_, i) => domainMin + i * step);
        const density = kde(vals, points);
        const maxDensity = Math.max(0.01, ...density.map((d) => d.density));
        const dPath = density.map((p, i) => {
          const y = layout.innerHeight - yScale(p.value);
          const w = (p.density / maxDensity) * halfW;
          return { x: cx, y, w };
        });
        if (dPath.length < 2) return null;

        const rightPath = dPath.map((p, i) => `${i === 0 ? "M" : "L"}${cx + p.w},${p.y}`).join(" ");
        const leftPath = [...dPath].reverse().map((p) => `L${cx - p.w},${p.y}`).join(" ");

        return (
          <g key={key}>
            <path
              d={`${rightPath} ${leftPath} Z`}
              fill={fill}
              fillOpacity={0.3}
              stroke={fill}
              strokeWidth={1.5}
            />
            <line x1={cx - halfW * 0.3} y1={dPath[0]!.y} x2={cx + halfW * 0.3} y2={dPath[0]!.y} stroke={fill} strokeWidth={1} opacity={0.5} />
            <line x1={cx - halfW * 0.3} y1={dPath[dPath.length - 1]!.y} x2={cx + halfW * 0.3} y2={dPath[dPath.length - 1]!.y} stroke={fill} strokeWidth={1} opacity={0.5} />
          </g>
        );
      })}
    </g>
  );
};
