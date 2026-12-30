import { expect, test } from "@playwright/test";

test("tooltip example renders and shows tooltip on hover", async ({ page }) => {
  await page.goto("/docs/examples/tooltip");
  const chart = page.getByRole("img", { name: /tooltip chart preview/i });
  await expect(chart).toBeVisible();

  const box = await chart.boundingBox();
  if (!box) throw new Error("chart bounding box missing");

  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.4);
  const tooltip = page.getByRole("status");
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toContainText("Value");
});
