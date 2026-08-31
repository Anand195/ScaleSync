import { test, expect } from "@playwright/test";

test("home page shows the hero and primary CTAs", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /AI skills, taught/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "Browse courses" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Create free account" })).toBeVisible();
});

test("courses catalog lists the seeded course", async ({ page }) => {
  await page.goto("/courses");
  await expect(page.getByRole("heading", { name: "AI Tools for Engineers" })).toBeVisible();
  await expect(page.getByText(/published course/)).toBeVisible();
});

test("course detail shows the syllabus and an enroll action", async ({ page }) => {
  await page.goto("/courses/ai-tools-for-engineers");
  await expect(page.getByRole("heading", { name: "AI Tools for Engineers" })).toBeVisible();
  await expect(page.getByText("Prompting for engineers")).toBeVisible();
  await expect(page.getByRole("button", { name: /Enroll/ })).toBeVisible();
});

test("unknown course slug 404s", async ({ page }) => {
  const response = await page.goto("/courses/does-not-exist");
  expect(response?.status()).toBe(404);
});
