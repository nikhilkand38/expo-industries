import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Truck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { cities } from "@/lib/content";
import { getProducts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { site } from "@/lib/site";

type Params = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) return {};
  return {
    title: `Packaging Material Supplier in ${c.name} - Courier Bags, Pouches & Rolls`,
    description: `Factory-direct courier bags, zipper pouches, BOPP bags, garbage bags and packaging rolls delivered across ${c.name}. ${c.note}`,
    alternates: { canonical: `/packaging-in/${c.slug}` },
  };
}

export default async function CityPage({ params }: Params) {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) notFound();
  const best = (await getProducts(await getLocale())).filter((p) => p.badges.includes("Bestseller")).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow={`Serving ${c.name}`}
        title={
          <>
            Packaging material supplier in <span className="text-gradient">{c.name}</span>
          </>
        }
        text={`${c.note} Courier bags, zipper pouches, BOPP bags, garbage bags and packaging rolls at factory-direct prices.`}
        crumbs={[{ href: "/", label: "Home" }, { label: `Packaging in ${c.name}` }]}
      />
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            [Truck, "Fast local delivery", c.note],
            [MapPin, "Factory in Delhi NCR", site.address],
            [ArrowRight, "Bulk & custom orders", "Custom sizes, printing and repeat supply contracts."],
          ].map(([I, t, d]) => {
            const Icon = I as typeof Truck;
            return (
              <div key={t as string} className="card p-7">
                <Icon className="size-8 text-teal" />
                <h2 className="mt-4 text-lg font-bold text-navy-900">{t as string}</h2>
                <p className="mt-1 text-sm text-slate-500">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x">
          <h2 className="h2">Most ordered in {c.name}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {best.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          <Link href="/products" className="btn btn-outline mt-10">
            View all products <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="container-x max-w-3xl">
          <div className="card p-6 md:p-10">
            <h2 className="text-2xl font-extrabold text-navy-900">Get a quote for delivery in {c.name}</h2>
            <div className="mt-6">
              <EnquiryForm compact defaultMessage={`Delivery location: ${c.name}.`} />
            </div>
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Packaging material supply in ${c.name}`,
          provider: { "@id": `${site.url}/#org` },
          areaServed: { "@type": "City", name: c.name },
        }}
      />
    </>
  );
}
