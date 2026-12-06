"use client";

import { useCatalog } from "@/components/catalog/CompareProvider";
import { ProductCard } from "@/components/ProductCard";

export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const { recent, products } = useCatalog();
  const items = recent
    .filter((s) => s !== exclude)
    .map((s) => products.find((p) => p.slug === s))
    .filter((p) => !!p)
    .slice(0, 4);

  if (!items.length) return null;
  return (
    <section className="section pt-0!">
      <div className="container-x">
        <h2 className="h2 text-3xl!">Recently viewed</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p!.slug} p={p!} />
          ))}
        </div>
      </div>
    </section>
  );
}
