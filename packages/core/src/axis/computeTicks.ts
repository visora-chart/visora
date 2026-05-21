import { ticks } from "d3-array";

export const computeTicks = (domain: [number, number], count = 5): number[] =>
  ticks(domain[0], domain[1], count);
