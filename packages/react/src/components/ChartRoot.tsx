import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import {
  calculateTooltipPosition,
  computeDomain,
  computeLayout,
  computeLinearScale,
  normalizeSeries,
  type DataRecord,
} from "@visora/core";
import { useResizeObserver } from "@visora/hooks";
import { createTheme, lightTheme } from "@visora/themes";
import { ChartProvider } from "../context/ChartContext";
import type { BaseChartProps } from "../types";

type ChartRootProps<T extends DataRecord> = BaseChartProps<T> & {
  children: ReactNode;
};

export const ChartRoot = <T extends DataRecord>({
  data,
  xKey = "" as Extract<keyof T, string>,
  yKey = "" as Extract<keyof T, string>,
  width,
  height = 320,
  margin,
  className,
  ariaLabel = "Chart",
  color,
  theme,
  children,
}: ChartRootProps<T>) => {
  const [setContainer, rect] = useResizeObserver<HTMLDivElement>();
  const [tooltip, setTooltip] = useState<{ left: number; top: number } | null>(
    null,
  );

  const resolvedWidth = width ?? rect?.width ?? 720;
  const resolvedTheme = theme ?? lightTheme;
  const series = useMemo(
    () => normalizeSeries({ id: "primary", data, xKey, yKey }),
    [data, xKey, yKey],
  );

  const layout = useMemo(
    () =>
      computeLayout({
        width: resolvedWidth,
        height,
        ...(margin ? { margin } : {}),
      }),
    [resolvedWidth, height, margin],
  );

  const xDomain = useMemo<[number, number]>(() => {
    const xValues = series.points
      .map((point) => Number(point.x))
      .filter(Number.isFinite);
    if (xValues.length === 0) {
      return [0, 1];
    }
    return [Math.min(...xValues), Math.max(...xValues)];
  }, [series.points]);

  const yDomain = useMemo(
    () => computeDomain([series], { zero: true }),
    [series],
  );
  const xScale = useMemo(
    () => computeLinearScale(xDomain, [0, layout.innerWidth]),
    [xDomain, layout.innerWidth],
  );
  const yScale = useMemo(
    () => computeLinearScale(yDomain, [layout.innerHeight, 0]),
    [yDomain, layout.innerHeight],
  );

  const style = useMemo<CSSProperties>(
    () => ({
      ...resolvedTheme.cssVars,
      position: "relative",
      width: width ? `${width}px` : "100%",
      height: `${height}px`,
      color: "var(--visora-fg)",
      fontFamily: "var(--visora-font-sans)",
    }),
    [resolvedTheme.cssVars, width, height],
  );

  return (
    <div ref={setContainer} className={className} style={style}>
      <ChartProvider
        value={{
          data,
          layout,
          xScale,
          yScale,
          theme: resolvedTheme,
          color: color ?? resolvedTheme.tokens.colors.accent,
          tooltip,
          setTooltip,
          xKey,
          yKey,
        }}
      >
        <svg
          width={layout.width}
          height={layout.height}
          role="img"
          aria-label={ariaLabel}
          onMouseMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            const next = calculateTooltipPosition(
              {
                x: event.clientX - bounds.left,
                y: event.clientY - bounds.top,
              },
              {
                containerWidth: layout.width,
                containerHeight: layout.height,
                tooltipWidth: 150,
                tooltipHeight: 56,
              },
            );
            setTooltip(next);
          }}
          onMouseLeave={() => setTooltip(null)}
        >
          <g
            transform={`translate(${layout.margin.left}, ${layout.margin.top})`}
          >
            {children}
          </g>
        </svg>
      </ChartProvider>
    </div>
  );
};

export const createCustomTheme = createTheme;
