import type { ChartDocgenPayload } from "../chart-docgen-schema";

export const chartDocgen: ChartDocgenPayload = {
  "generatedAt": "2026-05-21T14:36:34.489Z",
  "counts": {
    "totalCharts": 17,
    "docsReady": 17,
    "native": 2,
    "alias": 2,
    "wrapper": 0
  },
  "propsByType": {
    "CartesianProps": [],
    "PieProps": [
      {
        "name": "data",
        "type": "readonly PieChartDatum[]",
        "required": true,
        "description": ""
      },
      {
        "name": "width",
        "type": "number",
        "required": false,
        "description": ""
      },
      {
        "name": "height",
        "type": "number",
        "required": false,
        "description": ""
      },
      {
        "name": "innerRadius",
        "type": "number",
        "required": false,
        "description": ""
      },
      {
        "name": "ariaLabel",
        "type": "string",
        "required": false,
        "description": ""
      },
      {
        "name": "color",
        "type": "string",
        "required": false,
        "description": ""
      },
      {
        "name": "theme",
        "type": "VisoraTheme",
        "required": false,
        "description": ""
      },
      {
        "name": "children",
        "type": "ReactNode",
        "required": false,
        "description": ""
      }
    ]
  },
  "charts": [
    {
      "name": "AreaChart",
      "slug": "area",
      "implementation": "custom",
      "docsPath": "/docs/charts/area",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "BarChart",
      "slug": "bar",
      "implementation": "custom",
      "docsPath": "/docs/charts/bar",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "BubbleChart",
      "slug": "bubble",
      "implementation": "custom",
      "docsPath": "/docs/charts/bubble",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "CandlestickChart",
      "slug": "candlestick",
      "implementation": "custom",
      "docsPath": "/docs/charts/candlestick",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "DonutChart",
      "slug": "donut",
      "implementation": "native",
      "docsPath": "/docs/charts/donut",
      "docsReady": true,
      "propsType": "PieProps"
    },
    {
      "name": "FunnelChart",
      "slug": "funnel",
      "implementation": "custom",
      "docsPath": "/docs/charts/funnel",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "GaugeChart",
      "slug": "gauge",
      "implementation": "custom",
      "docsPath": "/docs/charts/gauge",
      "docsReady": true,
      "propsType": "PieProps"
    },
    {
      "name": "LineChart",
      "slug": "line",
      "implementation": "custom",
      "docsPath": "/docs/charts/line",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "MixedChart",
      "slug": "mixed",
      "implementation": "custom",
      "docsPath": "/docs/charts/mixed",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "PieChart",
      "slug": "pie",
      "implementation": "native",
      "docsPath": "/docs/charts/pie",
      "docsReady": true,
      "propsType": "PieProps"
    },
    {
      "name": "RadarChart",
      "slug": "radar",
      "implementation": "custom",
      "docsPath": "/docs/charts/radar",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "RadialBarChart",
      "slug": "radial-bar",
      "implementation": "custom",
      "docsPath": "/docs/charts/radial-bar",
      "docsReady": true,
      "propsType": "PieProps"
    },
    {
      "name": "RealtimeChart",
      "slug": "realtime",
      "implementation": "alias",
      "docsPath": "/docs/charts/realtime",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "ScatterPlot",
      "slug": "scatter-plot",
      "implementation": "custom",
      "docsPath": "/docs/charts/scatter-plot",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "Sparkline",
      "slug": "sparkline",
      "implementation": "custom",
      "docsPath": "/docs/charts/sparkline",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "StackedBarChart",
      "slug": "stacked-bar",
      "implementation": "alias",
      "docsPath": "/docs/charts/stacked-bar",
      "docsReady": true,
      "propsType": "CartesianProps"
    },
    {
      "name": "TimelineChart",
      "slug": "timeline",
      "implementation": "custom",
      "docsPath": "/docs/charts/timeline",
      "docsReady": true,
      "propsType": "CartesianProps"
    }
  ]
};

export default chartDocgen;
