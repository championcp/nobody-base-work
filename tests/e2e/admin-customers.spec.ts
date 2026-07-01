import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { expect, test } from "@playwright/test";

test.beforeAll(() => {
  fs.rmSync("./data/e2e.db", { force: true });
  execFileSync("pnpm", ["db:push"], {
    env: {
      ...process.env,
      DATABASE_URL: "file:./data/e2e.db",
      DATABASE_PROVIDER: "sqlite",
    },
    stdio: "ignore",
  });
});

test("Customer reference page is reachable", async ({ page }) => {
  await page.goto("/admin/customers");
  await expect(
    page.getByRole("heading", { name: "客户管理参考模块" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "新增客户" })).toBeVisible();
  await expect(page.getByRole("button", { name: "创建客户" })).toBeVisible();
});
