import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CatalogGate } from "@/components/catalog/CatalogGate";
import { BagArt } from "@/components/BagArt";

export const metadata: Metadata = { title: "Download Product Catalog (PDF)", description: "Free PDF catalog with all products, sizes, specifications and MOQ.", alternates: { canonical: "/catalog" } };

export default function CatalogPage() {
  return (
    <>
      <PageHero eyebrow="Free download" title="The complete Expo catalog" text="Every product, size, thickness and MOQ in one beautifully designed PDF - with QR codes to each product page." crumbs={[{ href: "/", label: "Home" }, { label: "Catalog" }]} />
      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-2 md:py-24">
        <div>
          <div className="relative mx-auto grid aspect-[3/4] max-w-sm place-items-center rounded-[2rem] bg-linear-to-br from-navy-900 via-navy to-teal p-8 shadow-2xl [transform:perspective(1000px)_rotateY(-12deg)]">
            <div className="grid-bg absolute inset-0 rounded-[2rem]" />
            <div className="relative text-center text-white">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-teal-300">2026 catalog</p>
              <p className="mt-2 font-display text-3xl font-extrabold">EXPO Packaging</p>
              <div className="mt-6 flex items-end justify-center">
                <BagArt shape="courier" color="#1f6feb" printed pod className="h-28 -rotate-12" />
                <BagArt shape="pouch" color="#13b38b" printed className="-ml-4 h-36" />
                <BagArt shape="bubble" color="#7dd3fc" transparent className="-ml-4 h-24 rotate-6" />
              </div>
            </div>
          </div>
          <ul className="mx-auto mt-10 max-w-sm space-y-2 text-sm text-slate-600">
            {["All categories & products", "Specifications, sizes & MOQ", "QR code to every product page", "Always current - generated live"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CircleCheck className="size-4 text-teal" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6 md:p-10">
          <h2 className="text-2xl font-extrabold text-navy-900">Where should we send updates?</h2>
          <p className="mt-1 text-sm text-slate-500">Enter your details to unlock the instant download.</p>
          <div className="mt-6">
            <CatalogGate />
          </div>
        </div>
      </section>
    </>
  );
}
