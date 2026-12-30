import { createContext, useContext } from "react";
import type { ScaleLinear, ScaleTime } from "d3-scale";
import type { CartesianLayout, TooltipPosition } from "@visora/core";
import type { VisoraTheme } from "@visora/themes";

export type ChartContextValue<
  TDatum extends Record<string, unknown> = Record<string, unknown>,
> = {
  data: readonly TDatum[];
  layout: CartesianLayout;
  xScale: ScaleLinear<number, number> | ScaleTime<number, number>;
  yScale: ScaleLinear<number, number>;
  theme: VisoraTheme;
  color: string;
  tooltip: TooltipPosition | null;
  setTooltip: (value: TooltipPosition | null) => void;
  tooltipDatum: Record<string, unknown> | null;
  setTooltipDatum: (value: Record<string, unknown> | null) => void;
  xKey: Extract<keyof TDatum, string>;
  yKey: Extract<keyof TDatum, string>;
  container: HTMLDivElement | null;
};

const ChartContext = createContext<ChartContextValue | null>(null);

export const ChartProvider = ChartContext.Provider;

export const useChartContext = <
  TDatum extends Record<string, unknown>,
>(): ChartContextValue<TDatum> => {
  const context = useContext(ChartContext);
  if (!context) {
    throw new Error("Chart primitives must be used inside <Chart.Root>");
  }
  return context as ChartContextValue<TDatum>;
};

export { ChartContext };
