import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { CompareTable } from "@/components/catalog/CompareTable";

export const metadata: Metadata = { title: "Compare Products", robots: { index: false } };

export default function ComparePage() {
  return (
    <>
      <PageHero eyebrow="Compare" title="Side-by-side comparison" text="Compare materials, closures, thickness, MOQ and pricing for up to three products." crumbs={[{ href: "/", label: "Home" }, { href: "/products", label: "Products" }, { label: "Compare" }]} />
      <section className="container-x py-12 md:py-16">
        <Suspense>
          <CompareTable />
        </Suspense>
      </section>
    </>
  );
}
