import { type ReactNode } from "react";
import { useChartContext } from "../../context/ChartContext";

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
