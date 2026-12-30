import { createPortal } from "react-dom";
import { useRef, type ReactNode } from "react";
import { useChartContext } from "../../context/ChartContext";

const formatValue = (value: unknown): string => {
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return String(value);
    return Number.isInteger(value) ? String(value) : value.toFixed(2);
  }
  if (value instanceof Date) return value.toLocaleDateString();
  if (value === null || value === undefined) return "—";
  return String(value);
};

export const ChartTooltip = ({
  render,
}: {
  render?: (position: {
    left: number;
    top: number;
    datum: Record<string, unknown> | null;
  }) => ReactNode;
}) => {
  const {
    tooltip,
    tooltipDatum,
    theme,
    container,
    xKey,
    yKey,
    xScale,
    yScale,
    layout,
  } = useChartContext();
  const tooltipRef = useRef<HTMLDivElement>(null);

  if (!tooltip) {
    return null;
  }

  // Active data point marker for cartesian charts.
  let markerX: number | null = null;
  let markerY: number | null = null;
  if (
    tooltipDatum &&
    xKey &&
    xKey !== "" &&
    Number.isFinite(Number(tooltipDatum[xKey])) &&
    Number.isFinite(Number(tooltipDatum[yKey]))
  ) {
    markerX = xScale(Number(tooltipDatum[xKey]));
    markerY = yScale(Number(tooltipDatum[yKey]));
  }

  const colorValue =
    tooltipDatum && typeof tooltipDatum.color === "string"
      ? tooltipDatum.color
      : null;

  const title =
    tooltipDatum && xKey && xKey !== "" && tooltipDatum[xKey] != null
      ? formatValue(tooltipDatum[xKey])
      : tooltipDatum &&
          (tooltipDatum.label ?? tooltipDatum.name ?? tooltipDatum.title) != null
        ? String(
            tooltipDatum.label ?? tooltipDatum.name ?? tooltipDatum.title,
          )
        : null;

  const excluded = new Set<string>();
  if (xKey && xKey !== "") excluded.add(xKey);
  if (colorValue) excluded.add("color");

  const rows =
    tooltipDatum
      ? Object.entries(tooltipDatum).filter(([key]) => !excluded.has(key))
      : [];

  const defaultContent = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        minWidth: 120,
        maxWidth: 240,
      }}
    >
      {tooltipDatum ? (
        <>
          {title && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontWeight: 600,
                fontSize: theme.tokens.typography.sizeSm,
                paddingBottom: 2,
                borderBottom: `1px solid ${theme.tokens.colors.border}`,
                marginBottom: 2,
              }}
            >
              {colorValue && (
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: colorValue,
                    flexShrink: 0,
                  }}
                />
              )}
              <span>{title}</span>
            </div>
          )}
          {rows.length === 0 ? (
            <div style={{ color: theme.tokens.colors.muted }}>No values</div>
          ) : (
            rows.map(([key, value]) => (
              <div
                key={key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  fontSize: theme.tokens.typography.sizeSm,
                }}
              >
                <span style={{ color: theme.tokens.colors.muted }}>
                  {key === yKey ? "Value" : key}
                </span>
                <span style={{ fontWeight: 500, textAlign: "right" }}>
                  {formatValue(value)}
                </span>
              </div>
            ))
          )}
        </>
      ) : (
        <div style={{ fontSize: theme.tokens.typography.sizeSm }}>
          x: {Math.round(tooltip.left)}, y: {Math.round(tooltip.top)}
        </div>
      )}
    </div>
  );

  const content =
    render?.({ ...tooltip, datum: tooltipDatum }) ?? defaultContent;

  const portal =
    container &&
    createPortal(
      <div
        ref={tooltipRef}
        role="status"
        aria-live="polite"
        style={{
          position: "absolute",
          left: tooltip.left,
          top: tooltip.top,
          pointerEvents: "none",
          zIndex: 50,
          maxWidth: 260,
          background: theme.tokens.colors.background,
          color: theme.tokens.colors.foreground,
          border: `1px solid ${theme.tokens.colors.border}`,
          borderRadius: theme.tokens.radius.md,
          padding: theme.tokens.spacing.sm,
          fontSize: theme.tokens.typography.sizeSm,
          lineHeight: 1.35,
          boxShadow: "0 12px 32px rgba(0,0,0,0.18)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      >
        {content}
      </div>,
      container,
    );

  return (
    <>
      {markerX !== null && markerY !== null && (
        <g pointerEvents="none">
          <line
            x1={markerX}
            x2={markerX}
            y1={0}
            y2={layout.innerHeight}
            stroke={theme.tokens.colors.border}
            strokeWidth={1}
            strokeDasharray="4 4"
            opacity={0.7}
          />
          <circle
            cx={markerX}
            cy={markerY}
            r={5}
            fill={theme.tokens.colors.accent}
            stroke={theme.tokens.colors.background}
            strokeWidth={2}
          />
        </g>
      )}
      {portal}
    </>
  );
};
