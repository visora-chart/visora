import { expect, test } from "@playwright/test";

const examples = ["grid", "axis", "legend", "heatmap", "sunburst", "treemap"];

for (const name of examples) {
  test(`${name} example renders a live chart`, async ({ page }) => {
    await page.goto(`/docs/examples/${name}`);
    await expect(page.locator("svg[role='img']").first()).toBeVisible();
  });
}
