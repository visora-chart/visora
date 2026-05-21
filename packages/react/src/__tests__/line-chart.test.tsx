import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LineChart } from "@visora/react";

describe("LineChart", () => {
  it("renders accessible svg chart surface", () => {
    render(
      <LineChart
        data={[
          { x: 1, y: 10 },
          { x: 2, y: 14 },
          { x: 3, y: 19 },
        ]}
        xKey="x"
        yKey="y"
        ariaLabel="Revenue trend"
      />,
    );

    expect(screen.getByLabelText("Revenue trend")).toBeTruthy();
  });
});
