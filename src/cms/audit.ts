import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from "payload";
import { isAdmin } from "./access";
import { removeFromIndex, upsertToIndex } from "../lib/search-index";

export const AuditLogs: CollectionConfig = {
  slug: "audit-logs",
  admin: { useAsTitle: "summary", defaultColumns: ["summary", "user", "createdAt"], group: "Admin" },
  access: { read: isAdmin, create: () => false, update: () => false, delete: isAdmin },
  fields: [
    { name: "summary", type: "text" },
    { name: "action", type: "select", options: ["create", "update", "delete"] },
    { name: "collectionSlug", type: "text" },
    { name: "docId", type: "text" },
    { name: "user", type: "text" },
  ],
};

const SKIP = new Set(["audit-logs", "payload-preferences", "payload-migrations", "payload-locked-documents", "payload-jobs"]);

const log = async (req: Parameters<CollectionAfterChangeHook>[0]["req"], action: string, slug: string, id: unknown, title: unknown) => {
  const user = (req.user as { email?: string } | null)?.email ?? "system";
  await req.payload.create({
    collection: "audit-logs",
    data: { action, collectionSlug: slug, docId: String(id), user, summary: `${user} ${action}d ${slug} "${String(title ?? id).slice(0, 80)}"` },
    overrideAccess: true,
    req,
  });
};

const afterChange: CollectionAfterChangeHook = async ({ doc, req, operation, collection }) => {
  if (!SKIP.has(collection.slug)) await log(req, operation, collection.slug, doc.id, doc.name ?? doc.title ?? doc.email);
  if (collection.slug === "products") await upsertToIndex(doc);
  return doc;
};

const afterDelete: CollectionAfterDeleteHook = async ({ doc, req, collection }) => {
  if (!SKIP.has(collection.slug)) await log(req, "delete", collection.slug, doc.id, doc.name ?? doc.title ?? doc.email);
  if (collection.slug === "products") await removeFromIndex(doc.slug);
  return doc;
};

/** Adds audit logging (and search-index sync for products) to every collection. */
export function withAudit(collections: CollectionConfig[]): CollectionConfig[] {
  return collections.map((c) =>
    SKIP.has(c.slug)
      ? c
      : { ...c, hooks: { ...c.hooks, afterChange: [...(c.hooks?.afterChange ?? []), afterChange], afterDelete: [...(c.hooks?.afterDelete ?? []), afterDelete] } },
  );
}
