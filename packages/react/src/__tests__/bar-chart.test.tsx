import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Chart } from "@visora/react";

describe("BarChart", () => {
  it("renders accessible svg chart surface", () => {
    render(
      <Chart.Root
        data={[
          { x: 1, y: 10 },
          { x: 2, y: 14 },
        ]}
        xKey="x"
        yKey="y"
        ariaLabel="Revenue bars"
      >
        <Chart.Bar />
      </Chart.Root>,
    );

    expect(screen.getByLabelText("Revenue bars")).toBeTruthy();
  });
});
