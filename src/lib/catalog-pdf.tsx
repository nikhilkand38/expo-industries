import { Document, Image, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { Category, Product } from "./products";
import { site } from "./site";

const s = StyleSheet.create({
  page: { padding: 36, fontSize: 9, color: "#0f1726", fontFamily: "Helvetica" },
  cover: { backgroundColor: "#062a45", color: "#ffffff", padding: 56, justifyContent: "space-between" },
  coverTag: { fontSize: 10, letterSpacing: 3, color: "#5fe3bf" },
  coverTitle: { fontSize: 40, fontFamily: "Helvetica-Bold", marginTop: 12 },
  coverSub: { fontSize: 14, marginTop: 10, color: "#cbd5e1", lineHeight: 1.4 },
  coverFoot: { fontSize: 10, color: "#cbd5e1", lineHeight: 1.6 },
  catHead: { backgroundColor: "#0b3d63", color: "#ffffff", padding: 12, borderRadius: 8, marginBottom: 12 },
  catTitle: { fontSize: 16, fontFamily: "Helvetica-Bold" },
  catBlurb: { fontSize: 9, color: "#cbd5e1", marginTop: 2 },
  card: { flexDirection: "row", borderWidth: 1, borderColor: "#e3e8ef", borderRadius: 8, padding: 10, marginBottom: 10 },
  swatch: { width: 56, height: 70, borderRadius: 6, marginRight: 12 },
  name: { fontSize: 12, fontFamily: "Helvetica-Bold", color: "#062a45" },
  short: { fontSize: 8.5, color: "#5b6678", marginTop: 2, marginBottom: 6 },
  row: { flexDirection: "row", marginBottom: 2 },
  key: { width: 70, color: "#5b6678" },
  val: { flex: 1, fontFamily: "Helvetica-Bold" },
  qr: { width: 62, height: 62, marginLeft: 10 },
  link: { fontSize: 7, color: "#13b38b", marginTop: 4, textDecoration: "none" },
  footer: { position: "absolute", bottom: 18, left: 36, right: 36, flexDirection: "row", justifyContent: "space-between", fontSize: 7, color: "#94a3b8" },
});

export function CatalogPdf({ categories, products, qr }: { categories: Category[]; products: Product[]; qr: Record<string, string> }) {
  const year = new Date().getFullYear();
  return (
    <Document title={`${site.name} - Product Catalog ${year}`} author={site.name}>
      <Page size="A4" style={[s.page, s.cover]}>
        <View>
          <Text style={s.coverTag}>PRODUCT CATALOG {year}</Text>
          <Text style={s.coverTitle}>{site.name}</Text>
          <Text style={s.coverSub}>
            Courier bags, zipper pouches, BOPP & PP bags, poly bags, garbage bags, PVC pouches and packaging rolls. Manufactured in-house in Delhi, custom printed and delivered across India.
          </Text>
        </View>
        <View>
          <Text style={s.coverFoot}>{site.address}</Text>
          <Text style={s.coverFoot}>
            {site.phone} | {site.email}
          </Text>
          <Text style={s.coverFoot}>
            {site.url} | GSTIN {site.gstin}
          </Text>
        </View>
      </Page>

      {categories.map((c) => {
        const items = products.filter((p) => p.category === c.slug);
        if (!items.length) return null;
        return (
          <Page key={c.slug} size="A4" style={s.page} wrap>
            <View style={s.catHead}>
              <Text style={s.catTitle}>{c.name}</Text>
              <Text style={s.catBlurb}>{c.blurb}</Text>
            </View>
            {items.map((p) => (
              <View key={p.slug} style={s.card} wrap={false}>
                <View style={[s.swatch, { backgroundColor: p.colors[0] }]} />
                <View style={{ flex: 1 }}>
                  <Text style={s.name}>{p.name}</Text>
                  <Text style={s.short}>{p.short}</Text>
                  {(
                    [
                      ["Material", p.material],
                      ["Closure", p.closure],
                      ["Thickness", p.thickness],
                      ["Sizes", p.sizes.join(", ")],
                      ["MOQ", `${p.moq}  |  Lead time ${p.leadTime}`],
                    ] as const
                  ).map(([k, v]) => (
                    <View key={k} style={s.row}>
                      <Text style={s.key}>{k}</Text>
                      <Text style={s.val}>{v}</Text>
                    </View>
                  ))}
                  <Link src={`${site.url}/products/${p.slug}`} style={s.link}>
                    {`${site.url}/products/${p.slug}`}
                  </Link>
                </View>
                {qr[p.slug] && <Image src={qr[p.slug]} style={s.qr} />}
              </View>
            ))}
            <View style={s.footer} fixed>
              <Text>{site.name}</Text>
              <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
            </View>
          </Page>
        );
      })}
    </Document>
  );
}
