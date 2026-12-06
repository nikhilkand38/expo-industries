import { createElement, type ReactElement } from "react";
import { renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { CatalogPdf } from "@/lib/catalog-pdf";
import { getCategories, getProducts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { site } from "@/lib/site";
import { clientIp, rateLimited } from "@/lib/security";

export const runtime = "nodejs";

export async function GET(req: Request) {
  if (rateLimited(`catalog:${clientIp(req)}`, 10)) return new Response("Too many requests", { status: 429 });

  const locale = await getLocale();
  const [categories, products] = await Promise.all([getCategories(locale), getProducts(locale)]);
  const qrEntries = await Promise.all(
    products.map(async (p) => [p.slug, await QRCode.toDataURL(`${site.url}/products/${p.slug}`, { margin: 0, width: 160, color: { dark: "#062a45" } })] as const),
  );

  const doc = createElement(CatalogPdf, { categories, products, qr: Object.fromEntries(qrEntries) }) as unknown as ReactElement<DocumentProps>;
  const pdf = await renderToBuffer(doc);

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="expo-packaging-catalog-${new Date().getFullYear()}.pdf"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
