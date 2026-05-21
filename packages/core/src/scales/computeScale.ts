import {
  scaleBand,
  scaleLinear,
  scaleTime,
  type ScaleBand,
  type ScaleLinear,
  type ScaleTime,
} from "d3-scale";

export type ContinuousScale =
  | ScaleLinear<number, number>
  | ScaleTime<number, number>;

export const computeLinearScale = (
  domain: [number, number],
  range: [number, number],
  nice = true,
): ScaleLinear<number, number> => {
  const scale = scaleLinear(domain, range);
  if (nice) {
    scale.nice();
  }
  return scale;
};

export const computeTimeScale = (
  domain: [Date, Date],
  range: [number, number],
): ScaleTime<number, number> => scaleTime(domain, range);

export const computeBandScale = (
  domain: readonly string[],
  range: [number, number],
  padding = 0.2,
): ScaleBand<string> =>
  scaleBand<string>()
    .domain([...domain])
    .range(range)
    .padding(padding);
