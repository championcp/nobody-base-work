import { expect, test } from "@playwright/test";

test("H5 page is reachable", async ({ page }) => {
  await page.goto("/h5");
  await expect(page.getByRole("heading", { name: "H5 工作台" })).toBeVisible();
  await expect(page.getByRole("link", { name: "进入管理端" })).toBeVisible();
});
