import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // Skip the cookie banner and popup in tests.
  await page.addInitScript(() => {
    localStorage.setItem("expo-consent", "essential");
    sessionStorage.setItem("expo-popup-seen", "1");
  });
});

test("home page renders hero and key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Packaging that");
  await expect(page.getByRole("link", { name: /explore products/i }).first()).toBeVisible();
  await expect(page.locator("#faq")).toBeAttached();
});

test("catalog filters by category", async ({ page }) => {
  await page.goto("/products?cat=garbage-bags");
  await expect(page.locator("h1")).toHaveText("Garbage Bags");
  const cards = page.locator("article");
  await expect(cards.first()).toBeVisible();
  for (const name of await cards.locator("h3").allTextContents()) expect(name.toLowerCase()).toContain("garbage");
});

test("add to enquiry basket opens drawer", async ({ page }) => {
  await page.goto("/products/tamper-proof-courier-bag");
  await page.getByRole("button", { name: /add to enquiry basket/i }).click();
  await expect(page.getByRole("dialog", { name: /enquiry basket/i })).toBeVisible();
  await expect(page.getByRole("dialog", { name: /enquiry basket/i })).toContainText("Tamper-Proof Courier Bag");
});

test("product page shows specifications tab", async ({ page }) => {
  await page.goto("/products/printed-zipper-stand-up-pouch");
  await page.getByRole("tab", { name: "Specifications" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Minimum order");
});

test("search palette finds products", async ({ page, isMobile }) => {
  test.skip(isMobile, "Keyboard shortcut is desktop-only");
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await page.getByRole("textbox", { name: "Search" }).fill("bubble");
  await expect(page.getByRole("dialog", { name: /search products/i })).toContainText("Air Bubble Roll");
});

test("size guide recommends a size", async ({ page }) => {
  await page.goto("/size-guide");
  await expect(page.locator("#result")).toContainText("in");
});

test("enquiry API validates input", async ({ request }) => {
  const res = await request.post("/api/enquiry", { data: { name: "x", phone: "1" } });
  expect(res.status()).toBe(422);
});

test("unknown page shows 404", async ({ page }) => {
  const res = await page.goto("/products/does-not-exist");
  expect(res?.status()).toBe(404);
});
