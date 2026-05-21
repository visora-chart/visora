import { describe, expect, it } from "vitest";
import { computeDomain, computeLayout } from "@visora/core";

describe("core layout and domain", () => {
  it("computes bounded inner dimensions", () => {
    const layout = computeLayout({
      width: 400,
      height: 300,
      margin: { left: 50, right: 20 },
    });
    expect(layout.innerWidth).toBe(330);
    expect(layout.innerHeight).toBeGreaterThan(0);
  });

  it("computes y-domain from normalized values", () => {
    const domain = computeDomain([
      {
        id: "s1",
        points: [
          { x: 1, y: 12 },
          { x: 2, y: 31 },
        ],
      },
    ]);

    expect(domain).toEqual([12, 31]);
  });
});
