import { ChartBar } from "./ChartBar";
import { ChartLine } from "./ChartLine";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartMixed = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => (
  <g>
    <ChartBar color={color} />
    <ChartLine color={color} />
  </g>
);
