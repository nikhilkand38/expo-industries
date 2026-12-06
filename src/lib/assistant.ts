import type { Product } from "./products";
import type { Faq } from "./data";

const STOP = new Set(["the", "a", "an", "for", "of", "to", "and", "or", "is", "are", "i", "me", "my", "we", "you", "do", "what", "which", "need", "want", "bag", "bags", "with", "in", "on", "it", "can", "your"]);

export const tokenize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP.has(t));

function score(tokens: string[], text: string) {
  const hay = text.toLowerCase();
  return tokens.reduce((s, t) => s + (hay.includes(t) ? (t.length > 4 ? 2 : 1) : 0), 0);
}

export function retrieve(query: string, products: Product[], faqs: Faq[]) {
  const tokens = tokenize(query);
  const rankedProducts = products
    .map((p) => ({ p, s: score(tokens, `${p.name} ${p.name} ${p.material} ${p.closure} ${p.short} ${p.applications.join(" ")} ${p.category}`) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 5)
    .map((x) => x.p);
  const rankedFaqs = faqs
    .map((f) => ({ f, s: score(tokens, `${f.q} ${f.a}`) }))
    .filter((x) => x.s > 1)
    .sort((a, b) => b.s - a.s)
    .slice(0, 2)
    .map((x) => x.f);
  return { products: rankedProducts, faqs: rankedFaqs };
}

export function contextBlock(products: Product[], faqs: Faq[]) {
  const p = products.map((x) => `- ${x.name} (/products/${x.slug}): ${x.short} Material: ${x.material}. Closure: ${x.closure}. Thickness: ${x.thickness}. Sizes: ${x.sizes.join(", ")}. MOQ: ${x.moq}. Lead time: ${x.leadTime}.`);
  const f = faqs.map((x) => `- Q: ${x.q} A: ${x.a}`);
  return [`PRODUCTS:\n${p.join("\n") || "- (none matched)"}`, `FAQS:\n${f.join("\n") || "- (none matched)"}`].join("\n\n");
}

export function ruleBasedAnswer(query: string, products: Product[], faqs: Faq[]) {
  if (/price|rate|cost|quote|₹|rs\b|kitna|दाम|कीमत/i.test(query)) {
    return "Prices depend on size, thickness, printing and quantity. Add the products to your enquiry basket or tap 'Continue on WhatsApp' and our team will share the best factory price, usually within an hour.";
  }
  if (faqs[0]) return faqs[0].a + (products.length ? " You may also like the products below." : "");
  if (products.length) return `Here ${products.length === 1 ? "is a product" : "are some products"} that match what you're looking for. Tap one to see sizes, thickness and MOQ.`;
  return "I couldn't find an exact match. Tell me what you're packing (e.g. 'courier bag for t-shirts' or 'pouch for 500 g spices'), or chat with our team on WhatsApp.";
}
