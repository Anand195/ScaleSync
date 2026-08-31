import { test, expect } from "@playwright/test";

test("mobile menu toggles open and closed", async ({ page }) => {
  const viewport = page.viewportSize();
  test.skip(!viewport || viewport.width > 640, "inline nav is used above the sm breakpoint");

  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await expect(toggle).toBeVisible();

  await toggle.click();
  await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();

  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(page.getByRole("link", { name: "Sign in" })).toBeHidden();
});

test("desktop shows the inline nav with no menu toggle", async ({ page }) => {
  const viewport = page.viewportSize();
  test.skip(!viewport || viewport.width <= 640, "hamburger nav is used at/below the sm breakpoint");

  await page.goto("/");
  await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
});
