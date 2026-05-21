import type { FC } from "react";
import { memo, useMemo, type ReactNode } from "react";
import {
  area,
  line as d3Line,
  pie as d3Pie,
  arc as d3Arc,
  curveCatmullRom,
  curveStep,
} from "d3-shape";
import { motion } from "framer-motion";
import {
  buildAreaPath,
  buildLinePath,
  computeTicks,
  normalizeSeries,
  type DataRecord,
} from "@visora/core";
import { useReducedMotionPreference } from "@visora/hooks";
import { fadeUpPreset, withReducedMotion } from "@visora/animations";
import { useChartContext } from "../context/ChartContext";

// ChartGrid: simple grid lines for charts
export const ChartGrid = memo(() => {
  const { layout, xScale, yScale, theme } = useChartContext();
  // Compute ticks for grid lines (use scale domains as tuple)
  const xDomain = xScale.domain();
  const yDomain = yScale.domain();
  const xTicks =
    xDomain[0] !== undefined && xDomain[1] !== undefined
      ? computeTicks([xDomain[0], xDomain[1]], 5)
      : [];
  const yTicks =
    yDomain[0] !== undefined && yDomain[1] !== undefined
      ? computeTicks([yDomain[0], yDomain[1]], 5)
      : [];
  return (
    <g>
      {/* Vertical grid lines */}
      {xTicks.map((tick, i) => (
        <line
          key={`x-${i}`}
          x1={xScale(tick)}
          y1={0}
          x2={xScale(tick)}
          y2={layout.innerHeight}
          stroke={theme.tokens.colors.border}
          strokeOpacity={0.15}
          strokeDasharray="2 4"
        />
      ))}
      {/* Horizontal grid lines */}
      {yTicks.map((tick, i) => (
        <line
          key={`y-${i}`}
          x1={0}
          y1={yScale(tick)}
          x2={layout.innerWidth}
          y2={yScale(tick)}
          stroke={theme.tokens.colors.border}
          strokeOpacity={0.15}
          strokeDasharray="2 4"
        />
      ))}
    </g>
  );
});

type SeriesPrimitiveProps<T extends GenericDatum> = {
  xKey: Extract<keyof T, string>;
  yKey: Extract<keyof T, string>;
  color?: string | undefined;
};

type GenericDatum = DataRecord;
// --- Scaffolded chart primitives for all registry kinds ---
// TODO: Implement each chart kind with real rendering logic
export const ChartStackedBar = <T extends GenericDatum>({
  seriesKeys,
  xKey,
  colors = [],
}: {
  seriesKeys: string[];
  xKey: string;
  colors?: string[];
}) => {
  const {
    data,
    xScale,
    yScale,
    layout,
    color: defaultColor,
  } = useChartContext<T>();
  const barWidth = Math.max(
    6,
    layout.innerWidth / Math.max(1, data.length * 1.8),
  );
  // Compute stacked bars
  const stacks = seriesKeys.map((yKey) =>
    normalizeSeries({ id: yKey, data, xKey, yKey }),
  );
  const n = stacks.length;
  const base = Array(stacks[0]?.points.length ?? 0).fill(0);
  return (
    <g>
      {stacks[0]?.points.map((_, i) => {
        let y0 = layout.innerHeight;
        return stacks.map((series, j) => {
          const pt = series.points[i];
          if (!pt) return null;
          const x = xScale(Number(pt.x)) - barWidth / 2;
          const y = yScale(base[i] + pt.y);
          const height = Math.max(0, y0 - y);
          y0 = y;
          base[i] += pt.y;
          return (
            <rect
              key={`${i}-${series.id}`}
              x={x}
              y={y}
              width={barWidth}
              height={height}
              fill={colors[j] ?? defaultColor}
              opacity={0.9}
              tabIndex={0}
              aria-label={`StackedBar value ${pt.y}`}
            />
          );
        });
      })}
    </g>
  );
};

export const ChartMultiLine = <T extends GenericDatum>({
  seriesKeys,
  xKey,
  colors = [],
}: {
  seriesKeys: string[];
  xKey: string;
  colors?: string[];
}) => {
  const { data, xScale, yScale, color: defaultColor } = useChartContext<T>();
  return (
    <g>
      {seriesKeys.map((yKey, i) => {
        const series = normalizeSeries({ id: yKey, data, xKey, yKey });
        const path = buildLinePath(series.points, xScale, yScale);
        return (
          <path
            key={yKey}
            d={path}
            fill="none"
            stroke={colors[i] ?? defaultColor}
            strokeWidth={2}
          />
        );
      })}
    </g>
  );
};
export const ChartStackedArea = <T extends GenericDatum>({
  seriesKeys,
  xKey,
  colors = [],
}: {
  seriesKeys: string[];
  xKey: string;
  colors?: string[];
}) => {
  const { data, xScale, yScale, color: defaultColor } = useChartContext<T>();
  // Simple stacked area: sum previous series for baseline
  const stack = seriesKeys.map((yKey) =>
    normalizeSeries({ id: yKey, data, xKey, yKey }),
  );
  const n = stack.length;
  const base = Array(stack[0]?.points.length ?? 0).fill(0);
  return (
    <g>
      {stack.map((series, i) => {
        const prev = [...base];
        const areaPoints = series.points.map((pt, j) => ({
          x: pt.x,
          y0: prev[j],
          y1: prev[j] + pt.y,
        }));
        // Update base for next stack
        areaPoints.forEach((pt, j) => (base[j] += series.points[j]?.y ?? 0));
        // Area path
        const areaPath =
          area<any>()
            .x((d) => xScale(Number(d.x)))
            .y0((d) => yScale(d.y0))
            .y1((d) => yScale(d.y1))(areaPoints as unknown as any[]) ?? "";
        return (
          <path
            key={series.id}
            d={areaPath}
            fill={colors[i] ?? defaultColor}
            fillOpacity={0.2}
            stroke="none"
          />
        );
      })}
    </g>
  );
};
export const ChartStepLine = <T extends GenericDatum>({
  xKey,
  yKey,
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, color: defaultColor } = useChartContext<T>();
  const series = normalizeSeries({ id: "step", data, xKey, yKey });
  const path = d3Line<any>()
    .x((d) => xScale(Number(d.x)))
    .y((d) => yScale(d.y))
    .curve(curveStep)(series.points as any);
  return (
    <path
      d={path ?? ""}
      fill="none"
      stroke={color ?? defaultColor}
      strokeWidth={2}
    />
  );
};
export const ChartHorizontalBar = <T extends GenericDatum>({
  xKey,
  yKey,
  color,
}: SeriesPrimitiveProps<T>) => {
  const {
    data,
    xScale,
    yScale,
    layout,
    color: defaultColor,
  } = useChartContext<T>();
  const barHeight = Math.max(
    6,
    layout.innerHeight / Math.max(1, data.length * 1.8),
  );
  const series = normalizeSeries({ id: "hbar", data, xKey, yKey });
  return (
    <g>
      {series.points.map((point, index) => {
        const y = yScale(Number(point.x)) - barHeight / 2;
        const x = xScale(0);
        const width = xScale(point.y) - x;
        return (
          <rect
            key={`${index}-${point.x}`}
            x={x}
            y={y}
            width={width}
            height={barHeight}
            fill={color ?? defaultColor}
            opacity={0.9}
            tabIndex={0}
            aria-label={`HorizontalBar value ${point.y}`}
          />
        );
      })}
    </g>
  );
};
export const ChartGroupedBar = <T extends GenericDatum>({
  seriesKeys,
  xKey,
  colors = [],
}: {
  seriesKeys: string[];
  xKey: string;
  colors?: string[];
}) => {
  const {
    data,
    xScale,
    yScale,
    layout,
    color: defaultColor,
  } = useChartContext<T>();
  const groupWidth = Math.max(12, layout.innerWidth / Math.max(1, data.length));
  const barWidth = groupWidth / Math.max(1, seriesKeys.length);
  return (
    <g>
      {data.map((d, i) =>
        seriesKeys.map((yKey, j) => {
          const x = xScale(Number(d[xKey])) - groupWidth / 2 + j * barWidth;
          const y = yScale(Number(d[yKey]));
          return (
            <rect
              key={`${i}-${yKey}`}
              x={x}
              y={y}
              width={barWidth}
              height={Math.max(0, layout.innerHeight - y)}
              fill={colors[j] ?? defaultColor}
              opacity={0.9}
              tabIndex={0}
              aria-label={`GroupedBar value ${d[yKey]}`}
            />
          );
        }),
      )}
    </g>
  );
};
export const ChartMixed: FC = () => <g>{/* TODO: Mixed chart */}</g>;
export const ChartCombo: FC = () => <g>{/* TODO: Combo chart */}</g>;
export const ChartPie = <T extends GenericDatum>({
  valueKey,
  labelKey,
  colors = [],
}: {
  valueKey: string;
  labelKey: string;
  colors?: string[];
}) => {
  const { data, color: defaultColor } = useChartContext<T>();
  const pieGen = d3Pie<any>().value((d) => d[valueKey]);
  const arcs = pieGen([...data]);
  const arcGen = d3Arc<any>().innerRadius(0).outerRadius(80);
  return (
    <g transform="translate(100,100)">
      {arcs.map((arc, i) => (
        <path
          key={i}
          d={arcGen(arc) ?? ""}
          fill={colors[i] ?? defaultColor}
          stroke="#fff"
          strokeWidth={1}
        />
      ))}
    </g>
  );
};
export const ChartDonut = <T extends GenericDatum>({
  valueKey,
  labelKey,
  colors = [],
}: {
  valueKey: string;
  labelKey: string;
  colors?: string[];
}) => {
  const { data, color: defaultColor } = useChartContext<T>();
  const pieGen = d3Pie<any>().value((d) => d[valueKey]);
  const arcs = pieGen([...data]);
  const arcGen = d3Arc<any>().innerRadius(40).outerRadius(80);
  return (
    <g transform="translate(100,100)">
      {arcs.map((arc, i) => (
        <path
          key={i}
          d={arcGen(arc) ?? ""}
          fill={colors[i] ?? defaultColor}
          stroke="#fff"
          strokeWidth={1}
        />
      ))}
    </g>
  );
};
export const ChartPolarArea: FC = () => (
  <g>{/* TODO: PolarArea chart (TODO: implement real logic) */}</g>
);
export const ChartRadialBar: FC = () => <g>{/* TODO: RadialBar chart */}</g>;
export const ChartGauge: FC = () => <g>{/* TODO: Gauge chart */}</g>;
export const ChartRadar: FC = () => <g>{/* TODO: Radar chart */}</g>;
export const ChartBubble: FC = () => <g>{/* TODO: Bubble chart */}</g>;
export const ChartHistogram: FC = () => <g>{/* TODO: Histogram chart */}</g>;
export const ChartBoxPlot: FC = () => <g>{/* TODO: BoxPlot chart */}</g>;
export const ChartViolinPlot: FC = () => <g>{/* TODO: ViolinPlot chart */}</g>;
export const ChartHeatmap: FC = () => <g>{/* TODO: Heatmap chart */}</g>;
export const ChartTreemap: FC = () => <g>{/* TODO: Treemap chart */}</g>;
export const ChartSunburst: FC = () => <g>{/* TODO: Sunburst chart */}</g>;

export const ChartAxis = memo(() => {
  const { layout, theme } = useChartContext();

  return (
    <g>
      <line
        x1={0}
        y1={layout.innerHeight}
        x2={layout.innerWidth}
        y2={layout.innerHeight}
        stroke={theme.tokens.colors.border}
      />
    </g>
  );
});

export const ChartLine = <T extends GenericDatum>({
  xKey,
  yKey,
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, color: defaultColor } = useChartContext<T>();
  const path = useMemo(() => {
    const series = normalizeSeries({ id: "line", data, xKey, yKey });
    return buildLinePath(series.points, xScale, yScale);
  }, [data, xKey, yKey, xScale, yScale]);
  return (
    <path d={path} fill="none" stroke={color ?? defaultColor} strokeWidth={2} />
  );
};

export const ChartArea = <T extends GenericDatum>({
  xKey,
  yKey,
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, color: defaultColor } = useChartContext<T>();

  const path = useMemo(() => {
    const series = normalizeSeries({ id: "area", data, xKey, yKey });
    return buildAreaPath(series.points, xScale, yScale, 0);
  }, [data, xKey, yKey, xScale, yScale]);

  return (
    <path
      d={path}
      fill={color ?? defaultColor}
      fillOpacity={0.2}
      stroke="none"
    />
  );
};

export const ChartBar = <T extends GenericDatum>({
  xKey,
  yKey,
  color,
}: SeriesPrimitiveProps<T>) => {
  const {
    data,
    xScale,
    yScale,
    layout,
    color: defaultColor,
  } = useChartContext<T>();
  const barWidth = Math.max(
    6,
    layout.innerWidth / Math.max(1, data.length * 1.8),
  );

  const series = useMemo(
    () => normalizeSeries({ id: "bar", data, xKey, yKey }),
    [data, xKey, yKey],
  );

  return (
    <g>
      {series.points.map((point, index) => {
        const x = xScale(Number(point.x)) - barWidth / 2;
        const y = yScale(point.y);
        return (
          <rect
            key={`${index}-${point.x}`}
            x={x}
            y={y}
            width={barWidth}
            height={Math.max(0, layout.innerHeight - y)}
            fill={color ?? defaultColor}
            opacity={0.9}
            tabIndex={0}
            aria-label={`Bar value ${point.y}`}
          />
        );
      })}
    </g>
  );
};

export const ChartScatter = <T extends GenericDatum>({
  xKey,
  yKey,
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, xScale, yScale, color: defaultColor } = useChartContext<T>();
  const series = useMemo(
    () => normalizeSeries({ id: "scatter", data, xKey, yKey }),
    [data, xKey, yKey],
  );

  return (
    <g>
      {series.points.map((point, index) => (
        <circle
          key={`${index}-${point.x}`}
          cx={xScale(Number(point.x))}
          cy={yScale(point.y)}
          r={4}
          fill={color ?? defaultColor}
          tabIndex={0}
          aria-label={`Point x ${point.x} y ${point.y}`}
        />
      ))}
    </g>
  );
};

export const ChartLegend = ({ labels }: { labels: readonly string[] }) => {
  const { theme, color } = useChartContext();

  return (
    <foreignObject x={0} y={0} width={220} height={32}>
      <div
        style={{
          display: "flex",
          gap: 12,
          fontSize: theme.tokens.typography.sizeSm,
          color: theme.tokens.colors.muted,
        }}
      >
        {labels.map((label) => (
          <span
            key={label}
            style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: color,
                display: "inline-block",
              }}
            />
            {label}
          </span>
        ))}
      </div>
    </foreignObject>
  );
};

export const ChartTooltip = ({
  render,
}: {
  render?: (position: { left: number; top: number }) => ReactNode;
}) => {
  const { tooltip, theme } = useChartContext();
  if (!tooltip) {
    return null;
  }

  return (
    <foreignObject x={tooltip.left} y={tooltip.top} width={150} height={56}>
      <div
        role="status"
        aria-live="polite"
        style={{
          background: theme.tokens.colors.background,
          color: theme.tokens.colors.foreground,
          border: `1px solid ${theme.tokens.colors.border}`,
          borderRadius: theme.tokens.radius.md,
          padding: 8,
          fontSize: theme.tokens.typography.sizeSm,
        }}
      >
        {render?.(tooltip) ??
          `x: ${Math.round(tooltip.left)}, y: ${Math.round(tooltip.top)}`}
      </div>
    </foreignObject>
  );
};
