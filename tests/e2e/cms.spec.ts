import { expect, test } from "@playwright/test";

// Runs only in the CMS CI job (PostgreSQL + seeded data).
test.skip(!process.env.CMS_E2E, "CMS not configured");

test("admin panel login page loads", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.locator("input[type=email], input[name=email]").first()).toBeVisible();
});

test("public REST API serves seeded products", async ({ request }) => {
  const res = await request.get("/api/products?limit=1&where[_status][equals]=published");
  expect(res.status()).toBe(200);
  expect((await res.json()).totalDocs).toBeGreaterThan(0);
});

test("leads are not publicly readable", async ({ request }) => {
  const res = await request.get("/api/enquiries");
  expect([401, 403]).toContain(res.status());
});

test("enquiry is stored in the CMS", async ({ request }) => {
  const res = await request.post("/api/enquiry", { data: { name: "CI Bot", phone: "9876543210", message: "CI test" } });
  expect(res.status()).toBe(200);
});

test("admin can log in and see the lead", async ({ request }) => {
  const login = await request.post("/api/users/login", { data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD } });
  expect(login.status()).toBe(200);
  const { token } = await login.json();
  const leads = await request.get("/api/enquiries?where[name][equals]=CI%20Bot", { headers: { Authorization: `JWT ${token}` } });
  expect((await leads.json()).totalDocs).toBeGreaterThan(0);
});
