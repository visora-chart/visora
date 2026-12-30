import { useCallback, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { pie as d3Pie } from "d3-shape";
import {
  calculateTooltipPosition,
  computeDomain,
  computeLayout,
  computeLinearScale,
  computeTimeScale,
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
  xScaleType = "linear",
  children,
}: ChartRootProps<T>) => {
  const [setObserved, rect] = useResizeObserver<HTMLDivElement>();
  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null);
  const setContainer = useCallback(
    (node: HTMLDivElement | null) => {
      setObserved(node);
      setContainerEl(node);
    },
    [setObserved],
  );

  const [tooltip, setTooltip] = useState<{ left: number; top: number } | null>(
    null,
  );
  const [tooltipDatum, setTooltipDatum] = useState<Record<string, unknown> | null>(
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

  const xDomain = useMemo(() => {
    if (xScaleType === "time") {
      const xValues = series.points
        .map((point) => new Date(point.x as string | number | Date).getTime())
        .filter(Number.isFinite);
      if (xValues.length === 0) {
        return [new Date(0), new Date(1)];
      }
      return [new Date(Math.min(...xValues)), new Date(Math.max(...xValues))];
    }
    const xValues = series.points
      .map((point) => Number(point.x))
      .filter(Number.isFinite);
    if (xValues.length === 0) {
      return [0, 1];
    }
    return [Math.min(...xValues), Math.max(...xValues)];
  }, [series.points, xScaleType]);

  const yDomain = useMemo(
    () => computeDomain([series], { zero: true }),
    [series],
  );
  const xScale = useMemo(() => {
    if (xScaleType === "time") {
      return computeTimeScale(xDomain as [Date, Date], [0, layout.innerWidth]);
    }
    return computeLinearScale(xDomain as [number, number], [0, layout.innerWidth]);
  }, [xDomain, layout.innerWidth, xScaleType]);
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

  const findNearestDatum = useCallback(
    (innerX: number, innerY: number) => {
      if (xKey && xKey !== "") {
        const xValue = xScale.invert(innerX);
        return data.reduce<Record<string, unknown> | null>((acc, item) => {
          if (!acc) return item as Record<string, unknown>;
          const a = Math.abs(Number(acc[xKey]) - Number(xValue));
          const b = Math.abs(Number((item as Record<string, unknown>)[xKey]) - Number(xValue));
          return b < a ? (item as Record<string, unknown>) : acc;
        }, null);
      }

      // Pie-family hit testing when a value field is available.
      const first = data[0] as Record<string, unknown> | undefined;
      const valueKey =
        first && "value" in first
          ? "value"
          : yKey && first && yKey in first
            ? yKey
            : first
              ? Object.keys(first).find((key) => typeof first[key] === "number")
              : undefined;

      if (!first || !valueKey) {
        return null;
      }

      const total = data.reduce(
        (sum, item) =>
          sum + Number((item as Record<string, unknown>)[valueKey] ?? 0),
        0,
      );
      if (!Number.isFinite(total) || total <= 0) {
        return null;
      }

      const cx = layout.innerWidth / 2;
      const cy = layout.innerHeight / 2;
      const outerRadius = Math.max(
        20,
        (Math.min(layout.innerWidth, layout.innerHeight) / 2) * 0.8,
      );
      const dx = innerX - cx;
      const dy = innerY - cy;
      const radius = Math.hypot(dx, dy);
      if (radius > outerRadius + 6) {
        return null;
      }

      let angle = Math.atan2(dx, -dy);
      if (angle < 0) angle += Math.PI * 2;

      const pieGen = d3Pie<Record<string, unknown>>().value((datum) =>
        Number(datum[valueKey]),
      );
      const arcs = pieGen([...(data as Record<string, unknown>[])]);
      const match = arcs.find(
        (arc) => angle >= arc.startAngle && angle < arc.endAngle,
      );
      return (match?.data as Record<string, unknown>) ?? null;
    },
    [data, xKey, yKey, xScale, layout.innerWidth, layout.innerHeight],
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
          tooltipDatum,
          setTooltipDatum,
          xKey,
          yKey,
          container: containerEl,
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={ariaLabel}
          onMouseMove={(event) => {
            const svgBounds = event.currentTarget.getBoundingClientRect();
            const containerBounds =
              containerEl?.getBoundingClientRect() ?? svgBounds;
            const scaleX =
              svgBounds.width > 0 ? layout.width / svgBounds.width : 1;
            const scaleY =
              svgBounds.height > 0 ? layout.height / svgBounds.height : 1;
            const svgX = (event.clientX - svgBounds.left) * scaleX;
            const svgY = (event.clientY - svgBounds.top) * scaleY;
            const innerX = svgX - layout.margin.left;
            const innerY = svgY - layout.margin.top;

            const pointerX = event.clientX - containerBounds.left;
            const pointerY = event.clientY - containerBounds.top;

            const next = calculateTooltipPosition(
              { x: pointerX, y: pointerY },
              {
                containerWidth: containerBounds.width,
                containerHeight: containerBounds.height,
                tooltipWidth: 240,
                tooltipHeight: 120,
              },
            );
            setTooltip(next);
            setTooltipDatum(findNearestDatum(innerX, innerY));
          }}
          onMouseLeave={() => {
            setTooltip(null);
            setTooltipDatum(null);
          }}
        >
          <g transform={`translate(${layout.margin.left}, ${layout.margin.top})`}>
            {children}
          </g>
        </svg>
      </ChartProvider>
    </div>
  );
};

export const createCustomTheme = createTheme;
