import { type ReactNode } from "react";
import { useChartContext } from "../../context/ChartContext";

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
