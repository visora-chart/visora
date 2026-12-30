import type { ReactNode } from "react";
import type { CartesianMargin } from "@visora/core";
import type { VisoraTheme } from "@visora/themes";

export type BaseChartProps<T extends Record<string, unknown>> = {
  data: readonly T[];
  xKey?: Extract<keyof T, string>;
  yKey?: Extract<keyof T, string>;
  width?: number;
  height?: number;
  margin?: Partial<CartesianMargin>;
  className?: string;
  ariaLabel?: string;
  color?: string;
  theme?: VisoraTheme;
  xScaleType?: "linear" | "time";
  children?: ReactNode;
};

export type PieChartDatum = {
  label: string;
  value: number;
  color?: string;
};
