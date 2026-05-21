export type PropsRow = {
  name: string;
  type: string;
  required?: boolean;
  description: string;
};

export type ChartDocgenEntry = {
  name: string;
  slug: string;
  implementation: "native" | "alias" | "wrapper" | "custom" | "unknown";
  docsPath: string | null;
  docsReady: boolean;
  propsType: "CartesianProps" | "PieProps";
};

export type ChartDocgenPayload = {
  generatedAt: string;
  counts: {
    totalCharts: number;
    docsReady: number;
    native: number;
    alias: number;
    wrapper: number;
  };
  propsByType: {
    CartesianProps: PropsRow[];
    PieProps: PropsRow[];
  };
  charts: ChartDocgenEntry[];
};
