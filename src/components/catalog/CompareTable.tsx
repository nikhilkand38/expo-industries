"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, X } from "lucide-react";
import { useCatalog } from "@/components/catalog/CompareProvider";
import { ProductVisual } from "@/components/catalog/ProductVisual";
import { PriceTag } from "@/components/catalog/PriceTag";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import type { Product } from "@/lib/products";

const rows: [string, (p: Product) => string][] = [
  ["Material", (p) => p.material],
  ["Closure", (p) => p.closure],
  ["Printing", (p) => p.printing],
  ["Thickness", (p) => p.thickness],
  ["Sizes", (p) => p.sizes.join(", ")],
  ["Colours", (p) => String(p.colors.length)],
  ["MOQ", (p) => p.moq],
  ["Lead time", (p) => p.leadTime],
  ["Applications", (p) => p.applications.join(", ")],
];

export function CompareTable() {
  const params = useSearchParams();
  const { products, compare, toggleCompare } = useCatalog();
  const { add } = useEnquiry();
  const slugs = (params.get("items")?.split(",") ?? compare).slice(0, 3);
  const items = slugs.map((s) => products.find((p) => p.slug === s)).filter((p): p is Product => !!p);

  if (!items.length) {
    return (
      <div className="card p-12 text-center">
        <p className="text-lg font-bold text-navy-900">Nothing to compare yet.</p>
        <p className="mt-1 text-sm text-slate-500">Use the compare button on any product card to add up to 3 products.</p>
        <Link href="/products" className="btn btn-primary mt-6">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr>
            <th className="w-40 p-5" />
            {items.map((p) => (
              <th key={p.slug} className="p-5 text-left align-top">
                <div className="art-bg relative grid aspect-square place-items-center rounded-2xl">
                  <ProductVisual p={p} className="h-[80%] w-[80%]" />
                  <button onClick={() => toggleCompare(p.slug)} className="absolute right-2 top-2 rounded-full bg-white p-1.5 shadow" aria-label={`Remove ${p.name}`}>
                    <X className="size-4" />
                  </button>
                </div>
                <Link href={`/products/${p.slug}`} className="mt-4 block text-base font-bold text-navy-900 hover:text-teal">
                  {p.name}
                </Link>
                <PriceTag p={p} className="mt-2" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, get], i) => (
            <tr key={label} className={i % 2 ? "bg-mist/60" : ""}>
              <th className="p-4 text-left font-semibold text-slate-500">{label}</th>
              {items.map((p) => (
                <td key={p.slug} className="p-4 font-medium text-navy-900">
                  {get(p) || "-"}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td />
            {items.map((p) => (
              <td key={p.slug} className="p-4">
                <button
                  onClick={() => add({ slug: p.slug, name: p.name, shape: p.shape, color: p.colors[0], qty: 5000, size: p.sizes[0], transparent: p.transparent, printed: p.printed })}
                  className="btn btn-dark w-full"
                >
                  <Plus className="size-4" /> Add to enquiry
                </button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
