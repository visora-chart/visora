import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Chart } from "@visora/react";

describe("PieChart", () => {
  it("renders accessible svg chart surface", () => {
    render(
      <Chart.Root
        data={[
          { label: "A", value: 10 },
          { label: "B", value: 20 },
        ]}
        ariaLabel="Pie chart"
      >
        <Chart.Pie valueKey="value" />
      </Chart.Root>,
    );

    expect(screen.getByLabelText("Pie chart")).toBeTruthy();
  });
});
