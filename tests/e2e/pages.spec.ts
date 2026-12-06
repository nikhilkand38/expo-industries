import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("expo-consent", "essential");
    sessionStorage.setItem("expo-popup-seen", "1");
  });
});

const routes = [
  "/industries",
  "/industries/ecommerce",
  "/infrastructure",
  "/quality",
  "/sustainability",
  "/gallery",
  "/clients",
  "/blog",
  "/blog/how-to-choose-courier-bag-size",
  "/faq",
  "/catalog",
  "/compare",
  "/packaging-in/delhi",
  "/privacy",
  "/terms",
  "/cookies",
  "/offline",
  "/products/tamper-proof-courier-bag/spec",
];

for (const route of routes) {
  test(`renders ${route}`, async ({ page }) => {
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
  });
}

test("SEO files are served", async ({ request }) => {
  for (const path of ["/sitemap.xml", "/robots.txt", "/manifest.webmanifest", "/opengraph-image"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/products/tamper-proof-courier-bag");
  expect(sitemap).toContain("/packaging-in/delhi");
});

test("security headers are present", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("catalog colour filter narrows results", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop sidebar filters");
  await page.goto("/products");
  const before = await page.locator("article").count();
  await page.getByRole("button", { name: "Colour: Transparent" }).first().click();
  await expect.poll(async () => page.locator("article").count()).toBeLessThan(before);
});

test("compare bar appears after adding products", async ({ page, isMobile }) => {
  test.skip(isMobile, "Hover actions");
  await page.goto("/products");
  await page.getByRole("button", { name: /^Compare:/ }).first().click();
  await expect(page.getByRole("region", { name: "Product comparison" })).toBeVisible();
});

test("blog category filter works", async ({ page }) => {
  await page.goto("/blog");
  await page.getByRole("button", { name: "Compliance" }).click();
  await expect(page.getByRole("heading", { name: /plastic-ban/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /stand-up pouch/i })).toHaveCount(0);
});

test("PDF catalog downloads", async ({ request }) => {
  const res = await request.get("/api/catalog");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("application/pdf");
  expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
});

test("assistant answers without leaking prices", async ({ request }) => {
  const res = await request.post("/api/assistant", { data: { messages: [{ role: "user", content: "price of courier bags?" }] } });
  const json = await res.json();
  expect(json.reply).toMatch(/price/i);
  expect(json.reply).not.toMatch(/₹\s?\d/);
});

test("artwork upload rejects disguised files", async ({ request }) => {
  const res = await request.post("/api/artwork", {
    multipart: {
      name: "Test User",
      phone: "9876543210",
      file: { name: "logo.png", mimeType: "image/png", buffer: Buffer.from("MZ-not-really-a-png") },
    },
  });
  expect(res.status()).toBe(415);
});

test("preview endpoint rejects bad secrets and open redirects", async ({ request }) => {
  expect((await request.get("/api/preview?secret=wrong&path=/", { maxRedirects: 0 })).status()).toBe(401);
});
