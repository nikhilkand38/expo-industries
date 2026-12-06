import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Factory, Play } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Counter, Reveal } from "@/components/motion";
import { BagArt } from "@/components/BagArt";
import { machines } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Infrastructure & Manufacturing Capacity",
  description: "Extrusion, printing, conversion and QC facilities at Expo Packaging Industries, Delhi.",
  alternates: { canonical: "/infrastructure" },
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Infrastructure"
        title={
          <>
            Built to deliver <span className="text-gradient">at scale.</span>
          </>
        }
        text="Extrusion, printing, conversion, QC and warehousing under one roof - so we control quality and lead time end to end."
        crumbs={[{ href: "/", label: "Home" }, { href: "/about", label: "About" }, { label: "Infrastructure" }]}
      />

      <section className="relative z-10 -mt-10">
        <div className="container-x grid grid-cols-2 gap-4 md:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.label} className="card p-6 text-center">
              <p className="font-display text-3xl font-extrabold text-navy-900 md:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">
              <Factory className="size-3.5" /> Plant & machinery
            </span>
            <h2 className="h2">What&apos;s on our factory floor</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {machines.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.04}>
                <div className="card h-full p-6">
                  <p className="font-display text-2xl font-extrabold text-teal">{m.count}</p>
                  <h3 className="mt-2 font-bold text-navy-900">{m.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{m.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="text-center">
            <span className="eyebrow">Virtual tour</span>
            <h2 className="h2">Walk through our factory</h2>
          </Reveal>
          <div className="relative mx-auto mt-10 aspect-video max-w-5xl overflow-hidden rounded-[2rem] bg-navy-950 shadow-2xl">
            {site.factoryTourVideo ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(site.factoryTourVideo)}?rel=0`}
                title="Factory tour"
                allow="accelerometer; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center text-center text-white">
                <div className="grid-bg absolute inset-0" />
                <div className="relative flex items-end gap-4">
                  <BagArt shape="roll" color="#94a3b8" className="h-28" />
                  <BagArt shape="pouch" color="#13b38b" printed className="h-40" />
                  <BagArt shape="courier" color="#1f6feb" printed pod className="h-32" />
                </div>
                <p className="relative mt-6 flex items-center gap-2 text-sm text-white/70">
                  <Play className="size-4" /> Factory tour video coming soon
                </p>
              </div>
            )}
          </div>
          <div className="mt-10 text-center">
            <Link href="/contact" className="btn btn-primary">
              Book a factory visit <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
