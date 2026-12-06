import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { getCategories, getProducts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { langAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Product Catalog - Courier Bags, Pouches, Poly Bags & Rolls",
  description:
    "Browse Expo Packaging's full catalog: courier bags, zipper pouches, BOPP & PP bags, LD/HDPE bags, garbage bags, PVC pouches, stretch film and bubble rolls.",
  alternates: langAlternates("/products"),
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ cat?: string; q?: string }> }) {
  const { cat = "", q = "" } = await searchParams;
  const locale = await getLocale();
  const [categories, products] = await Promise.all([getCategories(locale), getProducts(locale)]);
  const category = categories.find((c) => c.slug === cat);

  return (
    <>
      <PageHero
        eyebrow="Product catalog"
        title={
          category ? (
            category.name
          ) : (
            <>
              Every bag. <span className="text-gradient">Every size.</span> One supplier.
            </>
          )
        }
        text={category?.blurb ?? "Filter by material, closure and use-case. Add multiple products to your enquiry basket and get a single quote."}
        crumbs={[{ href: "/", label: "Home" }, ...(category ? [{ href: "/products", label: "Products" }, { label: category.name }] : [{ label: "Products" }])]}
      />
      <CatalogClient key={cat} initialCat={category ? cat : ""} initialQ={q.slice(0, 80)} products={products} categories={categories} />
    </>
  );
}
