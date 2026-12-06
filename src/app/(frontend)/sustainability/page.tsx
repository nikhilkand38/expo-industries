import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Leaf, Recycle, Sprout, Zap } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";

export const metadata: Metadata = {
  title: "Sustainability & Eco Packaging",
  description: "Compostable, paper and recyclable packaging, EPR compliance and our sustainability initiatives.",
  alternates: { canonical: "/sustainability" },
};

const pillars = [
  { icon: Sprout, title: "Compostable range", text: "Certified corn-starch bags that break down in industrial composting." },
  { icon: Recycle, title: "Recyclable mono-materials", text: "Mono-PE structures that fit existing recycling streams." },
  { icon: Zap, title: "Lighter by design", text: "Down-gauging without losing strength - less plastic per parcel." },
  { icon: Leaf, title: "EPR support", text: "Documentation to help brand owners meet Extended Producer Responsibility obligations." },
];

export default async function SustainabilityPage() {
  const eco = (await getProducts(await getLocale())).filter((p) => p.badges.includes("Eco") || p.category === "eco-bags");
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title={
          <>
            Packaging with a <span className="text-gradient">lighter footprint.</span>
          </>
        }
        text="We help brands reduce plastic, switch to compostable alternatives and stay compliant with India's plastic waste rules."
        crumbs={[{ href: "/", label: "Home" }, { label: "Sustainability" }]}
      />
      <section className="section">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: I, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="card h-full p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-green-600/10 text-green-600">
                  <I className="size-6" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-navy-900">{title}</h2>
                <p className="mt-2 text-sm text-slate-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x">
          <h2 className="h2">Our eco range</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {eco.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          <Link href="/blog/plastic-ban-micron-rules-explained" className="btn btn-outline mt-10">
            Read: plastic-ban rules explained <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
