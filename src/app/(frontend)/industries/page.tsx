import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { Icon } from "@/components/Icons";
import { getIndustries } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Packaging solutions for e-commerce, food, pharma, garments, electronics, agriculture, hospitality and industrial businesses.",
  alternates: { canonical: "/industries" },
};

export default async function IndustriesPage() {
  const industries = await getIndustries(await getLocale());
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Packaging engineered for <span className="text-gradient">your industry.</span>
          </>
        }
        text="Every sector has different risks - pilferage, moisture, compliance, shelf appeal. We design the right film, closure and print for yours."
        crumbs={[{ href: "/", label: "Home" }, { label: "Industries" }]}
      />
      <section className="container-x grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-4 md:py-24">
        {industries.map((ind, i) => (
          <Reveal key={ind.slug} delay={i * 0.04}>
            <Link href={`/industries/${ind.slug}`} className="card group flex h-full flex-col p-7 transition duration-500 hover:-translate-y-1 hover:bg-navy-900">
              <span className="grid size-14 place-items-center rounded-2xl bg-teal/10 text-teal transition group-hover:bg-teal group-hover:text-white">
                <Icon name={ind.icon} className="size-7" />
              </span>
              <h2 className="mt-6 text-xl font-bold text-navy-900 transition group-hover:text-white">{ind.name}</h2>
              <p className="mt-2 flex-1 text-sm text-slate-500 transition group-hover:text-white/70">{ind.intro}</p>
              <span className="mt-6 flex items-center gap-1 text-sm font-semibold text-teal group-hover:text-teal-300">
                Explore solutions <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
              </span>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}
