import { NextResponse } from "next/server";
import { getProducts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { searchIndex } from "@/lib/search-index";
import { clientIp, rateLimited } from "@/lib/security";

/** Typo-tolerant search via Meilisearch when configured; otherwise a simple keyword match. Returns product slugs. */
export async function GET(req: Request) {
  if (rateLimited(`search:${clientIp(req)}`, 60)) return NextResponse.json({ slugs: [] }, { status: 429 });
  const q = new URL(req.url).searchParams.get("q")?.trim().slice(0, 80) ?? "";
  if (!q) return NextResponse.json({ slugs: [] });

  try {
    const remote = await searchIndex(q);
    if (remote) return NextResponse.json({ slugs: remote });
  } catch (err) {
    console.error("[search]", err);
  }
  const tokens = q.toLowerCase().split(/\s+/);
  const products = await getProducts(await getLocale());
  const slugs = products
    .filter((p) => tokens.every((t) => `${p.name} ${p.material} ${p.short} ${p.applications.join(" ")}`.toLowerCase().includes(t)))
    .slice(0, 8)
    .map((p) => p.slug);
  return NextResponse.json({ slugs });
}
