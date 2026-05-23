import type { ChartDocgenPayload } from "../chart-docgen-schema";

export const chartDocgen: ChartDocgenPayload = {
  "generatedAt": "2026-05-23T13:13:42.643Z",
  "counts": {
    "totalCharts": 27,
    "docsReady": 27,
    "native": 0,
    "alias": 0,
    "wrapper": 0
  },
  "propsByType": {
    "CartesianProps": [
      {
        "name": "data",
        "type": "readonly T[]",
        "required": true,
        "description": "Chart data array"
      },
      {
        "name": "xKey",
        "type": "Extract<keyof T, string>",
        "required": false,
        "description": "Key for x-axis values"
      },
      {
        "name": "yKey",
        "type": "Extract<keyof T, string>",
        "required": false,
        "description": "Key for y-axis values"
      },
      {
        "name": "width",
        "type": "number",
        "required": false,
        "description": "Chart width in px"
      },
      {
        "name": "height",
        "type": "number",
        "required": false,
        "description": "Chart height in px"
      },
      {
        "name": "margin",
        "type": "Partial<CartesianMargin>",
        "required": false,
        "description": "Chart margin"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "CSS class name"
      },
      {
        "name": "ariaLabel",
        "type": "string",
        "required": false,
        "description": "Accessible label"
      },
      {
        "name": "color",
        "type": "string",
        "required": false,
        "description": "Accent color"
      },
      {
        "name": "theme",
        "type": "VisoraTheme",
        "required": false,
        "description": "Custom theme"
      },
      {
        "name": "children",
        "type": "ReactNode",
        "required": false,
        "description": "Child elements"
      }
    ],
    "PieProps": [
      {
        "name": "data",
        "type": "readonly PieChartDatum[]",
        "required": true,
        "description": "Pie chart data"
      },
      {
        "name": "width",
        "type": "number",
        "required": false,
        "description": "Chart width in px"
      },
      {
        "name": "height",
        "type": "number",
        "required": false,
        "description": "Chart height in px"
      },
      {
        "name": "valueKey",
        "type": "string",
        "required": true,
        "description": "Key for slice values"
      },
      {
        "name": "labelKey",
        "type": "string",
        "required": false,
        "description": "Key for slice labels"
      },
      {
        "name": "colors",
        "type": "string[]",
        "required": false,
        "description": "Slice color palette"
      },
      {
        "name": "ariaLabel",
        "type": "string",
        "required": false,
        "description": "Accessible label"
      },
      {
        "name": "color",
        "type": "string",
        "required": false,
        "description": "Accent color"
      },
      {
        "name": "theme",
        "type": "VisoraTheme",
        "required": false,
        "description": "Custom theme"
      }
    ]
  },
  "charts": [
    {
      "name": "Area",
      "slug": "area",
      "implementation": "custom",
      "docsPath": "/docs/components/area",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Axis",
      "slug": "axis",
      "implementation": "custom",
      "docsPath": "/docs/components/axis",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Bar",
      "slug": "bar",
      "implementation": "custom",
      "docsPath": "/docs/components/bar",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Box-plot",
      "slug": "box-plot",
      "implementation": "custom",
      "docsPath": "/docs/components/box-plot",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Bubble",
      "slug": "bubble",
      "implementation": "custom",
      "docsPath": "/docs/components/bubble",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Candlestick",
      "slug": "candlestick",
      "implementation": "custom",
      "docsPath": "/docs/examples/candlestick",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Donut",
      "slug": "donut",
      "implementation": "custom",
      "docsPath": "/docs/components/donut",
      "docsReady": true,
      "propsType": "PieProps"
    },
    {
      "name": "Funnel",
      "slug": "funnel",
      "implementation": "custom",
      "docsPath": "/docs/examples/funnel",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Gauge",
      "slug": "gauge",
      "implementation": "custom",
      "docsPath": "/docs/components/gauge",
      "docsReady": true,
      "propsType": "PieProps"
    },
    {
      "name": "Grid",
      "slug": "grid",
      "implementation": "custom",
      "docsPath": "/docs/components/grid",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Heatmap",
      "slug": "heatmap",
      "implementation": "custom",
      "docsPath": "/docs/components/heatmap",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Histogram",
      "slug": "histogram",
      "implementation": "custom",
      "docsPath": "/docs/components/histogram",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Legend",
      "slug": "legend",
      "implementation": "custom",
      "docsPath": "/docs/components/legend",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Line",
      "slug": "line",
      "implementation": "custom",
      "docsPath": "/docs/components/line",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Mixed",
      "slug": "mixed",
      "implementation": "custom",
      "docsPath": "/docs/components/mixed",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Pie",
      "slug": "pie",
      "implementation": "custom",
      "docsPath": "/docs/components/pie",
      "docsReady": true,
      "propsType": "PieProps"
    },
    {
      "name": "Radar",
      "slug": "radar",
      "implementation": "custom",
      "docsPath": "/docs/components/radar",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Radial-bar",
      "slug": "radial-bar",
      "implementation": "custom",
      "docsPath": "/docs/components/radial-bar",
      "docsReady": true,
      "propsType": "PieProps"
    },
    {
      "name": "Root",
      "slug": "root",
      "implementation": "custom",
      "docsPath": "/docs/components/root",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Scatter",
      "slug": "scatter",
      "implementation": "custom",
      "docsPath": "/docs/components/scatter",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Sparkline",
      "slug": "sparkline",
      "implementation": "custom",
      "docsPath": "/docs/examples/sparkline",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Stacked-bar",
      "slug": "stacked-bar",
      "implementation": "custom",
      "docsPath": "/docs/components/stacked-bar",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Sunburst",
      "slug": "sunburst",
      "implementation": "custom",
      "docsPath": "/docs/components/sunburst",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Timeline",
      "slug": "timeline",
      "implementation": "custom",
      "docsPath": "/docs/examples/timeline",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Tooltip",
      "slug": "tooltip",
      "implementation": "custom",
      "docsPath": "/docs/components/tooltip",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Treemap",
      "slug": "treemap",
      "implementation": "custom",
      "docsPath": "/docs/components/treemap",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Violin-plot",
      "slug": "violin-plot",
      "implementation": "custom",
      "docsPath": "/docs/components/violin-plot",
      "docsReady": true,
      "propsType": "CartesianProps"
    }
  ]
};

export default chartDocgen;
