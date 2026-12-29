import { expect, test } from "@playwright/test";
import { site } from "../src/site";

test("the menu opens, and leads to the products", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Productos" })).toBeHidden();
  await page.getByRole("button", { name: "Menú" }).click();
  await page.getByRole("link", { name: "Productos" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Productos");
});

test("every row of hours is on the first page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("row")).toHaveCount(site.hours.length);
});

test("no page is wider than the screen", async ({ page }) => {
  for (const path of ["/", "/productos/"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});
