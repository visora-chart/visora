import { pie as d3Pie, arc as d3Arc, type PieArcDatum as d3PieArcDatum } from "d3-shape";
import { useChartContext } from "../../context/ChartContext";
import type { GenericDatum } from "./types";

export const ChartDonut = <T extends GenericDatum>({
  valueKey,
  labelKey,
  colors = [],
}: {
  valueKey: string;
  labelKey?: string;
  colors?: string[];
}) => {
  const { data, color: defaultColor } = useChartContext<T>();
  const pieGen = d3Pie<Record<string, unknown>>().value((d) =>
    Number(d[valueKey]),
  );
  const arcs = pieGen([...data]);
  const arcGen = d3Arc<d3PieArcDatum<Record<string, unknown>>>()
    .innerRadius(40)
    .outerRadius(80);
  const labelArc = d3Arc<d3PieArcDatum<Record<string, unknown>>>()
    .innerRadius(60)
    .outerRadius(60);
  return (
    <g transform="translate(100,100)">
      {arcs.map((arc, i) => {
        const label = labelKey ? String(data[i]?.[labelKey] ?? "") : "";
        const [lx, ly] = labelArc.centroid(arc);
        return (
          <g key={i}>
            <path
              d={arcGen(arc) ?? ""}
              fill={colors[i] ?? defaultColor}
              stroke="#fff"
              strokeWidth={1}
            />
            {label && (
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#fff"
                fontSize={11}
                fontFamily="var(--visora-font-sans, sans-serif)"
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};
