import type { MetadataRoute } from "next";
import { getIndustries, getPosts, getProducts } from "@/lib/data";
import { cities } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, industries, posts] = await Promise.all([getProducts("en"), getIndustries("en"), getPosts("en")]);
  const pages = [
    "",
    "/products",
    "/custom-printing",
    "/industries",
    "/about",
    "/infrastructure",
    "/quality",
    "/sustainability",
    "/gallery",
    "/clients",
    "/blog",
    "/faq",
    "/size-guide",
    "/catalog",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
  ].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));

  return [
    ...pages,
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...industries.map((i) => ({ url: `${site.url}/industries/${i.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...cities.map((c) => ({ url: `${site.url}/packaging-in/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...posts.map((b) => ({ url: `${site.url}/blog/${b.slug}`, lastModified: b.publishedAt, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
