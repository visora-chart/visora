import { expect, test } from "@playwright/test";

test("fumadocs renders docs home", async ({ page }) => {
  await page.goto("/docs");
  await expect(
    page.getByRole("heading", { name: "Visora Chart Ecosystem" }),
  ).toBeVisible();
});
