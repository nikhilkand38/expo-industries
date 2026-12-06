import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { ProductShowcase } from "@/components/catalog/ProductShowcase";
import { ProductTabs } from "@/components/catalog/ProductTabs";
import { RecentlyViewed } from "@/components/catalog/RecentlyViewed";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { findRedirect, getCategories, getProduct, getProducts, getTestimonials } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { products as staticProducts } from "@/lib/products";
import { site } from "@/lib/site";
import { langAlternates } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return staticProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug, await getLocale());
  if (!p) return {};
  return {
    title: p.seo?.title ?? `${p.name} Manufacturer & Supplier`,
    description: p.seo?.description ?? `${p.short} ${p.material}, ${p.thickness}. MOQ ${p.moq}. Get the best price from ${site.name}, Delhi.`,
    alternates: langAlternates(`/products/${p.slug}`),
    ...(p.seo?.image ? { openGraph: { images: [p.seo.image] } } : {}),
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const locale = await getLocale();
  const [p, all, categories, testimonials] = await Promise.all([getProduct(slug, locale), getProducts(locale), getCategories(locale), getTestimonials(locale)]);
  if (!p) {
    const to = await findRedirect(`/products/${slug}`);
    if (to) permanentRedirect(to);
    notFound();
  }
  const cat = categories.find((c) => c.slug === p.category);
  const related = all
    .filter((x) => x.category === p.category && x.slug !== p.slug)
    .concat(all.filter((x) => x.category !== p.category))
    .slice(0, 3);

  const specs: [string, string][] = [
    ["Material", p.material],
    ["Closure", p.closure],
    ["Printing", p.printing],
    ["Thickness", p.thickness],
    ["Available sizes", p.sizes.join(", ")],
    ["Colours", `${p.colors.length} standard + custom`],
    ["Minimum order", p.moq],
    ["Lead time", p.leadTime],
    ["Applications", p.applications.join(", ")],
    ["Country of origin", "India"],
    ["Customisation", "Size, thickness, colour & print available"],
  ];

  const offers =
    p.priceMode === "range" && p.priceMin != null
      ? { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: p.priceMin, highPrice: p.priceMax, availability: "https://schema.org/InStock" }
      : p.priceMode === "slabs" && p.priceSlabs?.length
        ? { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: Math.min(...p.priceSlabs.map((s) => s.price)), highPrice: Math.max(...p.priceSlabs.map((s) => s.price)), availability: "https://schema.org/InStock" }
        : undefined;

  return (
    <>
      <div className="bg-navy-950 pb-6 pt-24 md:pt-36">
        <nav aria-label="Breadcrumb" className="container-x flex flex-wrap items-center gap-1 text-xs text-white/60">
          <Link href="/" className="hover:text-teal-300">Home</Link>
          <ChevronRight className="size-3" />
          <Link href="/products" className="hover:text-teal-300">Products</Link>
          {cat && (
            <>
              <ChevronRight className="size-3" />
              <Link href={`/products?cat=${cat.slug}`} className="hover:text-teal-300">{cat.name}</Link>
            </>
          )}
          <ChevronRight className="size-3" />
          <span className="text-white/90">{p.name}</span>
        </nav>
      </div>

      <section className="container-x py-12 md:py-16">
        <ProductShowcase p={p} />
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-x">
          <ProductTabs p={p} specs={specs} reviews={testimonials.slice(0, 3)} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="h2 text-3xl!">You may also need</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
        </div>
      </section>

      <RecentlyViewed exclude={p.slug} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Product",
              name: p.name,
              description: p.description,
              category: cat?.name,
              material: p.material,
              image: p.images?.map((i) => new URL(i.url, site.url).toString()) ?? [`${site.url}/products/${p.slug}/opengraph-image`],
              brand: { "@type": "Brand", name: site.name },
              manufacturer: { "@id": `${site.url}/#org` },
              url: `${site.url}/products/${p.slug}`,
              ...(offers ? { offers } : {}),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
                ...(cat ? [{ "@type": "ListItem", position: 3, name: cat.name, item: `${site.url}/products?cat=${cat.slug}` }] : []),
                { "@type": "ListItem", position: cat ? 4 : 3, name: p.name, item: `${site.url}/products/${p.slug}` },
              ],
            },
          ],
        }}
      />
    </>
  );
}
