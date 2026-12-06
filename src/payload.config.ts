import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { buildConfig, type GlobalConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { redirectsPlugin } from "@payloadcms/plugin-redirects";
import { importExportPlugin } from "@payloadcms/plugin-import-export";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { Categories, Enquiries, Faqs, Industries, Media, Posts, Products, Subscribers, Testimonials, Users } from "./cms/collections";
import { AuditLogs, withAudit } from "./cms/audit";
import { anyone, isAdmin } from "./cms/access";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const siteURL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const routeFor: Record<string, string> = { products: "/products", posts: "/blog", industries: "/industries", categories: "/products?cat=" };

const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  admin: { group: "Admin" },
  access: { read: anyone, update: isAdmin },
  fields: [
    { name: "announcement", type: "text", localized: true, admin: { description: "Optional text in the top bar" } },
    {
      name: "popup",
      type: "group",
      fields: [
        { name: "enabled", type: "checkbox", defaultValue: true },
        { name: "title", type: "text", localized: true, defaultValue: "Get our 2026 product catalog" },
        { name: "text", type: "textarea", localized: true, defaultValue: "Download the full catalog with sizes, specifications and MOQ - free." },
        { name: "delaySeconds", type: "number", defaultValue: 25 },
      ],
    },
  ],
};

const docPath = (collection: string, slug?: string) => {
  const base = routeFor[collection] ?? "";
  return base.endsWith("=") ? `${base}${slug ?? ""}` : `${base}/${slug ?? ""}`;
};

export default buildConfig({
  serverURL: siteURL,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " - Expo Packaging Admin" },
    livePreview: {
      collections: ["products", "posts", "industries"],
      url: ({ data, collectionConfig }) =>
        `${siteURL}/api/preview?secret=${encodeURIComponent(process.env.PREVIEW_SECRET ?? "")}&path=${encodeURIComponent(docPath(collectionConfig?.slug ?? "", data?.slug))}`,
      breakpoints: [
        { label: "Mobile", name: "mobile", width: 390, height: 844 },
        { label: "Tablet", name: "tablet", width: 820, height: 1180 },
        { label: "Desktop", name: "desktop", width: 1440, height: 900 },
      ],
    },
  },
  collections: withAudit([Products, Categories, Industries, Posts, Testimonials, Faqs, Media, Enquiries, Subscribers, Users]).concat(AuditLogs),
  globals: [SiteSettings],
  editor: lexicalEditor(),
  localization: {
    locales: [
      { label: "English", code: "en" },
      { label: "Hindi", code: "hi" },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  plugins: [
    seoPlugin({
      collections: ["products", "categories", "industries", "posts"],
      uploadsCollection: "media",
      generateTitle: ({ doc }) => `${(doc as { name?: string; title?: string })?.name ?? (doc as { title?: string })?.title ?? ""} | Expo Packaging`,
      generateDescription: ({ doc }) => {
        const d = doc as { short?: string; excerpt?: string; blurb?: string; intro?: string };
        return d?.short ?? d?.excerpt ?? d?.blurb ?? d?.intro ?? "";
      },
      generateURL: ({ doc, collectionSlug }) => `${siteURL}${docPath(collectionSlug ?? "", (doc as { slug?: string })?.slug)}`,
    }),
    redirectsPlugin({ collections: ["products", "posts", "industries"], overrides: { admin: { group: "Admin" } } }),
    importExportPlugin({ collections: ["products", "categories", "enquiries", "subscribers", "faqs"].map((slug) => ({ slug })) }),
    ...(process.env.BLOB_READ_WRITE_TOKEN ? [vercelBlobStorage({ collections: { media: true }, token: process.env.BLOB_READ_WRITE_TOKEN })] : []),
  ],
  secret: process.env.PAYLOAD_SECRET || "",
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URI || "" } }),
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  sharp,
});
