import { expect, test } from "@playwright/test";
import { site } from "../src/site";

test("the menu opens, and leads to the products", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Productos" })).toBeHidden();
  await page.getByRole("button", { name: "Menú" }).click();
  await page.getByRole("link", { name: "Productos" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Productos");
});

test("Escape closes the open menu, and the next click opens it again", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menú" });
  const link = page.getByRole("link", { name: "Productos" });
  await button.click();
  await expect(link).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(link).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await expect(link).toBeVisible();
});

test("Escape on a menu link gives the focus back to the button", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menú" });
  await button.click();
  await page.getByRole("link", { name: "Productos" }).focus();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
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
