import { useChartContext } from "../../context/ChartContext";
import type { SeriesPrimitiveProps, GenericDatum } from "./types";

export const ChartTreemap = <T extends GenericDatum>({
  color,
}: SeriesPrimitiveProps<T>) => {
  const { data, layout, xKey, yKey, color: defaultColor } = useChartContext<T>();
  const fill = color ?? defaultColor;

  const items = data
    .map((d) => ({ label: String(d[xKey] ?? d[yKey] ?? ""), value: Math.max(0, Number(d[yKey]) || 1) }))
    .sort((a, b) => b.value - a.value);
  if (items.length === 0) return null;
  const total = items.reduce((s, i) => s + i.value, 0);

  interface Tile { x: number; y: number; w: number; h: number; label: string; value: number }
  const tiles: Tile[] = [];
  const W = layout.innerWidth;
  const H = layout.innerHeight;

  const squarify = (children: typeof items, row: typeof items, w: number) => {
    if (w <= 0 || children.length === 0) {
      tiles.push(...layoutRow(row, w > 0 ? w : W));
      return;
    }
    const child = children[0]!;
    if (row.length === 0) {
      squarify(children.slice(1), [child!], w);
      return;
    }
    const rowArea = row.reduce((s, r) => s + r.value, 0);
    const childArea = child.value;
    const rowW = rowArea / w;
    const rowH = w;
    const currentAspect = Math.max(rowW, rowH) / Math.min(rowW, rowH);
    const newRow = [...row, child];
    const newRowArea = rowArea + childArea;
    const newRowW = newRowArea / w;
    const newAspect = Math.max(newRowW, rowH) / Math.min(newRowW, rowH);
    if (currentAspect <= newAspect || row.length === 0) {
      squarify(children.slice(1), newRow, w);
    } else {
      tiles.push(...layoutRow(row, w));
      squarify(children, [], w);
    }
  };

  let currentY = 0;
  let currentX = 0;

  const layoutRow = (row: typeof items, rowW: number): Tile[] => {
    const rowArea = row.reduce((s, r) => s + r.value, 0);
    const rowH = (rowArea / total) * H;
    const rW = rowW;
    const result: Tile[] = [];
    let accX = currentX;
    row.forEach((item) => {
      const itemW = (item.value / rowArea) * rW;
      result.push({ x: accX, y: currentY, w: Math.max(1, itemW), h: Math.max(1, rowH), label: item.label, value: item.value });
      accX += itemW;
    });
    currentY += rowH;
    return result;
  };

  squarify(items, [], W);

  return (
    <g>
      {tiles.map((tile, i) => (
        <g key={i}>
          <rect
            x={tile.x}
            y={tile.y}
            width={tile.w}
            height={tile.h}
            fill={fill}
            fillOpacity={0.2 + (tile.value / total) * 0.6}
            stroke={fill}
            strokeWidth={0.5}
          />
          {tile.w > 30 && tile.h > 16 && (
            <text
              x={tile.x + tile.w / 2}
              y={tile.y + tile.h / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={fill}
              fontSize={Math.min(11, Math.max(7, tile.w / 8))}
            >
              {tile.label}
            </text>
          )}
        </g>
      ))}
    </g>
  );
};
