import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";

test.beforeAll(() => {
  execFileSync("docker", ["compose", "up", "-d", "postgres"], { stdio: "ignore" });
  execFileSync("pnpm", ["db:migrate"], { stdio: "ignore" });
});

test("Customer reference page is reachable", async ({ page }) => {
  await page.goto("/admin/customers");
  await expect(
    page.getByRole("heading", { name: "客户管理参考模块" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "新增客户" })).toBeVisible();
  await expect(page.getByRole("button", { name: "创建客户" })).toBeVisible();
});
