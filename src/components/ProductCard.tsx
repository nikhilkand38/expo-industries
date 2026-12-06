"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Eye, GitCompareArrows, Plus } from "lucide-react";
import clsx from "clsx";
import type { Product } from "@/lib/products";
import { WhatsAppIcon } from "@/components/Icons";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { useCatalog } from "@/components/catalog/CompareProvider";
import { ProductVisual } from "@/components/catalog/ProductVisual";
import { PriceTag } from "@/components/catalog/PriceTag";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { waLink } from "@/lib/site";

const badgeStyle: Record<string, string> = {
  Bestseller: "bg-amber text-white",
  New: "bg-navy-900 text-white",
  Eco: "bg-green-600 text-white",
};

export function ProductCard({ p, view = "grid" }: { p: Product; view?: "grid" | "list" }) {
  const { add } = useEnquiry();
  const { compare, toggleCompare, quickView } = useCatalog();
  const { t } = useI18n();
  const color = p.colors[0];
  const comparing = compare.includes(p.slug);

  const onAdd = () => add({ slug: p.slug, name: p.name, shape: p.shape, color, qty: 5000, size: p.sizes[0], transparent: p.transparent, printed: p.printed });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className={clsx(
        "card group relative flex overflow-hidden transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(11,61,99,.55)]",
        view === "list" ? "flex-col sm:flex-row" : "flex-col",
      )}
    >
      <div className={clsx("art-bg relative overflow-hidden", view === "list" ? "aspect-[4/3] sm:aspect-auto sm:w-64" : "aspect-[4/3.4]")}>
        <Link href={`/products/${p.slug}`} className="absolute inset-0 grid place-items-center" aria-label={p.name}>
          <span className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100" style={{ background: `radial-gradient(circle at 50% 60%, ${color}33, transparent 70%)` }} />
          <ProductVisual p={p} className="relative h-[78%] w-[78%] drop-shadow-xl transition duration-700 ease-out group-hover:-rotate-[5deg] group-hover:scale-110" />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
          {p.badges.map((b) => (
            <span key={b} className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${badgeStyle[b]}`}>
              {b}
            </span>
          ))}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-100 transition md:translate-x-2 md:opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100">
          <button onClick={() => quickView(p.slug)} className="grid size-9 place-items-center rounded-full bg-white text-navy shadow-lg hover:bg-teal hover:text-white" aria-label={`${t("cta.quickView")}: ${p.name}`}>
            <Eye className="size-4" />
          </button>
          <button
            onClick={() => toggleCompare(p.slug)}
            className={clsx("grid size-9 place-items-center rounded-full shadow-lg", comparing ? "bg-teal text-white" : "bg-white text-navy hover:bg-teal hover:text-white")}
            aria-label={`${t("cta.compare")}: ${p.name}`}
            aria-pressed={comparing}
          >
            <GitCompareArrows className="size-4" />
          </button>
        </div>
        {p.colors.length > 1 && (
          <div className="pointer-events-none absolute bottom-3 right-3 flex -space-x-1.5">
            {p.colors.slice(0, 4).map((c) => (
              <span key={c} className="size-4 rounded-full border-2 border-white shadow" style={{ background: c }} />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/products/${p.slug}`} className="group/title flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-snug text-navy-900 transition group-hover/title:text-teal">{p.name}</h3>
          <ArrowUpRight className="mt-1 size-5 shrink-0 text-slate-300 transition group-hover/title:rotate-45 group-hover/title:text-teal" />
        </Link>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">{p.short}</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          {[
            ["Material", p.materialTag],
            ["Closure", p.closureTag],
            ["Thickness", p.thickness],
            ["MOQ", p.moq],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-slate-400">{k}</dt>
              <dd className="truncate font-semibold text-slate-700">{v}</dd>
            </div>
          ))}
        </dl>
        <PriceTag p={p} className="mt-4" />
        <div className="mt-auto flex gap-2 pt-5">
          <button onClick={onAdd} className="btn btn-dark flex-1 px-4! py-2.5! text-xs">
            <Plus className="size-4" /> {t("cta.addEnquiry")}
          </button>
          <a
            href={waLink(`Hello Expo Packaging, please share the best price for "${p.name}".`)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-10 place-items-center rounded-full bg-[#25D366]/10 text-[#1a9e4b] transition hover:bg-[#25D366] hover:text-white"
            aria-label={`Ask price of ${p.name} on WhatsApp`}
          >
            <WhatsAppIcon className="size-5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
