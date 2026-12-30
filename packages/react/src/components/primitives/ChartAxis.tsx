import { memo } from "react";
import { computeTicks } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";

export const ChartAxis = memo(() => {
  const { layout, xScale, yScale, theme } = useChartContext();
  const xDomain = xScale.domain();
  const yDomain = yScale.domain();
  const xTicks =
    xDomain[0] !== undefined && xDomain[1] !== undefined
      ? computeTicks([Number(xDomain[0]), Number(xDomain[1])], 5)
      : [];
  const yTicks =
    yDomain[0] !== undefined && yDomain[1] !== undefined
      ? computeTicks([Number(yDomain[0]), Number(yDomain[1])], 5)
      : [];

  return (
    <g>
      <line
        x1={0}
        y1={layout.innerHeight}
        x2={layout.innerWidth}
        y2={layout.innerHeight}
        stroke={theme.tokens.colors.border}
      />
      <line
        x1={0}
        y1={0}
        x2={0}
        y2={layout.innerHeight}
        stroke={theme.tokens.colors.border}
      />
      {xTicks.map((tick, i) => (
        <g key={`x-${i}`} transform={`translate(${xScale(tick)}, ${layout.innerHeight})`}>
          <line y2={4} stroke={theme.tokens.colors.border} />
          <text
            y={14}
            textAnchor="middle"
            fontSize={theme.tokens.typography.sizeXs}
            fill={theme.tokens.colors.muted}
          >
            {tick}
          </text>
        </g>
      ))}
      {yTicks.map((tick, i) => (
        <g key={`y-${i}`} transform={`translate(0, ${yScale(tick)})`}>
          <line x2={-4} stroke={theme.tokens.colors.border} />
          <text
            x={-8}
            textAnchor="end"
            dominantBaseline="middle"
            fontSize={theme.tokens.typography.sizeXs}
            fill={theme.tokens.colors.muted}
          >
            {tick}
          </text>
        </g>
      ))}
    </g>
  );
});