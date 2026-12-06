import { cache } from "react";
import { draftMode } from "next/headers";
import { categories as staticCategories, products as staticProducts, type Category, type Product } from "./products";
import { faqs as staticFaqs, industries as staticIndustries, posts as staticPosts, testimonials as staticTestimonials, type Industry, type Post } from "./content";
import type { Locale } from "./i18n";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Doc = Record<string, any>;

export const cmsEnabled = Boolean(process.env.DATABASE_URI && process.env.PAYLOAD_SECRET);

export type Testimonial = { name: string; role: string; text: string; rating: number };
export type Faq = { q: string; a: string; topic?: string };
export type BlogPost = Post & { content?: unknown };
export type Settings = { announcement?: string; popup: { enabled: boolean; title: string; text: string; delaySeconds: number } };

const defaultSettings: Settings = {
  popup: { enabled: true, title: "Get our 2026 product catalog", text: "Download the full catalog with sizes, specifications and MOQ - free.", delaySeconds: 25 },
};

async function payloadClient() {
  const [{ getPayload }, { default: config }] = await Promise.all([import("payload"), import("@payload-config")]);
  return getPayload({ config });
}

// Uses Payload CMS when configured; otherwise (or on any CMS error) serves the built-in static catalog.
async function fromCms<T>(query: (p: Awaited<ReturnType<typeof payloadClient>>) => Promise<T>, fallback: () => T): Promise<T> {
  if (!cmsEnabled) return fallback();
  try {
    return await query(await payloadClient());
  } catch (err) {
    console.error("[cms] falling back to static data:", err);
    return fallback();
  }
}

const list = (arr?: Doc[]) => (arr ?? []).map((x) => x.value).filter(Boolean) as string[];
const media = (m: unknown) => (m && typeof m === "object" ? ((m as Doc).url as string | undefined) : undefined);
const meta = (d: Doc) => (d.meta ? { title: d.meta.title || undefined, description: d.meta.description || undefined, image: media(d.meta.image) } : undefined);

async function isDraft() {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

function mapCategory(d: Doc): Category {
  return { slug: d.slug, name: d.name, blurb: d.blurb ?? "", shape: d.shape, color: d.color ?? "#13b38b", transparent: !!d.transparent, image: media(d.image), seo: meta(d) };
}

function mapProduct(d: Doc): Product {
  const colors = list(d.colors);
  return {
    slug: d.slug,
    name: d.name,
    category: typeof d.category === "object" ? d.category?.slug ?? "" : "",
    shape: d.shape,
    colors: colors.length ? colors : ["#13b38b"],
    transparent: !!d.transparent,
    printed: !!d.printed,
    pod: !!d.pod,
    window: !!d.window,
    images: (d.images ?? []).filter((m: unknown) => m && typeof m === "object").map((m: Doc) => ({ url: m.sizes?.card?.url ?? m.url, alt: m.alt ?? d.name })),
    video: d.video || undefined,
    specSheet: media(d.specSheet),
    priceMode: d.priceMode ?? "on-request",
    priceUnit: d.priceUnit ?? "per piece",
    priceMin: d.priceMin ?? undefined,
    priceMax: d.priceMax ?? undefined,
    priceSlabs: (d.priceSlabs ?? []).map((s: Doc) => ({ minQty: s.minQty, price: s.price })),
    faqs: (d.faqs ?? []).map((f: Doc) => ({ q: f.q, a: f.a })),
    material: d.material ?? "",
    materialTag: d.materialTag ?? "",
    closure: d.closure ?? "",
    closureTag: d.closureTag ?? "",
    printing: d.printing ?? "",
    sizes: list(d.sizes),
    thickness: d.thickness ?? "",
    moq: d.moq ?? "",
    leadTime: d.leadTime ?? "",
    applications: list(d.applications),
    badges: d.badges ?? [],
    short: d.short ?? "",
    description: d.description ?? "",
    seo: meta(d),
  };
}

export const getCategories = cache((locale: Locale) =>
  fromCms(
    async (p) => (await p.find({ collection: "categories", locale, limit: 100, sort: "order", depth: 1 })).docs.map(mapCategory),
    () => staticCategories,
  ),
);

export const getProducts = cache((locale: Locale) =>
  fromCms(
    async (p) => {
      const draft = await isDraft();
      const res = await p.find({
        collection: "products",
        locale,
        limit: 1000,
        sort: "order",
        depth: 1,
        draft,
        ...(draft ? {} : { where: { _status: { equals: "published" } } }),
      });
      return res.docs.map(mapProduct);
    },
    () => staticProducts,
  ),
);

export async function getProduct(slug: string, locale: Locale) {
  return (await getProducts(locale)).find((p) => p.slug === slug);
}

export const getIndustries = cache((locale: Locale) =>
  fromCms<Industry[]>(
    async (p) =>
      (await p.find({ collection: "industries", locale, limit: 50, depth: 1 })).docs.map((d: Doc) => ({
        slug: d.slug,
        name: d.name,
        icon: d.icon ?? "ShoppingBag",
        summary: d.summary ?? "",
        intro: d.intro ?? "",
        challenges: list(d.challenges),
        products: (d.products ?? []).map((x: Doc) => (typeof x === "object" ? x.slug : "")).filter(Boolean),
        caseStudy: d.caseStudy ?? "",
        seo: meta(d),
      })),
    () => staticIndustries,
  ),
);

export const getPosts = cache((locale: Locale) =>
  fromCms<BlogPost[]>(
    async (p) => {
      const draft = await isDraft();
      const res = await p.find({ collection: "posts", locale, limit: 100, sort: "-publishedAt", draft, ...(draft ? {} : { where: { _status: { equals: "published" } } }) });
      return res.docs.map((d: Doc) => ({
        slug: d.slug,
        title: d.title,
        excerpt: d.excerpt ?? "",
        category: d.category ?? "Guides",
        author: d.author ?? "Expo Packaging Team",
        publishedAt: d.publishedAt ?? d.createdAt,
        body: [],
        content: d.content,
        seo: meta(d),
      }));
    },
    () => staticPosts,
  ),
);

/** Resolves a redirect created in the admin panel (Redirects collection) for a missing path. */
export async function findRedirect(path: string): Promise<string | null> {
  if (!cmsEnabled) return null;
  try {
    const p = await payloadClient();
    const { docs } = await p.find({ collection: "redirects", where: { from: { equals: path } }, limit: 1, depth: 1 });
    const to = (docs[0] as Doc | undefined)?.to;
    if (!to) return null;
    if (to.type === "custom") return typeof to.url === "string" ? to.url : null;
    const ref = to.reference;
    const base: Record<string, string> = { products: "/products/", posts: "/blog/", industries: "/industries/" };
    return ref?.value?.slug && base[ref.relationTo] ? `${base[ref.relationTo]}${ref.value.slug}` : null;
  } catch (err) {
    console.error("[cms] redirect lookup failed", err);
    return null;
  }
}

export const getTestimonials = cache((locale: Locale) =>
  fromCms<Testimonial[]>(
    async (p) =>
      (await p.find({ collection: "testimonials", locale, limit: 50, where: { approved: { equals: true } } })).docs.map((d: Doc) => ({
        name: d.name,
        role: d.role ?? "",
        text: d.text,
        rating: d.rating ?? 5,
      })),
    () => staticTestimonials.map((t) => ({ ...t, rating: 5 })),
  ),
);

export const getFaqs = cache((locale: Locale) =>
  fromCms<Faq[]>(
    async (p) => (await p.find({ collection: "faqs", locale, limit: 100, sort: "order" })).docs.map((d: Doc) => ({ q: d.q, a: d.a, topic: d.topic })),
    () => staticFaqs.map((f) => ({ ...f })),
  ),
);

export const getSettings = cache((locale: Locale) =>
  fromCms<Settings>(
    async (p) => {
      const g = (await p.findGlobal({ slug: "site-settings", locale })) as Doc;
      return { announcement: g.announcement || undefined, popup: { ...defaultSettings.popup, ...(g.popup ?? {}) } };
    },
    () => defaultSettings,
  ),
);

export const getGallery = cache((locale: Locale) =>
  fromCms<{ url: string; alt: string }[]>(
    async (p) =>
      (await p.find({ collection: "media", locale, limit: 60, sort: "-createdAt", where: { mimeType: { like: "image" } } })).docs.map((d: Doc) => ({
        url: d.sizes?.card?.url ?? d.url,
        alt: d.alt ?? "",
      })),
    () => [],
  ),
);

export async function saveLead(data: Doc) {
  if (!cmsEnabled) return false;
  try {
    const p = await payloadClient();
    await p.create({ collection: "enquiries", data, overrideAccess: true });
    return true;
  } catch (err) {
    console.error("[cms] could not save lead:", err);
    return false;
  }
}

export async function saveArtwork(data: Buffer, name: string, mimetype: string, alt: string): Promise<string | number | null> {
  if (!cmsEnabled) return null;
  try {
    const p = await payloadClient();
    const doc = await p.create({ collection: "media", data: { alt }, file: { data, name, mimetype, size: data.length }, overrideAccess: true });
    return doc.id as string | number;
  } catch (err) {
    console.error("[cms] could not save artwork:", err);
    return null;
  }
}

export async function saveSubscriber(email: string) {
  if (!cmsEnabled) return false;
  try {
    const p = await payloadClient();
    const existing = await p.find({ collection: "subscribers", where: { email: { equals: email } }, limit: 1, overrideAccess: true });
    if (!existing.docs.length) await p.create({ collection: "subscribers", data: { email }, overrideAccess: true });
    return true;
  } catch (err) {
    console.error("[cms] could not save subscriber:", err);
    return false;
  }
}

export async function saveReview(data: { name: string; role?: string; text: string; rating: number }) {
  if (!cmsEnabled) return false;
  try {
    const p = await payloadClient();
    await p.create({ collection: "testimonials", data: { ...data, approved: false }, overrideAccess: true });
    return true;
  } catch (err) {
    console.error("[cms] could not save review:", err);
    return false;
  }
}
