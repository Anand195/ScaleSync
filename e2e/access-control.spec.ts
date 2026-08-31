import { test, expect } from "@playwright/test";

test("dashboard redirects an unauthenticated visitor to login", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login$/);
});

test("admin redirects an unauthenticated visitor to login", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/login$/);
});

test("a logged-in student is redirected away from /admin", async ({ page }) => {
  const email = `qa-student-${Date.now()}@example.com`;
  await page.goto("/register");
  await page.fill('input[name="name"]', "QA Student");
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', "correct-horse-battery");
  await page.click('button[type="submit"]');
  await page.waitForURL("**/dashboard");

  await page.goto("/admin");
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("the seeded admin can reach /admin and see real data", async ({ page }) => {
  await page.goto("/login");
  await page.fill('input[name="email"]', "admin@scalesync.ai");
  await page.fill('input[name="password"]', "changeme123");
  await page.click('button[type="submit"]');
  await page.waitForURL("**/dashboard");

  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
  await expect(page.getByText("Recent enrollments")).toBeVisible();
});
