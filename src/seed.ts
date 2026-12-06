/**
 * Seeds Payload CMS with the built-in catalog. Run once after setting DATABASE_URI:
 *   SEED_ADMIN_EMAIL=you@company.com SEED_ADMIN_PASSWORD=strong-pass npm run seed
 */
import { getPayload, type CollectionSlug } from "payload";
import config from "./payload.config";
import { categories, products } from "./lib/products";
import { faqs, industries, posts, testimonials } from "./lib/content";

const payload = await getPayload({ config });
const v = (xs: string[]) => xs.map((value) => ({ value }));
const lexical = (paragraphs: string[]) => ({
  root: {
    type: "root",
    format: "",
    indent: 0,
    version: 1,
    direction: "ltr",
    children: paragraphs.map((text) => ({
      type: "paragraph",
      format: "",
      indent: 0,
      version: 1,
      direction: "ltr",
      textFormat: 0,
      children: [{ type: "text", text, format: 0, detail: 0, mode: "normal", style: "", version: 1 }],
    })),
  },
});

async function upsert(collection: CollectionSlug, slug: string, data: Record<string, unknown>) {
  const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1 });
  if (found.docs[0]) return payload.update({ collection, id: found.docs[0].id, data: data as never });
  return payload.create({ collection, data: data as never });
}

const users = await payload.count({ collection: "users" });
if (users.totalDocs === 0 && process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD) {
  await payload.create({ collection: "users", data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD, role: "admin", name: "Admin" } as never });
  payload.logger.info("Created admin user");
}

const catIds: Record<string, string | number> = {};
for (const [i, c] of categories.entries()) {
  const doc = await upsert("categories", c.slug, { ...c, order: i });
  catIds[c.slug] = doc.id;
}

const productIds: Record<string, string | number> = {};
for (const [i, p] of products.entries()) {
  const doc = await upsert("products", p.slug, {
    ...p,
    category: catIds[p.category],
    colors: v(p.colors),
    sizes: v(p.sizes),
    applications: v(p.applications),
    images: [],
    order: i,
    _status: "published",
  });
  productIds[p.slug] = doc.id;
}

for (const ind of industries) {
  await upsert("industries", ind.slug, { ...ind, challenges: v(ind.challenges), products: ind.products.map((s) => productIds[s]).filter(Boolean) });
}

for (const post of posts) {
  await upsert("posts", post.slug, { ...post, content: lexical(post.body), _status: "published" });
}

if ((await payload.count({ collection: "faqs" })).totalDocs === 0) {
  for (const [i, f] of faqs.entries()) await payload.create({ collection: "faqs", data: { ...f, order: i } as never });
}
if ((await payload.count({ collection: "testimonials" })).totalDocs === 0) {
  for (const t of testimonials) await payload.create({ collection: "testimonials", data: { ...t, rating: 5, approved: true } as never });
}

payload.logger.info("Seed complete");
process.exit(0);
