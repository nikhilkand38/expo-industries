import { describe, expect, it } from "vitest";
import { enquirySchema, reviewSchema, subscribeSchema } from "@/lib/enquiry-schema";
import { recommend, recommendFlatSize, recommendThickness } from "@/lib/sizing";
import { retrieve, ruleBasedAnswer, tokenize } from "@/lib/assistant";
import { facetsOf, products } from "@/lib/products";
import { faqs } from "@/lib/content";
import { escapeHtml, rateLimited } from "@/lib/security";

describe("enquiry schema", () => {
  it("accepts a valid enquiry", () => {
    const r = enquirySchema.safeParse({ name: "Ravi Kumar", phone: "+91 98765 43210", items: [{ name: "Courier bag", qty: 5000 }] });
    expect(r.success).toBe(true);
  });
  it("rejects a bad phone number", () => {
    expect(enquirySchema.safeParse({ name: "Ravi", phone: "12ab" }).success).toBe(false);
  });
  it("rejects oversized messages", () => {
    expect(enquirySchema.safeParse({ name: "Ravi", phone: "9876543210", message: "x".repeat(2001) }).success).toBe(false);
  });
  it("validates reviews and subscriptions", () => {
    expect(reviewSchema.safeParse({ name: "Asha", text: "short", rating: 5 }).success).toBe(false);
    expect(subscribeSchema.safeParse({ email: "a@b.co" }).success).toBe(true);
  });
});

describe("sizing", () => {
  it("picks the smallest standard courier size that fits", () => {
    expect(recommendFlatSize(30, 20, 5)).toBe("12 x 16 in");
  });
  it("falls back to custom size for very large items", () => {
    expect(recommendFlatSize(100, 80, 30)).toMatch(/^Custom/);
  });
  it("scales thickness with weight and fragility", () => {
    expect(recommendThickness(0.2, false)).toBe("50 - 60 micron");
    expect(recommendThickness(0.2, true)).toBe("70 - 90 micron");
  });
  it("recommends pouches for food", () => {
    expect(recommend("food", 10, 10, 5, 0.5, false).size).toBe("500 g pouch");
  });
});

describe("assistant retrieval", () => {
  it("tokenizes and drops stop words", () => {
    expect(tokenize("I need a courier bag for the T-shirts")).toEqual(["courier", "shirts"]);
  });
  it("finds courier bags for a courier query", () => {
    const hits = retrieve("tamper proof courier", products, [...faqs]);
    expect(hits.products[0]?.category).toBe("courier-bags");
  });
  it("never quotes prices in rule-based mode", () => {
    expect(ruleBasedAnswer("what is the price?", [], [])).toMatch(/best factory price/);
  });
});

describe("catalog helpers", () => {
  it("builds facets from products", () => {
    const f = facetsOf(products);
    expect(f.material).toContain("LDPE");
    expect(f.closure).toContain("Zipper");
  });
  it("every product has at least one colour and size", () => {
    for (const p of products) {
      expect(p.colors.length).toBeGreaterThan(0);
      expect(p.sizes.length).toBeGreaterThan(0);
    }
  });
});

describe("security helpers", () => {
  it("escapes HTML", () => {
    expect(escapeHtml(`<script>"x"</script>`)).toBe("&lt;script&gt;&quot;x&quot;&lt;/script&gt;");
  });
  it("rate limits after the limit", () => {
    const key = `test-${Math.random()}`;
    const results = Array.from({ length: 4 }, () => rateLimited(key, 3));
    expect(results).toEqual([false, false, false, true]);
  });
});
