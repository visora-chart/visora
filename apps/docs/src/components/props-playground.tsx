"use client";

import { useState, type ReactNode, type ChangeEvent } from "react";
import { Chart } from "@visora/react";
import type { DataRecord } from "@visora/core";

type ChartKind =
  | "line"
  | "bar"
  | "pie"
  | "area"
  | "scatter"
  | "bubble"
  | "box-plot"
  | "candlestick"
  | "donut"
  | "gauge"
  | "heatmap"
  | "histogram"
  | "mixed"
  | "radar"
  | "radial-bar"
  | "stacked-bar"
  | "sunburst"
  | "treemap"
  | "violin-plot"
  | "horizontal-bar"
  | "stacked-area"
  | "spline"
  | "step-line"
  | "grid"
  | "axis"
  | "tooltip"
  | "legend";

type ChartPlaygroundProps = {
  kind: ChartKind;
};

const defaultCartesianData = JSON.stringify(
  [
    { x: 1, y: 23 },
    { x: 2, y: 34 },
    { x: 3, y: 29 },
    { x: 4, y: 41 },
    { x: 5, y: 37 },
  ],
  null,
  2,
);

const defaultPieData = JSON.stringify(
  [
    { label: "Search", value: 31, color: "#0f766e" },
    { label: "Payments", value: 24, color: "#2563eb" },
    { label: "Commerce", value: 19, color: "#d97706" },
    { label: "Infra", value: 14, color: "#7c3aed" },
  ],
  null,
  2,
);

const defaultCandlestickData = JSON.stringify(
  [
    { x: 1, open: 45, high: 55, low: 40, close: 52 },
    { x: 2, open: 52, high: 58, low: 47, close: 48 },
    { x: 3, open: 48, high: 56, low: 44, close: 55 },
    { x: 4, open: 55, high: 60, low: 50, close: 53 },
    { x: 5, open: 53, high: 59, low: 49, close: 57 },
  ],
  null,
  2,
);

const isPieFamily = (kind: ChartKind) =>
  ["pie", "donut", "gauge", "radial-bar"].includes(kind);

const tabCls = (active: boolean) =>
  active
    ? "px-3 py-1.5 text-sm font-medium rounded-md bg-fd-primary text-fd-primary-foreground"
    : "px-3 py-1.5 text-sm font-medium rounded-md text-fd-muted-foreground hover:text-fd-accent-foreground cursor-pointer";

const labelCls = "text-xs font-medium text-fd-muted-foreground";
const inputCls =
  "w-full rounded-md border bg-fd-background px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-fd-primary";

const requiredBadge = (
  <span className="ml-1.5 rounded bg-fd-destructive/10 px-1.5 py-0.5 text-[10px] font-medium text-fd-destructive">
    required
  </span>
);

const optionalBadge = (
  <span className="ml-1.5 rounded bg-fd-muted px-1.5 py-0.5 text-[10px] font-medium text-fd-muted-foreground">
    optional
  </span>
);

type PropField = {
  name: string;
  required: boolean;
  type: "text" | "number" | "color" | "textarea";
  value: string;
  setValue: (v: string) => void;
  placeholder?: string;
};

function PropInput({ name, required, type, value, setValue, placeholder }: PropField) {
  return (
    <div className="space-y-1.5">
      <label className={labelCls}>
        {name}
        {required ? requiredBadge : optionalBadge}
      </label>
      {type === "color" ? (
        <div className="flex gap-2">
          <input
            type="color"
            value={value || "#000000"}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
            className="h-9 w-10 rounded-md border cursor-pointer"
          />
          <input
            type="text"
            value={value}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
            placeholder={placeholder ?? "#2563eb"}
            className={inputCls}
          />
        </div>
      ) : type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setValue(e.target.value)}
          className={`${inputCls} min-h-[80px] font-mono text-xs`}
          placeholder={placeholder}
          spellCheck={false}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
          placeholder={placeholder}
          className={inputCls}
        />
      )}
    </div>
  );
}

function kindToPrimitive(kind: ChartKind): string {
  const map: Record<ChartKind, string> = {
    line: "Line",
    bar: "Bar",
    pie: "Pie",
    area: "Area",
    scatter: "Scatter",
    bubble: "Bubble",
    "box-plot": "BoxPlot",
    candlestick: "Candlestick",
    donut: "Donut",
    gauge: "Gauge",
    heatmap: "Heatmap",
    histogram: "Histogram",
    mixed: "Mixed",
    radar: "Radar",
    "radial-bar": "RadialBar",
    "stacked-bar": "StackedBar",
    sunburst: "Sunburst",
    treemap: "Treemap",
    "violin-plot": "ViolinPlot",
    "horizontal-bar": "HorizontalBar",
    "stacked-area": "StackedArea",
    "spline": "Spline",
    "step-line": "StepLine",
    "grid": "Grid",
    "axis": "Axis",
    "tooltip": "Tooltip",
    "legend": "Legend",
  };
  return map[kind] ?? "Line";
}

type PrimitivePropDef = {
  name: string;
  key: string;
  required: boolean;
  type: "text" | "color" | "textarea";
  placeholder?: string;
};

function primitivePropDefs(kind: ChartKind): PrimitivePropDef[] {
  if (kind === "candlestick") {
    return [
      { name: "openKey", key: "openKey", required: false, type: "text", placeholder: "open" },
      { name: "highKey", key: "highKey", required: false, type: "text", placeholder: "high" },
      { name: "lowKey", key: "lowKey", required: false, type: "text", placeholder: "low" },
      { name: "closeKey", key: "closeKey", required: false, type: "text", placeholder: "close" },
      { name: "bullishColor", key: "bullishColor", required: false, type: "color", placeholder: "#22c55e" },
      { name: "bearishColor", key: "bearishColor", required: false, type: "color", placeholder: "#ef4444" },
    ];
  }
  if (kind === "stacked-bar") {
    return [
      { name: "seriesKeys", key: "seriesKeys", required: true, type: "textarea", placeholder: '["x", "y"]' },
      { name: "colors", key: "colors", required: false, type: "textarea", placeholder: '["#2563eb", "#d97706"]' },
    ];
  }
  if (isPieFamily(kind)) {
    const defs: PrimitivePropDef[] = [
      { name: "valueKey", key: "valueKey", required: true, type: "text", placeholder: "value" },
      { name: "labelKey", key: "labelKey", required: false, type: "text", placeholder: "label" },
    ];
    if (kind !== "gauge") {
      defs.push({ name: "colors", key: "colors", required: false, type: "textarea", placeholder: '["#0f766e", "#2563eb"]' });
    }
    return defs;
  }
  return [];
}

function formatPropLines(
  kind: ChartKind,
  state: Record<string, string>,
  extra: string[],
): string {
  const defs = primitivePropDefs(kind);
  const lines: string[] = [];
  for (const def of defs) {
    const val = state[def.key]?.trim();
    if (!val && !def.required) continue;
    if (!val) continue;
    if (def.type === "color") {
      lines.push(`  ${def.key}="${val}"`);
    } else if (def.type === "textarea") {
      lines.push(`  ${def.key}={${val.replace(/\n/g, "\n  ")}}`);
    } else {
      lines.push(`  ${def.key}="${val}"`);
    }
  }
  return lines.concat(extra).join("\n");
}

export function ChartPlayground({ kind }: ChartPlaygroundProps) {
  const [tab, setTab] = useState<"preview" | "props" | "code">("preview");
  const [xKey, setXKey] = useState("x");
  const [yKey, setYKey] = useState(kind === "candlestick" ? "high" : "y");
  const [color, setColor] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("260");
  const [ariaLabel, setAriaLabel] = useState(`${kind} chart preview`);
  const [rawData, setRawData] = useState(
    kind === "candlestick"
      ? defaultCandlestickData
      : isPieFamily(kind)
        ? defaultPieData
        : defaultCartesianData,
  );

  const [valueKey, setValueKey] = useState("value");
  const [labelKey, setLabelKey] = useState("label");
  const [colors, setColors] = useState("");
  const [openKey, setOpenKey] = useState("open");
  const [highKey, setHighKey] = useState("high");
  const [lowKey, setLowKey] = useState("low");
  const [closeKey, setCloseKey] = useState("close");
  const [bullishColor, setBullishColor] = useState("#22c55e");
  const [bearishColor, setBearishColor] = useState("#ef4444");
  const [seriesKeys, setSeriesKeys] = useState(JSON.stringify(["x", "y"], null, 2));

  const primitiveState: Record<string, string> = {
    valueKey, labelKey, colors,
    openKey, highKey, lowKey, closeKey, bullishColor, bearishColor,
    seriesKeys,
  };
  const primitiveSetters: Record<string, (v: string) => void> = {
    setValueKey, setLabelKey, setColors,
    setOpenKey, setHighKey, setLowKey, setCloseKey,
    setBullishColor, setBearishColor,
    setSeriesKeys,
  };

  let parsedData: Record<string, unknown>[] = [];
  let dataError = "";
  try {
    const parsed = JSON.parse(rawData);
    if (Array.isArray(parsed)) parsedData = parsed;
    else dataError = "Data must be a JSON array";
  } catch {
    dataError = "Invalid JSON";
  }

  const d = parsedData as DataRecord[];

  const renderPieChart = (kind: ChartKind) => {
    const resolvedColors = colors ? tryParseJSON<string[]>(colors) : undefined;
    const vk = valueKey || "value";
    const lk = labelKey || undefined;
    if (kind === "gauge") return <Chart.Gauge valueKey={vk} labelKey={lk} color={color || undefined} />;
    if (kind === "pie") return <Chart.Pie valueKey={vk} labelKey={lk} colors={resolvedColors} />;
    if (kind === "donut") return <Chart.Donut valueKey={vk} labelKey={lk} colors={resolvedColors} />;
    return <Chart.RadialBar valueKey={vk} labelKey={lk} colors={resolvedColors} />;
  };

  const renderKind = (kind: ChartKind) => {
    const baseProps = {
      data: d,
      ariaLabel,
      width: Number(width) || undefined,
      height: Number(height) || 260,
    } as const;

    if (isPieFamily(kind)) {
      return (
        <Chart.Root data={baseProps.data} ariaLabel={baseProps.ariaLabel} width={baseProps.width} height={baseProps.height}>
          {renderPieChart(kind)}
          <Chart.Tooltip />
        </Chart.Root>
      );
    }

    if (kind === "treemap" || kind === "sunburst") {
      return (
        <Chart.Root data={baseProps.data} ariaLabel={baseProps.ariaLabel} width={baseProps.width} height={baseProps.height} xKey="x" yKey="y">
          {kind === "treemap" && <Chart.Treemap />}
          {kind === "sunburst" && <Chart.Sunburst />}
        </Chart.Root>
      );
    }

    const resolvedColors = colors ? tryParseJSON<string[]>(colors) : undefined;

    return (
      <Chart.Root data={baseProps.data} ariaLabel={baseProps.ariaLabel} width={baseProps.width} height={baseProps.height} xKey={xKey} yKey={yKey} color={color || undefined}>
        <Chart.Grid />
        {(kind === "line" || kind === "grid" || kind === "axis" || kind === "tooltip" || kind === "legend") && <Chart.Line />}
        {kind === "area" && <Chart.Area />}
        {kind === "bar" && <Chart.Bar />}
        {kind === "scatter" && <Chart.Scatter />}
        {kind === "bubble" && <Chart.Bubble />}
        {kind === "box-plot" && <Chart.BoxPlot />}
        {kind === "violin-plot" && <Chart.ViolinPlot />}
        {kind === "horizontal-bar" && <Chart.HorizontalBar />}
        {kind === "stacked-area" && (
          <Chart.StackedArea seriesKeys={tryParseJSON<string[]>(seriesKeys) ?? ["x", "y"]} xKey={xKey} />
        )}
        {kind === "spline" && <Chart.Spline />}
        {kind === "step-line" && <Chart.StepLine />}
        {kind === "histogram" && <Chart.Histogram />}
        {kind === "heatmap" && <Chart.Heatmap />}
        {kind === "radar" && <Chart.Radar />}
        {kind === "candlestick" && (
          <Chart.Candlestick
            openKey={(openKey || "open") as keyof DataRecord}
            highKey={(highKey || "high") as keyof DataRecord}
            lowKey={(lowKey || "low") as keyof DataRecord}
            closeKey={(closeKey || "close") as keyof DataRecord}
            bullishColor={bullishColor || "#22c55e"}
            bearishColor={bearishColor || "#ef4444"}
          />
        )}
        {kind === "stacked-bar" && (
          <Chart.StackedBar
            seriesKeys={tryParseJSON<string[]>(seriesKeys) ?? ["x", "y"]}
            xKey={xKey}
            colors={resolvedColors ?? ["#2563eb", "#d97706"]}
          />
        )}
        {kind === "mixed" && (
          <>
            <Chart.Bar />
            <Chart.Line />
          </>
        )}
        {kind === "mixed" || kind === "bubble" || kind === "scatter" || kind === "histogram" ? null : <Chart.Axis />}
        {kind !== "box-plot" && kind !== "violin-plot" && kind !== "bubble" && kind !== "scatter" && kind !== "histogram" && kind !== "legend" && <Chart.Tooltip />}
        {kind === "legend" && <Chart.Legend labels={["Revenue"]} />}
      </Chart.Root>
    );
  };

  const primitiveLines = formatPropLines(kind, primitiveState, []);

  const codeString = isPieFamily(kind)
    ? `<Chart.Root\n  data={${rawData.replace(/\n/g, "\n  ")}}\n${Number(width) ? `  width={${Number(width)}}\n` : ""}  height={${Number(height) || 260}}\n>\n  <Chart.${kindToPrimitive(kind)}${primitiveLines ? `\n${primitiveLines}\n` : " "}/>\n  <Chart.Tooltip />\n</Chart.Root>`
    : `<Chart.Root\n  data={${rawData.replace(/\n/g, "\n  ")}}\n  xKey="${xKey}"\n  yKey="${yKey}"${color ? `\n  color="${color}"` : ""}\n${Number(width) ? `  width={${Number(width)}}\n` : ""}  height={${Number(height) || 260}}\n>\n  <Chart.Grid />\n  <Chart.${kindToPrimitive(kind)}${primitiveLines ? `\n${primitiveLines}\n` : " "}/>\n  <Chart.Axis />\n  <Chart.Tooltip />\n</Chart.Root>`;

  const rootProps = isPieFamily(kind) ? (
    <>
      <PropInput name="width" required={false} type="number" value={width} setValue={setWidth} placeholder="360" />
      <PropInput name="height" required={false} type="number" value={height} setValue={setHeight} placeholder="260" />
      <PropInput name="color" required={false} type="color" value={color} setValue={setColor} />
      <PropInput name="ariaLabel" required={false} type="text" value={ariaLabel} setValue={setAriaLabel} placeholder="Chart" />
    </>
  ) : (
    <>
      <PropInput name="xKey" required type="text" value={xKey} setValue={setXKey} placeholder="x" />
      <PropInput name="yKey" required type="text" value={yKey} setValue={setYKey} placeholder="y" />
      <PropInput name="color" required={false} type="color" value={color} setValue={setColor} />
      <PropInput name="width" required={false} type="number" value={width} setValue={setWidth} placeholder="360" />
      <PropInput name="height" required={false} type="number" value={height} setValue={setHeight} placeholder="260" />
      <PropInput name="ariaLabel" required={false} type="text" value={ariaLabel} setValue={setAriaLabel} placeholder="Chart" />
    </>
  );

  const primitiveDefs = primitivePropDefs(kind);

  return (
    <div className="my-6 rounded-xl border bg-fd-card">
      <div className="flex items-center gap-1 border-b px-4 py-2">
        {(["preview", "props", "code"] as const).map((t) => (
          <div
            key={t}
            className={tabCls(tab === t)}
            onClick={() => setTab(t)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setTab(t)}
          >
            {t === "preview" ? "Preview" : t === "props" ? "Props" : "Code"}
          </div>
        ))}
      </div>

      {tab === "preview" && (
        <div className="flex items-center justify-center overflow-hidden rounded-lg bg-fd-background p-4">
          {dataError ? (
            <p className="text-sm text-fd-destructive">{dataError}</p>
          ) : (
            renderKind(kind)
          )}
        </div>
      )}

      {tab === "props" && (
        <div className="grid gap-4 p-4">
          <details open>
            <summary className="cursor-pointer text-sm font-medium text-fd-muted-foreground mb-2">
              Data
            </summary>
            <PropInput
              name="data"
              required
              type="textarea"
              value={rawData}
              setValue={setRawData}
              placeholder='[{ "x": 1, "y": 10 }]'
            />
            {dataError && (
              <p className="mt-1 text-xs text-fd-destructive">{dataError}</p>
            )}
          </details>

          <details open>
            <summary className="cursor-pointer text-sm font-medium text-fd-muted-foreground mb-2">
              Chart Root Props
            </summary>
            <div className="grid grid-cols-2 gap-4">
              {rootProps}
            </div>
          </details>

          {primitiveDefs.length > 0 && (
            <details open>
              <summary className="cursor-pointer text-sm font-medium text-fd-muted-foreground mb-2">
                {kindToPrimitive(kind)} Props
              </summary>
              <div className="grid grid-cols-2 gap-4">
                {primitiveDefs.map((def) => (
                  <PropInput
                    key={def.key}
                    name={def.name}
                    required={def.required}
                    type={def.type}
                    value={primitiveState[def.key]}
                    setValue={(v) => {
                      const setter = primitiveSetters[`set${def.key.charAt(0).toUpperCase() + def.key.slice(1)}`];
                      if (setter) setter(v);
                    }}
                    placeholder={def.placeholder}
                  />
                ))}
              </div>
            </details>
          )}
        </div>
      )}

      {tab === "code" && (
        <div className="p-4">
          <pre className="overflow-x-auto rounded-lg border bg-fd-muted p-4 text-xs">
            <code>{codeString}</code>
          </pre>
        </div>
      )}
    </div>
  );
}

function tryParseJSON<T>(str: string): T | undefined {
  try {
    return JSON.parse(str) as T;
  } catch {
    return undefined;
  }
}
