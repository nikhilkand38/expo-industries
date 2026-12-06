import { describe, expect, it } from "vitest";
import { colourFamily, productColours, products, thicknessBand } from "@/lib/products";
import { detectFileType, safeFileName, virusScan } from "@/lib/files";
import { toWhatsAppNumber } from "@/lib/leads";
import { langAlternates } from "@/lib/seo";
import { cities, industries, posts } from "@/lib/content";

describe("colour & thickness facets", () => {
  it("maps hex colours to families", () => {
    expect(colourFamily("#ffffff")).toBe("White");
    expect(colourFamily("#111827")).toBe("Black");
    expect(colourFamily("#1f6feb")).toBe("Blue");
    expect(colourFamily("#16a34a")).toBe("Green");
    expect(colourFamily("#e11d48")).toBe("Red");
    expect(colourFamily("#b8865b")).toBe("Orange");
  });
  it("treats transparent products as Transparent", () => {
    const bopp = products.find((p) => p.slug === "bopp-transparent-bag")!;
    expect(productColours(bopp)).toEqual(["Transparent"]);
  });
  it("bands thickness strings", () => {
    expect(thicknessBand("50 - 70 micron")).toBe("50 - 100 micron");
    expect(thicknessBand("17 - 25 micron")).toBe("Up to 50 micron");
    expect(thicknessBand("150 - 300 micron")).toBe("100+ micron");
    expect(thicknessBand("90 - 120 GSM")).toBe("GSM rated");
    expect(thicknessBand("Medium duty")).toBe("Custom / other");
  });
});

describe("file upload safety", () => {
  it("detects real file types from magic bytes", () => {
    expect(detectFileType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0, 0]))?.ext).toBe("png");
    expect(detectFileType(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]))?.ext).toBe("pdf");
    expect(detectFileType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))?.ext).toBe("jpg");
  });
  it("rejects executables and scripts disguised by extension", () => {
    expect(detectFileType(new Uint8Array([0x4d, 0x5a, 0x90, 0x00]))).toBeNull();
    expect(detectFileType(new TextEncoder().encode("<svg onload=alert(1)>"))).toBeNull();
  });
  it("sanitises file names", () => {
    expect(safeFileName("../../etc/pass wd.png", "png")).toMatch(/^etc-pass-wd-\d+\.png$/);
  });
  it("treats scanning as clean when no scanner is configured", async () => {
    expect((await virusScan(new Uint8Array([1, 2, 3]))).clean).toBe(true);
  });
});

describe("misc helpers", () => {
  it("normalises Indian phone numbers for WhatsApp", () => {
    expect(toWhatsAppNumber("98765 43210")).toBe("919876543210");
    expect(toWhatsAppNumber("+91-98765-43210")).toBe("919876543210");
  });
  it("builds hreflang alternates", () => {
    expect(langAlternates("/products").languages["hi-IN"]).toBe("/products?lang=hi");
    expect(langAlternates("/products?cat=x").languages["hi-IN"]).toBe("/products?cat=x&lang=hi");
  });
});

describe("content integrity", () => {
  const slugs = new Set(products.map((p) => p.slug));
  it("industry recommendations point to real products", () => {
    for (const ind of industries) for (const s of ind.products) expect(slugs.has(s), `${ind.slug} -> ${s}`).toBe(true);
  });
  it("slugs are unique and URL-safe", () => {
    for (const list of [products.map((p) => p.slug), industries.map((i) => i.slug), posts.map((p) => p.slug), cities.map((c) => c.slug)]) {
      expect(new Set(list).size).toBe(list.length);
      for (const s of list) expect(s).toMatch(/^[a-z0-9-]+$/);
    }
  });
});
