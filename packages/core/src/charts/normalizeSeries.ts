import { defined } from "@visora/utils";
import type { DataRecord, NormalizedSeries, Primitive } from "../types/chart";

type SeriesInput<
  T extends DataRecord,
  XKey extends keyof T,
  YKey extends keyof T,
> = {
  id: string;
  data: readonly T[];
  xKey: XKey;
  yKey: YKey;
};

const toNumber = (value: Primitive | null | undefined): number | null => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
};

export const normalizeSeries = <
  T extends DataRecord,
  XKey extends keyof T,
  YKey extends keyof T,
>(
  input: SeriesInput<T, XKey, YKey>,
): NormalizedSeries => {
  const points = input.data
    .map((datum) => {
      const x = datum[input.xKey];
      const y = toNumber(datum[input.yKey] as Primitive | null | undefined);
      if (!defined(x) || y === null) {
        return null;
      }
      return { x: x as Primitive, y };
    })
    .filter(defined);

  return {
    id: input.id,
    points,
  };
};
