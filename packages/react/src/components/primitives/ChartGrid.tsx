import { memo } from "react";
import { computeTicks } from "@visora/core";
import { useChartContext } from "../../context/ChartContext";

export const ChartGrid = /*#__PURE__*/ memo(() => {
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
