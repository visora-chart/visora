import { memo } from "react";
import { useChartContext } from "../../context/ChartContext";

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
