import { memo, useMemo, type ReactNode } from "react";
import { buildPieArcs, type DataRecord } from "@visora/core";
import { lightTheme, type VisoraTheme } from "@visora/themes";
import type { PieChartDatum } from "../types";
import type { BaseChartProps } from "../types";
import { ChartRoot } from "../components/ChartRoot";
import { useChartContext } from "../context/ChartContext";
import {
  ChartArea,
  ChartAxis,
  ChartBar,
  ChartGrid,
  ChartLine,
  ChartScatter,
  ChartTooltip,
} from "../components/ChartPrimitives";

type CartesianProps<T extends DataRecord> = BaseChartProps<T> & {
  showGrid?: boolean;
  showAxis?: boolean;
  showTooltip?: boolean;
  renderTooltip?: (position: { left: number; top: number }) => ReactNode;
};

type CartesianFrameProps<T extends DataRecord> = CartesianProps<T> & {
  marks: ReactNode;
};

const CartesianFrame = <T extends DataRecord>({
  marks,
  children,
  showGrid = true,
  showAxis = true,
  showTooltip = true,
  renderTooltip,
  ...rootProps
}: CartesianFrameProps<T>) => (
  <ChartRoot {...rootProps}>
    {showGrid ? <ChartGrid /> : null}
    {showAxis ? <ChartAxis /> : null}
    {marks}
    {showTooltip ? (
      <ChartTooltip {...(renderTooltip ? { render: renderTooltip } : {})} />
    ) : null}
    {children}
  </ChartRoot>
);

export const LineChart = <T extends DataRecord>(props: CartesianProps<T>) => (
  <CartesianFrame
    {...props}
    marks={
      <ChartLine xKey={props.xKey} yKey={props.yKey} color={props.color} />
    }
  />
);

export const AreaChart = <T extends DataRecord>(props: CartesianProps<T>) => (
  <CartesianFrame
    {...props}
    marks={
      <>
        <ChartArea xKey={props.xKey} yKey={props.yKey} color={props.color} />
        <ChartLine xKey={props.xKey} yKey={props.yKey} color={props.color} />
      </>
    }
  />
);

export const BarChart = <T extends DataRecord>(props: CartesianProps<T>) => (
  <CartesianFrame
    {...props}
    marks={<ChartBar xKey={props.xKey} yKey={props.yKey} color={props.color} />}
  />
);

export const StackedBarChart = BarChart;

export const ScatterPlot = <T extends DataRecord>(props: CartesianProps<T>) => (
  <CartesianFrame
    {...props}
    marks={
      <ChartScatter xKey={props.xKey} yKey={props.yKey} color={props.color} />
    }
  />
);

export const BubbleChart = <T extends DataRecord>(props: CartesianProps<T>) => (
  <CartesianFrame
    {...props}
    marks={
      <BubbleMarks
        xKey={props.xKey}
        yKey={props.yKey}
        {...(props.color ? { color: props.color } : {})}
      />
    }
  />
);

const TimelineTicks = <T extends DataRecord>({
  xKey,
  yKey,
}: {
  xKey: Extract<keyof T, string>;
  yKey: Extract<keyof T, string>;
}) => {
  const { data, xScale, layout, theme, color } = useChartContext<T>();
  const values = data.map((d) => Number(d[yKey]) || 0);
  const maxValue = Math.max(1, ...values);
  const minValue = Math.min(0, ...values);
  const baseline = Math.max(28, layout.innerHeight * 0.62);
  const span = Math.max(24, baseline - 20);

  const markerY = (value: number) => {
    const ratio = (value - minValue) / Math.max(1, maxValue - minValue);
    return baseline - ratio * span;
  };

  return (
    <g>
      <line
        x1={0}
        y1={baseline}
        x2={layout.innerWidth}
        y2={baseline}
        stroke={theme.tokens.colors.border}
        strokeWidth={1.5}
      />
      {data.map((d, index) => {
        const xValue = Number(d[xKey]);
        const yValue = Number(d[yKey]);
        if (!Number.isFinite(xValue) || !Number.isFinite(yValue)) {
          return null;
        }
        const x = xScale(xValue);
        const y = markerY(yValue);
        const markerSize =
          5 + ((yValue - minValue) / Math.max(1, maxValue - minValue)) * 6;

        return (
          <g key={`${String(d[xKey])}-${index}`}>
            <line
              x1={x}
              y1={baseline}
              x2={x}
              y2={y}
              stroke={theme.tokens.colors.border}
              strokeOpacity={0.45}
              strokeDasharray="3 3"
            />
            <circle
              cx={x}
              cy={y}
              r={markerSize}
              fill={color}
              fillOpacity={0.24}
              stroke={color}
              strokeWidth={2}
            />
            <text
              x={x}
              y={y - markerSize - 8}
              textAnchor="middle"
              fontSize={10}
              fill={theme.tokens.colors.muted}
            >
              {String(yValue)}
            </text>
            <text
              x={x}
              y={baseline + 16}
              textAnchor="middle"
              fontSize={11}
              fill={theme.tokens.colors.muted}
            >
              {String(d[xKey])}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export const TimelineChart = <T extends DataRecord>(
  props: CartesianProps<T>,
) => (
  <CartesianFrame
    {...props}
    showGrid={props.showGrid ?? false}
    showAxis={props.showAxis ?? false}
    marks={
      <>
        <TimelineTicks xKey={props.xKey} yKey={props.yKey} />
      </>
    }
  />
);
export const RealtimeChart = LineChart;

export const Sparkline = <T extends DataRecord>(props: CartesianProps<T>) => (
  <CartesianFrame
    {...props}
    height={props.height ?? 80}
    showGrid={false}
    showAxis={false}
    showTooltip={props.showTooltip ?? false}
    marks={
      <ChartLine xKey={props.xKey} yKey={props.yKey} color={props.color} />
    }
  />
);

type PieProps = {
  data: readonly PieChartDatum[];
  width?: number;
  height?: number;
  innerRadius?: number;
  ariaLabel?: string;
  color?: string;
  theme?: VisoraTheme;
  children?: ReactNode;
};

type FunnelOptions = {
  colors?: readonly string[];
  gap?: number;
  minStageWidth?: number;
  showLabels?: boolean;
  labelFormatter?: (params: {
    label: string;
    value: number;
    index: number;
  }) => string;
};

type FunnelProps<T extends DataRecord> = CartesianProps<T> & {
  funnelOptions?: FunnelOptions;
};

type GaugeOptions = {
  colors?: readonly string[];
  trackColor?: string;
  valueIndex?: number;
  thickness?: number;
  showNeedle?: boolean;
  showValueLabel?: boolean;
  valueFormatter?: (ratio: number) => string;
};

type GaugeProps = PieProps & {
  gaugeOptions?: GaugeOptions;
};

const PieBase = memo(
  ({
    data,
    width = 360,
    height = 280,
    innerRadius = 0,
    ariaLabel = "Pie chart",
    children,
  }: PieProps) => {
    const outerRadius = Math.min(width, height) * 0.38;
    const arcs = useMemo(
      () =>
        buildPieArcs(
          data.map((d) => ({ id: d.label, value: d.value })),
          innerRadius,
          outerRadius,
        ),
      [data, innerRadius, outerRadius],
    );

    return (
      <svg width={width} height={height} role="img" aria-label={ariaLabel}>
        <g transform={`translate(${width / 2}, ${height / 2})`}>
          {arcs.map((path, index) => (
            <path
              key={data[index]?.label ?? index}
              d={path}
              fill={data[index]?.color ?? `hsl(${(index * 61) % 360} 70% 46%)`}
            />
          ))}
        </g>
        <g transform="translate(12, 12)">
          {data.map((entry, index) => (
            <g key={entry.label} transform={`translate(0, ${index * 18})`}>
              <circle
                cx={6}
                cy={6}
                r={5}
                fill={entry.color ?? `hsl(${(index * 61) % 360} 70% 46%)`}
              />
              <text x={18} y={10} fontSize={12} fill="#6b7e83">
                {entry.label}
              </text>
            </g>
          ))}
        </g>
        {children}
      </svg>
    );
  },
);
PieBase.displayName = "PieBase";

export const PieChart = (props: PieProps) => (
  <PieBase {...props} innerRadius={0} />
);
export const DonutChart = (props: PieProps) => (
  <PieBase {...props} innerRadius={props.innerRadius ?? 48} />
);

export const MixedChart = <T extends DataRecord>(props: CartesianProps<T>) => (
  <CartesianFrame
    {...props}
    marks={
      <>
        <ChartBar xKey={props.xKey} yKey={props.yKey} color="#2563eb" />
        <ChartLine xKey={props.xKey} yKey={props.yKey} color="#c2410c" />
      </>
    }
  />
);

export const RadarChart = <T extends DataRecord>(props: CartesianProps<T>) => (
  <RadarSurface {...props} />
);
export const Heatmap = <T extends DataRecord>(props: CartesianProps<T>) => (
  <BarChart {...props} />
);
export const Treemap = <T extends DataRecord>(props: CartesianProps<T>) => (
  <BarChart {...props} />
);
export const CandlestickChart = <T extends DataRecord>(
  props: CartesianProps<T>,
) => <CandlestickSurface {...props} />;
export const FunnelChart = <T extends DataRecord>(props: FunnelProps<T>) => (
  <FunnelSurface {...props} />
);
export const GaugeChart = (props: GaugeProps) => <GaugeSurface {...props} />;
export const RadialBarChart = (props: PieProps) => (
  <RadialBarSurface {...props} />
);

const BubbleMarks = <T extends DataRecord>({
  xKey,
  yKey,
  color,
}: {
  xKey: Extract<keyof T, string>;
  yKey: Extract<keyof T, string>;
  color?: string;
}) => {
  const { data, xScale, yScale } = useChartContext<T>();
  const maxY = Math.max(1, ...data.map((d) => Number(d[yKey]) || 0));

  return (
    <g>
      {data.map((d, i) => {
        const x = xScale(Number(d[xKey]));
        const y = yScale(Number(d[yKey]));
        const r = Math.max(4, (Number(d[yKey]) / maxY) * 16);
        return (
          <circle
            key={`${i}-${String(d[xKey])}`}
            cx={x}
            cy={y}
            r={r}
            fill={color ?? "#0ea5e9"}
            fillOpacity={0.5}
            stroke={color ?? "#0284c7"}
            strokeWidth={1}
          />
        );
      })}
    </g>
  );
};

const FunnelSurface = <T extends DataRecord>({
  data,
  xKey,
  yKey,
  width = 360,
  height = 280,
  ariaLabel = "Funnel chart",
  theme,
  funnelOptions,
}: FunnelProps<T>) => {
  const resolvedTheme = theme ?? lightTheme;
  const palette =
    funnelOptions?.colors ?? resolvedTheme.tokens.colors.series ?? [];
  const gap = Math.max(0, funnelOptions?.gap ?? 8);
  const minStageWidth = Math.max(8, funnelOptions?.minStageWidth ?? 24);
  const showLabels = funnelOptions?.showLabels ?? true;
  const labelFormatter = funnelOptions?.labelFormatter;

  const stages = data
    .map((d) => ({
      label: String(d[xKey]),
      value: Math.max(0, Number(d[yKey]) || 0),
    }))
    .filter((d) => Number.isFinite(d.value));

  const max = Math.max(1, ...stages.map((s) => s.value));
  const innerWidth = width - 96;
  const topOffset = 20;
  const step = Math.max(1, stages.length);
  const rowH = (height - 64) / step;
  const stageWidthsSafe: number[] = [];
  stages.forEach((stage, i) => {
    const raw = (stage.value / max) * innerWidth;
    if (i === 0) {
      stageWidthsSafe.push(Math.max(30, raw));
      return;
    }
    const prev = stageWidthsSafe[i - 1] ?? raw;
    stageWidthsSafe.push(Math.max(minStageWidth, Math.min(prev, raw)));
  });

  return (
    <svg width={width} height={height} role="img" aria-label={ariaLabel}>
      <g transform={`translate(48,${topOffset})`}>
        {stages.map((stage, i) => {
          const topWidth = stageWidthsSafe[i - 1] ?? stageWidthsSafe[0] ?? 24;
          const bottomWidth = stageWidthsSafe[i] ?? 24;
          const y = i * rowH;
          const xTop = (innerWidth - topWidth) / 2;
          const xBottom = (innerWidth - bottomWidth) / 2;
          const stageHeight = Math.max(4, rowH - gap);
          const yBottom = y + stageHeight;
          const path = `M ${xTop} ${y} L ${xTop + topWidth} ${y} L ${xBottom + bottomWidth} ${yBottom} L ${xBottom} ${yBottom} Z`;
          const fillColor =
            palette[i % Math.max(1, palette.length)] ??
            `hsl(${(i * 41) % 360} 68% 45%)`;
          const labelText = labelFormatter
            ? labelFormatter({
                label: stage.label,
                value: stage.value,
                index: i,
              })
            : `${stage.label}: ${stage.value}`;
          return (
            <g key={stage.label + i}>
              <path d={path} fill={fillColor} opacity={0.93} />
              {showLabels ? (
                <text
                  x={innerWidth / 2}
                  y={y + stageHeight / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={11}
                  fill={resolvedTheme.tokens.colors.background}
                >
                  {labelText}
                </text>
              ) : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

const CandlestickSurface = <T extends DataRecord>({
  data,
  xKey,
  yKey,
  width = 360,
  height = 280,
  ariaLabel = "Candlestick chart",
}: CartesianProps<T>) => {
  const values = data.map((d) => Number(d[yKey]) || 0);
  const max = Math.max(1, ...values);
  const min = Math.min(0, ...values);
  const plotH = height - 28;
  const barGap = (width - 28) / Math.max(1, data.length);
  const yMap = (v: number) =>
    14 + ((max - v) / Math.max(1, max - min)) * (plotH - 14);

  return (
    <svg width={width} height={height} role="img" aria-label={ariaLabel}>
      {data.map((d, i) => {
        const close = Number(d[yKey]) || 0;
        const open =
          i === 0
            ? close * 0.92
            : (Number(data[i - 1]?.[yKey]) || close) * 0.98;
        const high = Math.max(open, close) * 1.06;
        const low = Math.min(open, close) * 0.94;
        const x = 16 + i * barGap + barGap / 2;
        const up = close >= open;
        const fill = up ? "#0f766e" : "#dc2626";
        return (
          <g key={`${String(d[xKey])}-${i}`}>
            <line
              x1={x}
              y1={yMap(high)}
              x2={x}
              y2={yMap(low)}
              stroke="#334a4f"
              strokeWidth={2}
            />
            <rect
              x={x - 8}
              y={Math.min(yMap(open), yMap(close))}
              width={16}
              height={Math.max(6, Math.abs(yMap(open) - yMap(close)))}
              fill={fill}
              opacity={0.9}
            />
          </g>
        );
      })}
    </svg>
  );
};

const RadarSurface = <T extends DataRecord>({
  data,
  xKey,
  yKey,
  width = 360,
  height = 280,
  ariaLabel = "Radar chart",
}: CartesianProps<T>) => {
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.34;
  const values = data.map((d) => Number(d[yKey]) || 0);
  const max = Math.max(1, ...values);

  const pointAt = (index: number, scale = 1) => {
    const angle =
      -Math.PI / 2 + (index / Math.max(1, data.length)) * Math.PI * 2;
    return {
      x: cx + Math.cos(angle) * radius * scale,
      y: cy + Math.sin(angle) * radius * scale,
    };
  };

  const polygon = data
    .map((d, i) => {
      const valueScale = (Number(d[yKey]) || 0) / max;
      const p = pointAt(i, valueScale);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height} role="img" aria-label={ariaLabel}>
      {[1, 0.75, 0.5, 0.25].map((scale) => (
        <polygon
          key={scale}
          points={data
            .map((_, i) => {
              const p = pointAt(i, scale);
              return `${p.x},${p.y}`;
            })
            .join(" ")}
          fill="none"
          stroke="#d5e0e2"
        />
      ))}
      <polygon
        points={polygon}
        fill="#0ea5e933"
        stroke="#0284c7"
        strokeWidth={2}
      />
      {data.map((d, i) => {
        const p = pointAt(i, 1.08);
        return (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            fontSize={11}
            fill="#5b6f74"
          >
            {String(d[xKey])}
          </text>
        );
      })}
    </svg>
  );
};

const arcPath = (
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) => {
  const sx = cx + Math.cos(startAngle) * r;
  const sy = cy + Math.sin(startAngle) * r;
  const ex = cx + Math.cos(endAngle) * r;
  const ey = cy + Math.sin(endAngle) * r;
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  return `M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 1 ${ex} ${ey}`;
};

const GaugeSurface = ({
  data,
  width = 360,
  height = 220,
  ariaLabel = "Gauge chart",
  color,
  theme,
  gaugeOptions,
}: GaugeProps) => {
  const resolvedTheme = theme ?? lightTheme;
  const palette =
    gaugeOptions?.colors ?? resolvedTheme.tokens.colors.series ?? [];
  const thickness = Math.max(6, gaugeOptions?.thickness ?? 18);
  const trackColor =
    gaugeOptions?.trackColor ?? resolvedTheme.tokens.colors.border;
  const valueIndex = Math.max(0, gaugeOptions?.valueIndex ?? 0);
  const showNeedle = gaugeOptions?.showNeedle ?? true;
  const showValueLabel = gaugeOptions?.showValueLabel ?? true;

  const sum = Math.max(
    1,
    data.reduce((acc, d) => acc + d.value, 0),
  );
  const rawValue = Math.max(0, data[valueIndex]?.value ?? 0);
  // If only one value is provided, treat it as percent-like value out of 100.
  const ratioBase = data.length <= 1 ? 100 : sum;
  const ratio = Math.min(1, Math.max(0, rawValue / Math.max(1, ratioBase)));
  const cx = width / 2;
  const cy = height - 28;
  const r = Math.min(width * 0.36, height * 0.72);
  const start = Math.PI;
  const end = 0;
  // Gauge should sweep over the upper semicircle from left (pi) to right (0).
  const valueEnd = start - Math.PI * ratio;

  const gaugeArcPath = (
    startAngle: number,
    endAngle: number,
    radius: number,
  ) => {
    const sx = cx + Math.cos(startAngle) * radius;
    const sy = cy - Math.sin(startAngle) * radius;
    const ex = cx + Math.cos(endAngle) * radius;
    const ey = cy - Math.sin(endAngle) * radius;
    const largeArc = Math.abs(endAngle - startAngle) > Math.PI ? 1 : 0;
    return `M ${sx} ${sy} A ${radius} ${radius} 0 ${largeArc} 1 ${ex} ${ey}`;
  };

  let cursor = start;
  const segmented = data.slice(0, 4).map((item, i) => {
    const segment = (item.value / sum) * Math.PI;
    const next = cursor - segment;
    const color =
      palette[i % Math.max(1, palette.length)] ??
      item.color ??
      `hsl(${(i * 53) % 360} 70% 45%)`;
    const seg = { start: cursor, end: next, color };
    cursor = next;
    return seg;
  });

  return (
    <svg width={width} height={height} role="img" aria-label={ariaLabel}>
      {segmented.map((seg, i) => (
        <path
          key={i}
          d={gaugeArcPath(seg.start, seg.end, r)}
          stroke={seg.color}
          strokeWidth={thickness}
          fill="none"
          strokeLinecap="round"
          opacity={0.18}
        />
      ))}
      <path
        d={gaugeArcPath(start, end, r)}
        stroke={trackColor}
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={gaugeArcPath(start, valueEnd, r)}
        stroke={
          palette[valueIndex % Math.max(1, palette.length)] ??
          color ??
          resolvedTheme.tokens.colors.accent
        }
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      {showNeedle ? (
        <line
          x1={cx}
          y1={cy}
          x2={cx + Math.cos(valueEnd) * (r - 8)}
          y2={cy - Math.sin(valueEnd) * (r - 8)}
          stroke={resolvedTheme.tokens.colors.foreground}
          strokeWidth={3}
        />
      ) : null}
      <circle
        cx={cx}
        cy={cy}
        r={6}
        fill={resolvedTheme.tokens.colors.foreground}
      />
      {showValueLabel ? (
        <text
          x={cx}
          y={cy - 12}
          textAnchor="middle"
          fontSize={24}
          fill={resolvedTheme.tokens.colors.foreground}
        >
          {gaugeOptions?.valueFormatter
            ? gaugeOptions.valueFormatter(ratio)
            : `${Math.round(ratio * 100)}%`}
        </text>
      ) : null}
    </svg>
  );
};

const RadialBarSurface = ({
  data,
  width = 360,
  height = 260,
  ariaLabel = "Radial bar chart",
}: PieProps) => {
  const cx = width / 2;
  const cy = height / 2;
  const max = Math.max(1, ...data.map((d) => d.value));
  const start = -Math.PI / 2;

  return (
    <svg width={width} height={height} role="img" aria-label={ariaLabel}>
      {data.slice(0, 4).map((item, i) => {
        const r = 38 + i * 22;
        const ratio = Math.min(1, Math.max(0, item.value / max));
        const end = start + Math.PI * 2 * ratio;
        const color = item.color ?? `hsl(${(i * 67) % 360} 70% 45%)`;
        return (
          <g key={item.label}>
            <path
              d={arcPath(cx, cy, r, start, start + Math.PI * 2)}
              stroke="#e5edf0"
              strokeWidth={14}
              fill="none"
            />
            <path
              d={arcPath(cx, cy, r, start, end)}
              stroke={color}
              strokeWidth={14}
              fill="none"
            />
          </g>
        );
      })}
    </svg>
  );
};
