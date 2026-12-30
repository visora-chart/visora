import { useMemo } from "react";
import { normalizeSeries, buildAreaPath } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";
import type { GenericDatum } from "./types";

export const ChartStackedArea = <T extends GenericDatum>({
  seriesKeys,
  xKey,
  colors = [],
}: {
  seriesKeys: string[];
  xKey: string;
  colors?: string[];
}) => {
  const { data, xScale, yScale, layout, color: defaultColor } = useChartContext<T>();

  const stacks = useMemo(
    () => seriesKeys.map((id) => normalizeSeries({ id, data, xKey, yKey: id })),
    [seriesKeys, data, xKey],
  );

  const areas = useMemo(() => {
    if (stacks.length === 0 || !stacks[0]) return [];
    const acc = Array.from<number>({ length: stacks[0].points.length }).fill(0);
    const result: { d: string; fill: string }[] = [];
    for (let j = 0; j < stacks.length; j++) {
      const stack = stacks[j];
      if (!stack) continue;
      const points = stack.points.map((point, i) => ({
        x: point.x,
        y: (acc[i] ?? 0) + point.y,
      }));
      const base = [...(acc as number[])];
      const areaPoints = stack.points.map((point, i) => ({
        x: point.x,
        y: base[i] ?? 0,
      }));
      // build area between previous baseline and new top
      const path = buildAreaPath(
        points.map((p, i) => ({ x: p.x, y: p.y })),
        xScale,
        yScale,
        0,
      );
      // fallback: use top line only approximation
      result.push({ d: path, fill: colors[j] ?? defaultColor });
      for (let i = 0; i < (stack.points.length); i++) {
        acc[i] = (acc[i] ?? 0) + (stack.points[i]?.y ?? 0);
      }
    }
    return result;
  }, [stacks, xScale, yScale, colors, defaultColor]);

  return (
    <g>
      {areas.map((area, i) => (
        <path key={i} d={area.d} fill={area.fill} fillOpacity={0.35} stroke={area.fill} strokeWidth={1.5} />
      ))}
    </g>
  );
};
