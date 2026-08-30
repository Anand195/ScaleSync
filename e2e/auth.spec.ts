import { test, expect } from "@playwright/test";

test("register creates an account and lands on the dashboard", async ({ page }) => {
  const email = `qa-${Date.now()}@example.com`;
  await page.goto("/register");
  await page.fill('input[name="name"]', "QA Tester");
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', "correct-horse-battery");
  await page.click('button[type="submit"]');
  await page.waitForURL("**/dashboard");
  await expect(page.getByRole("heading", { name: /Nothing enrolled yet/ })).toBeVisible();
});

test("registering the same email twice shows an error instead of a duplicate account", async ({ page }) => {
  const email = `qa-dup-${Date.now()}@example.com`;
  await page.goto("/register");
  await page.fill('input[name="name"]', "QA Tester");
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', "correct-horse-battery");
  await page.click('button[type="submit"]');
  await page.waitForURL("**/dashboard");

  await page.goto("/register");
  await page.fill('input[name="name"]', "QA Tester");
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', "correct-horse-battery");
  await page.click('button[type="submit"]');
  await expect(page.getByText(/already exists/i)).toBeVisible();
});

test("login with a wrong password shows an error and does not sign in", async ({ page }) => {
  await page.goto("/login");
  await page.fill('input[name="email"]', "admin@scalesync.ai");
  await page.fill('input[name="password"]', "the-wrong-password");
  await page.click('button[type="submit"]');
  await expect(page.getByText(/invalid email or password/i)).toBeVisible();
  await expect(page).toHaveURL(/login/);
});

test("login with correct credentials reaches the dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.fill('input[name="email"]', "admin@scalesync.ai");
  await page.fill('input[name="password"]', "changeme123");
  await page.click('button[type="submit"]');
  await page.waitForURL("**/dashboard");
});
