import { extent } from "d3-array";
import type { NormalizedSeries } from "../types/chart";

export type NumericDomainOptions = {
  min?: number;
  max?: number;
  nice?: boolean;
  zero?: boolean;
};

export const computeDomain = (
  series: readonly NormalizedSeries[],
  options: NumericDomainOptions = {},
): [number, number] => {
  const values = series.flatMap((entry) =>
    entry.points.map((point) => point.y),
  );
  const [min, max] = extent(values) as [number | undefined, number | undefined];
  const safeMin = min ?? 0;
  const safeMax = max ?? 1;

  const withZeroMin = options.zero ? Math.min(0, safeMin) : safeMin;
  const withZeroMax = options.zero ? Math.max(0, safeMax) : safeMax;

  return [options.min ?? withZeroMin, options.max ?? withZeroMax];
};
