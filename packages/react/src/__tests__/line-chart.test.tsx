import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Chart } from "@visora/react";

describe("LineChart", () => {
  it("renders accessible svg chart surface", () => {
    render(
      <Chart.Root
        data={[
          { x: 1, y: 10 },
          { x: 2, y: 14 },
          { x: 3, y: 19 },
        ]}
        xKey="x"
        yKey="y"
        ariaLabel="Revenue trend"
      >
        <Chart.Line />
      </Chart.Root>,
    );

    expect(screen.getByLabelText("Revenue trend")).toBeTruthy();
  });
});
