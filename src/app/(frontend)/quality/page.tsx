import type { Metadata } from "next";
import { Award, FlaskConical, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { certifications, qcTests } from "@/lib/content";

export const metadata: Metadata = {
  title: "Quality & Certifications",
  description: "Our quality control process, in-house lab tests and certifications for consistent, compliant packaging.",
  alternates: { canonical: "/quality" },
};

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality"
        title={
          <>
            If it fails our tests, <span className="text-gradient">it never leaves.</span>
          </>
        }
        text="Six in-house tests on every production lot, traceable batch records and certified processes."
        crumbs={[{ href: "/", label: "Home" }, { label: "Quality & Certifications" }]}
      />

      <section className="section">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">
              <FlaskConical className="size-3.5" /> QC lab
            </span>
            <h2 className="h2">What we test - every lot</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {qcTests.map(([name, desc], i) => (
              <Reveal key={name} delay={i * 0.05}>
                <div className="card h-full p-6">
                  <span className="font-display text-4xl font-black text-teal/25">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-bold text-navy-900">{name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">
              <Award className="size-3.5" /> Certifications
            </span>
            <h2 className="h2">Registered, certified, compliant</h2>
            <p className="lead">Certificate copies are available on request for vendor registration.</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-linear-to-br from-white to-mist p-7">
                  <ShieldCheck className="size-10 text-teal transition duration-500 group-hover:scale-110" />
                  <h3 className="mt-5 text-xl font-extrabold text-navy-900">{c.name}</h3>
                  <p className="text-sm font-semibold text-slate-600">{c.body}</p>
                  <p className="mt-3 text-xs text-slate-500">{c.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
