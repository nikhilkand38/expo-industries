"use client";

import { useState } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { Star } from "lucide-react";
import type { Product } from "@/lib/products";

type Tab = "description" | "specs" | "applications" | "custom" | "faqs" | "reviews";

export function ProductTabs({ p, specs, reviews }: { p: Product; specs: [string, string][]; reviews: { name: string; role: string; text: string; rating: number }[] }) {
  const faqs = p.faqs?.length
    ? p.faqs
    : [
        { q: `What is the MOQ for ${p.name}?`, a: `The minimum order is ${p.moq}. Stock sizes may be available in smaller quantities - ask us on WhatsApp.` },
        { q: "Can I get my logo printed?", a: `Yes. ${p.printing || "Custom printing"} is available. Share your artwork and we'll send a digital proof within 24 hours.` },
        { q: "How fast can you deliver?", a: `Typical lead time is ${p.leadTime}. Stock items usually dispatch in 24-48 hours across India.` },
      ];

  const tabs: { id: Tab; label: string }[] = [
    { id: "description", label: "Description" },
    { id: "specs", label: "Specifications" },
    { id: "applications", label: "Applications" },
    { id: "custom", label: "Customisation" },
    { id: "faqs", label: `FAQs (${faqs.length})` },
    { id: "reviews", label: `Reviews (${reviews.length})` },
  ];
  const [tab, setTab] = useState<Tab>("description");

  return (
    <div>
      <div role="tablist" aria-label="Product information" className="-mx-4 flex gap-1 overflow-x-auto border-b border-slate-200 px-4 [scrollbar-width:none]">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            id={`tab-${t.id}`}
            onClick={() => setTab(t.id)}
            className={clsx("relative shrink-0 px-4 py-3 text-sm font-semibold transition", tab === t.id ? "text-navy-900" : "text-slate-400 hover:text-slate-600")}
          >
            {t.label}
            {tab === t.id && <motion.span layoutId="pdp-tab" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-teal" />}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="py-8">
        {tab === "description" && <p className="max-w-3xl leading-relaxed text-slate-600">{p.description}</p>}

        {tab === "specs" && (
          <dl className="card max-w-3xl overflow-hidden">
            {specs.map(([k, v], i) => (
              <div key={k} className={clsx("grid grid-cols-[140px_1fr] gap-4 px-6 py-3.5 text-sm sm:grid-cols-[200px_1fr]", i % 2 && "bg-mist/60")}>
                <dt className="font-medium text-slate-500">{k}</dt>
                <dd className="font-semibold text-navy-900">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === "applications" && (
          <div className="flex flex-wrap gap-2">
            {p.applications.map((a) => (
              <span key={a} className="rounded-full bg-mist px-4 py-2 text-sm font-medium text-navy">
                {a}
              </span>
            ))}
          </div>
        )}

        {tab === "custom" && (
          <ul className="grid max-w-3xl gap-3 sm:grid-cols-2">
            {[
              ["Size", "Any width and length within machine limits"],
              ["Thickness", `Typical ${p.thickness}; custom gauges on request`],
              ["Colour", "Any colour masterbatch, opaque or transparent"],
              ["Printing", p.printing || "Up to 9-colour rotogravure or 6-colour flexo"],
              ["Closure", p.closure],
              ["Extras", "Tear notch, hang hole, window, POD jacket, perforation"],
            ].map(([k, v]) => (
              <li key={k} className="card p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-teal">{k}</p>
                <p className="mt-1 text-sm text-slate-600">{v}</p>
              </li>
            ))}
          </ul>
        )}

        {tab === "faqs" && (
          <div className="max-w-3xl space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
                  {f.q}
                  <span className="text-teal transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        )}

        {tab === "reviews" && (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((r) => (
              <figure key={r.name} className="card p-6">
                <div className="flex gap-0.5 text-amber">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-3 text-sm text-slate-600">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm font-bold text-navy-900">
                  {r.name} <span className="font-normal text-slate-500">- {r.role}</span>
                </figcaption>
              </figure>
            ))}
            <a href="/clients#review" className="card grid place-items-center p-6 text-sm font-semibold text-teal hover:underline">
              Write a review &rarr;
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
