"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import clsx from "clsx";

export function FaqExplorer({ faqs }: { faqs: { q: string; a: string; topic?: string }[] }) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...new Set(faqs.map((f) => f.topic ?? "General"))];
  const shown = useMemo(() => {
    const t = q.toLowerCase().trim();
    return faqs.filter((f) => (topic === "All" || (f.topic ?? "General") === topic) && (!t || `${f.q} ${f.a}`.toLowerCase().includes(t)));
  }, [faqs, q, topic]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} className="input pl-11" placeholder="Search questions..." aria-label="Search FAQs" />
      </div>
      {topics.length > 2 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map((t) => (
            <button key={t} onClick={() => setTopic(t)} className={clsx("chip", topic === t ? "border-teal bg-teal text-white" : "border-slate-200 bg-white text-slate-600")}>
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="mt-8 space-y-3">
        {shown.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-lg [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
              {f.q}
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-teal transition group-open:rotate-45 group-open:bg-teal group-open:text-white">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
          </details>
        ))}
        {!shown.length && <p className="py-8 text-center text-slate-500">No matching questions. Ask us on WhatsApp!</p>}
      </div>
    </div>
  );
}
