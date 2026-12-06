/** Optional Meilisearch integration. Without MEILI_HOST the site searches in memory. */
const host = process.env.MEILI_HOST?.replace(/\/$/, "");
const key = process.env.MEILI_API_KEY;
const INDEX = "products";

export const searchIndexEnabled = Boolean(host);

async function meili(path: string, init: RequestInit) {
  if (!host) return null;
  const res = await fetch(`${host}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(key ? { Authorization: `Bearer ${key}` } : {}), ...init.headers },
  });
  if (!res.ok) throw new Error(`Meilisearch ${res.status}: ${await res.text()}`);
  return res.json();
}

type Doc = Record<string, unknown> & { slug?: string; _status?: string };

export async function upsertToIndex(doc: Doc) {
  if (!host || !doc.slug) return;
  try {
    if (doc._status && doc._status !== "published") return removeFromIndex(doc.slug);
    const list = (v: unknown) => (Array.isArray(v) ? v.map((x: { value?: string }) => x?.value).filter(Boolean) : []);
    await meili(`/indexes/${INDEX}/documents?primaryKey=slug`, {
      method: "POST",
      body: JSON.stringify([
        { slug: doc.slug, name: doc.name, short: doc.short, material: doc.material, closure: doc.closure, applications: list(doc.applications), sizes: list(doc.sizes) },
      ]),
    });
  } catch (err) {
    console.error("[search] index update failed", err);
  }
}

export async function removeFromIndex(slug?: string) {
  if (!host || !slug) return;
  try {
    await meili(`/indexes/${INDEX}/documents/${encodeURIComponent(slug)}`, { method: "DELETE" });
  } catch (err) {
    console.error("[search] index delete failed", err);
  }
}

export async function searchIndex(q: string, limit = 8): Promise<string[] | null> {
  if (!host) return null;
  const json = (await meili(`/indexes/${INDEX}/search`, { method: "POST", body: JSON.stringify({ q, limit }) })) as { hits?: { slug: string }[] } | null;
  return json?.hits?.map((h) => h.slug) ?? [];
}
