import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Eye, Gem, Quote, Target } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Counter, Reveal } from "@/components/motion";
import { BagArt } from "@/components/BagArt";
import { founder, machines as machineList, team } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us - Packaging Manufacturer in Delhi",
  description: `Learn about ${site.name}: in-house manufacturing, quality control, capacity and our commitment to reliable packaging since ${site.established}.`,
  alternates: { canonical: "/about" },
};

// TODO(client): replace timeline, machinery and certificates with real details.
const timeline = [
  [String(site.established), "Founded in Delhi with a single extrusion line for LD bags."],
  ["2014", "Added flexographic printing - first custom printed courier bags."],
  ["2018", "New unit for zipper pouches, BOPP bags and garbage bag rolls."],
  ["2022", "Rotogravure press and laminate pouches for food brands."],
  ["2025", "Launched compostable & paper packaging range."],
];

const machines = machineList.slice(0, 6).map((m) => `${m.name} (${m.count})`);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Expo"
        title={
          <>
            Packaging people, <span className="text-gradient">obsessed with quality.</span>
          </>
        }
        text={`Since ${site.established}, ${site.name} has helped thousands of brands, retailers and manufacturers protect and present their products.`}
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
      />

      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 className="h2">Built in Delhi. Trusted across India.</h2>
            <p className="lead">
              What started as a small extrusion unit is today a full-scale packaging manufacturer with extrusion, printing, conversion and quality
              testing under one roof. That control lets us promise what matters most to our customers: consistent quality, honest pricing and
              on-time delivery.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {site.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl font-extrabold text-navy-900">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-sm text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[2.5rem] bg-linear-to-br from-navy-900 to-navy-600">
              <div className="grid-bg absolute inset-0" />
              <div className="relative flex items-end gap-2">
                <BagArt shape="courier" color="#1f6feb" printed pod className="h-40 -rotate-12 md:h-56" />
                <BagArt shape="pouch" color="#13b38b" printed className="h-52 md:h-72" />
                <BagArt shape="garbage" color="#111827" className="h-36 rotate-12 md:h-48" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container-x grid gap-6 md:grid-cols-4">
          {[
            [Eye, "Vision", "To be India's most trusted flexible packaging partner for growing businesses."],
            [Target, "Mission", "Deliver consistent, compliant and beautifully printed packaging at factory-direct prices."],
            [Gem, "Values", "Integrity, precision, responsiveness and responsibility towards the environment."],
            [Award, "Promise", "If a lot fails our quality standards, it never leaves our factory."],
          ].map(([I, t, d], i) => {
            const IconC = I as typeof Eye;
            return (
              <Reveal key={t as string} delay={i * 0.06}>
                <div className="card h-full p-7">
                  <IconC className="size-8 text-teal" />
                  <h3 className="mt-5 text-xl font-bold text-navy-900">{t as string}</h3>
                  <p className="mt-2 text-sm text-slate-500">{d as string}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Milestones</span>
            <h2 className="h2">Our journey</h2>
            <ol className="relative mt-10 space-y-8 border-l-2 border-teal/20 pl-8">
              {timeline.map(([y, t]) => (
                <li key={y} className="relative">
                  <span className="absolute -left-[41px] top-1 grid size-5 place-items-center rounded-full border-4 border-mist bg-teal" />
                  <p className="font-display text-2xl font-extrabold text-teal">{y}</p>
                  <p className="mt-1 text-slate-600">{t}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Infrastructure</span>
            <h2 className="h2">Inside our factory</h2>
            <ul className="mt-10 grid gap-3">
              {machines.map((m) => (
                <li key={m} className="card flex items-center gap-4 p-5">
                  <span className="size-2.5 rounded-full bg-teal shadow-[0_0_0_6px_rgba(19,179,139,.15)]" />
                  <span className="font-semibold text-navy-900">{m}</span>
                </li>
              ))}
            </ul>
            <Link href="/infrastructure" className="btn btn-dark mt-8">
              Explore our infrastructure <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[2rem] bg-linear-to-br from-teal to-navy-900 text-white">
              <div className="grid-bg absolute inset-0" />
              <span className="relative font-display text-8xl font-black">{founder.name.split(" ").map((n) => n[0]).join("")}</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Founder&apos;s message</span>
            <Quote className="mt-6 size-10 text-teal/40" />
            <blockquote className="mt-4 text-xl leading-relaxed text-slate-700 md:text-2xl">&ldquo;{founder.message}&rdquo;</blockquote>
            <p className="mt-6 font-bold text-navy-900">{founder.name}</p>
            <p className="text-sm text-slate-500">{founder.title}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal className="text-center">
            <span className="eyebrow">Our team</span>
            <h2 className="h2">The people behind every bag</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.05}>
                <div className="card p-6 text-center">
                  <span className="mx-auto grid size-20 place-items-center rounded-full bg-linear-to-br from-teal/20 to-navy/20 font-display text-2xl font-extrabold text-navy">
                    {m.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <p className="mt-4 font-bold text-navy-900">{m.name}</p>
                  <p className="text-sm text-slate-500">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
