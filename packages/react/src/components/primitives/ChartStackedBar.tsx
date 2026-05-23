import { useMemo } from "react";
import { normalizeSeries } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";
import type { GenericDatum } from "./types";

export const ChartStackedBar = <T extends GenericDatum>({
  seriesKeys,
  xKey,
  colors = [],
}: {
  seriesKeys: string[];
  xKey: string;
  colors?: string[];
}) => {
  const {
    data,
    xScale,
    yScale,
    layout,
    color: defaultColor,
  } = useChartContext<T>();
  const barWidth = Math.max(
    6,
    layout.innerWidth / Math.max(1, data.length * 1.8),
  );
  const stacks = useMemo(
    () =>
      seriesKeys.map((id) =>
        normalizeSeries({ id, data, xKey, yKey: id }),
      ),
    [seriesKeys, data, xKey],
  );

  const bars = useMemo(() => {
    const first = stacks[0];
    if (!first) return [];
    const acc = Array.from<number>({ length: first.points.length }).fill(0);
    const result: {
      key: string;
      x: number;
      y: number;
      height: number;
      fill: string;
    }[] = [];

    for (let i = 0; i < first.points.length; i++) {
      let y0 = layout.innerHeight;
      for (let j = 0; j < stacks.length; j++) {
        const stack = stacks[j];
        if (!stack) continue;
        const pt = stack.points[i];
        if (!pt) continue;
        const baseY = acc[i] ?? 0;
        const cx = xScale(Number(pt.x));
        const halfBar = barWidth / 2;
        const x = Math.max(0, Math.min(layout.innerWidth - barWidth, cx - halfBar));
        const y = yScale(baseY + pt.y);
        const height = Math.max(0, y0 - y);
        y0 = y;
        acc[i] = baseY + pt.y;
        result.push({
          key: `${i}-${stack.id}`,
          x,
          y,
          height,
          fill: colors[j] ?? defaultColor,
        });
      }
    }
    return result;
  }, [stacks, layout.innerHeight, xScale, barWidth, colors, defaultColor]);

  return (
    <g>
      {bars.map((bar) => (
        <rect
          key={bar.key}
          x={bar.x}
          y={bar.y}
          width={barWidth}
          height={bar.height}
          fill={bar.fill}
          opacity={0.9}
          tabIndex={0}
        />
      ))}
    </g>
  );
};
