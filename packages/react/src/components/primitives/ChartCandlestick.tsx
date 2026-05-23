import { useChartContext } from "../../context/ChartContext";
import type { GenericDatum } from "./types";

type CandlestickProps<T extends GenericDatum> = {
  color?: string;
  bullishColor?: string;
  bearishColor?: string;
  openKey?: Extract<keyof T, string>;
  highKey?: Extract<keyof T, string>;
  lowKey?: Extract<keyof T, string>;
  closeKey?: Extract<keyof T, string>;
};

export const ChartCandlestick = <T extends GenericDatum>({
  color,
  bullishColor = "#22c55e",
  bearishColor = "#ef4444",
  openKey = "open" as Extract<keyof T, string>,
  highKey = "high" as Extract<keyof T, string>,
  lowKey = "low" as Extract<keyof T, string>,
  closeKey = "close" as Extract<keyof T, string>,
}: CandlestickProps<T>) => {
  const { data, xScale, yScale, xKey, layout, color: defaultColor } = useChartContext<T>();

  const fill = color ?? defaultColor;

  return (
    <g>
      {data.map((d, index) => {
        const x = Number(d[xKey]);
        const open = Number(d[openKey]);
        const high = Number(d[highKey]);
        const low = Number(d[lowKey]);
        const close = Number(d[closeKey]);

        if ([x, open, high, low, close].some(Number.isNaN)) return null;

        const cx = xScale(x);
        const yHigh = yScale(high);
        const yLow = yScale(low);
        const yOpen = yScale(open);
        const yClose = yScale(close);

        const bodyTop = Math.min(yOpen, yClose);
        const bodyBottom = Math.max(yOpen, yClose);
        const bodyHeight = Math.max(1, bodyBottom - bodyTop);

        const isBullish = close > open;
        const bodyColor = isBullish ? bullishColor : bearishColor;

        const barWidth = Math.max(
          4,
          layout.innerWidth / Math.max(1, data.length * 2.2),
        );

        return (
          <g key={index}>
            <line
              x1={cx}
              y1={yHigh}
              x2={cx}
              y2={yLow}
              stroke={bodyColor}
              strokeWidth={1.5}
            />
            <rect
              x={cx - barWidth / 2}
              y={bodyTop}
              width={barWidth}
              height={bodyHeight}
              fill={isBullish ? bodyColor : "none"}
              stroke={bodyColor}
              strokeWidth={1.5}
            />
          </g>
        );
      })}
    </g>
  );
};
