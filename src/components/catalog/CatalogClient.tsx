"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import clsx from "clsx";
import { facetsOf, productColours, thicknessBand, type Category, type Product } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { useI18n } from "@/components/i18n/LocaleProvider";

type Sort = "popular" | "az" | "new";
const PAGE = 9;
const swatch: Record<string, string> = {
  White: "#f8fafc",
  Black: "#111827",
  Grey: "#94a3b8",
  Red: "#e11d48",
  Brown: "#92400e",
  Orange: "#f97316",
  Yellow: "#eab308",
  Green: "#16a34a",
  Blue: "#2563eb",
  Purple: "#7c3aed",
  Pink: "#ec4899",
  Transparent: "linear-gradient(135deg,#fff 0 45%,#cbd5e1 45% 55%,#fff 55%)",
};

export function CatalogClient({
  initialCat,
  initialQ,
  products,
  categories,
}: {
  initialCat: string;
  initialQ: string;
  products: Product[];
  categories: Category[];
}) {
  const { t } = useI18n();
  const facets = useMemo(() => facetsOf(products), [products]);
  const [cat, setCat] = useState(initialCat);
  const [q, setQ] = useState(initialQ);
  const [materials, setMaterials] = useState<string[]>([]);
  const [closures, setClosures] = useState<string[]>([]);
  const [apps, setApps] = useState<string[]>([]);
  const [colours, setColours] = useState<string[]>([]);
  const [bands, setBands] = useState<string[]>([]);
  const [shown, setShown] = useState(PAGE);
  const sentinel = useRef<HTMLDivElement>(null);
  const [printedOnly, setPrintedOnly] = useState(false);
  const [ecoOnly, setEcoOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("popular");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [panel, setPanel] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    cat ? url.searchParams.set("cat", cat) : url.searchParams.delete("cat");
    q ? url.searchParams.set("q", q) : url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [cat, q]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const results = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = products.filter((p) => {
      if (cat && p.category !== cat) return false;
      if (materials.length && !materials.includes(p.materialTag)) return false;
      if (closures.length && !closures.includes(p.closureTag)) return false;
      if (apps.length && !apps.some((a) => p.applications.includes(a))) return false;
      if (colours.length && !productColours(p).some((c) => colours.includes(c))) return false;
      if (bands.length && !bands.includes(thicknessBand(p.thickness))) return false;
      if (printedOnly && !p.printed) return false;
      if (ecoOnly && !p.badges.includes("Eco")) return false;
      const hay = `${p.name} ${p.material} ${p.short} ${p.applications.join(" ")}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
    if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "new") return [...list].sort((a, b) => Number(b.badges.includes("New")) - Number(a.badges.includes("New")));
    return [...list].sort((a, b) => Number(b.badges.includes("Bestseller")) - Number(a.badges.includes("Bestseller")));
  }, [products, cat, q, materials, closures, apps, colours, bands, printedOnly, ecoOnly, sort]);

  useEffect(() => setShown(PAGE), [results]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => entries[0]?.isIntersecting && setShown((s) => s + PAGE), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, [results, shown]);

  const activeCount = materials.length + closures.length + apps.length + colours.length + bands.length + Number(printedOnly) + Number(ecoOnly);
  const reset = () => {
    setMaterials([]);
    setClosures([]);
    setApps([]);
    setColours([]);
    setBands([]);
    setPrintedOnly(false);
    setEcoOnly(false);
    setQ("");
    setCat("");
  };

  const Filters = (
    <div className="space-y-7">
      <div>
        <p className="label">Colour</p>
        <div className="flex flex-wrap gap-2">
          {facets.colour.map((c) => (
            <button
              key={c}
              onClick={() => toggle(colours, setColours, c)}
              className={clsx("grid size-8 place-items-center rounded-full border-2 transition", colours.includes(c) ? "scale-110 border-teal" : "border-slate-200")}
              style={{ background: swatch[c] ?? "#cbd5e1" }}
              aria-label={`Colour: ${c}`}
              aria-pressed={colours.includes(c)}
              title={c}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="label">Thickness</p>
        <div className="flex flex-wrap gap-2">
          {facets.thickness.map((b) => (
            <button
              key={b}
              onClick={() => toggle(bands, setBands, b)}
              className={clsx("chip", bands.includes(b) ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-slate-600 hover:border-navy")}
              aria-pressed={bands.includes(b)}
            >
              {b}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="label">{t("catalog.material")}</p>
        <div className="flex flex-wrap gap-2">
          {facets.material.map((m) => (
            <button
              key={m}
              onClick={() => toggle(materials, setMaterials, m)}
              className={clsx("chip", materials.includes(m) ? "border-teal bg-teal text-white" : "border-slate-200 bg-white text-slate-600 hover:border-teal")}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="label">{t("catalog.closure")}</p>
        <div className="flex flex-wrap gap-2">
          {facets.closure.map((m) => (
            <button
              key={m}
              onClick={() => toggle(closures, setClosures, m)}
              className={clsx("chip", closures.includes(m) ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-slate-600 hover:border-navy")}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="label">{t("catalog.application")}</p>
        <div className="flex flex-wrap gap-2">
          {facets.application.map((m) => (
            <button
              key={m}
              onClick={() => toggle(apps, setApps, m)}
              className={clsx("chip", apps.includes(m) ? "border-amber bg-amber text-white" : "border-slate-200 bg-white text-slate-600 hover:border-amber")}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <p className="label">{t("catalog.options")}</p>
        {[
          ["Printable / printed", printedOnly, setPrintedOnly],
          ["Eco-friendly only", ecoOnly, setEcoOnly],
        ].map(([label, val, setter]) => (
          <label key={label as string} className="flex cursor-pointer items-center justify-between gap-3 text-sm text-slate-600">
            {label as string}
            <button
              type="button"
              role="switch"
              aria-checked={val as boolean}
              onClick={() => (setter as (v: boolean) => void)(!(val as boolean))}
              className={clsx("relative h-6 w-11 rounded-full transition", val ? "bg-teal" : "bg-slate-200")}
            >
              <span className={clsx("absolute top-0.5 size-5 rounded-full bg-white shadow transition-all", val ? "left-[22px]" : "left-0.5")} />
            </button>
          </label>
        ))}
      </div>
      {activeCount > 0 && (
        <button onClick={reset} className="text-sm font-semibold text-teal hover:underline">
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-x py-12">
      {/* Category pills */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
        {[{ slug: "", name: "All products" }, ...categories].map((c) => (
          <button
            key={c.slug || "all"}
            onClick={() => setCat(c.slug)}
            className={clsx(
              "relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition",
              cat === c.slug ? "text-white" : "bg-white text-slate-600 hover:text-navy-900",
            )}
          >
            {cat === c.slug && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-navy-900" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className="relative">{c.name}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-28 p-6">
            <h2 className="mb-6 flex items-center gap-2 font-bold text-navy-900">
              <SlidersHorizontal className="size-4" /> {t("catalog.filters")}
            </h2>
            {Filters}
          </div>
        </aside>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products, materials, uses..." className="input pl-11" aria-label="Search products" />
            </div>
            <button onClick={() => setPanel(true)} className="btn btn-outline px-4! lg:hidden">
              <SlidersHorizontal className="size-4" /> Filters {activeCount > 0 && <span className="rounded-full bg-teal px-1.5 text-[10px] text-white">{activeCount}</span>}
            </button>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input w-auto" aria-label="Sort">
              <option value="popular">Most popular</option>
              <option value="new">Newest</option>
              <option value="az">A - Z</option>
            </select>
            <div className="hidden rounded-xl border border-slate-200 bg-white p-1 sm:flex">
              {(["grid", "list"] as const).map((v) => (
                <button key={v} onClick={() => setView(v)} className={clsx("rounded-lg p-2", view === v ? "bg-navy-900 text-white" : "text-slate-400")} aria-label={`${v} view`}>
                  {v === "grid" ? <LayoutGrid className="size-4" /> : <List className="size-4" />}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-sm text-slate-500">
            {t("catalog.showing")} <b className="text-navy-900">{results.length}</b> {t("catalog.of")} {products.length} {t("catalog.products")}
          </p>

          <motion.div layout className={clsx("mt-6 grid gap-6", view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
            <AnimatePresence mode="popLayout">
              {results.slice(0, shown).map((p) => (
                <ProductCard key={p.slug} p={p} view={view} />
              ))}
            </AnimatePresence>
          </motion.div>

          {shown < results.length && (
            <div ref={sentinel} className="mt-8 flex justify-center">
              <button onClick={() => setShown((s) => s + PAGE)} className="btn btn-outline">
                Load more ({results.length - shown} remaining)
              </button>
            </div>
          )}

          {results.length === 0 && (
            <div className="card mt-6 p-12 text-center">
              <p className="text-lg font-bold text-navy-900">No products match these filters.</p>
              <p className="mt-1 text-sm text-slate-500">We manufacture custom sizes too - tell us what you need.</p>
              <button onClick={reset} className="btn btn-primary mt-6">
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {panel && (
          <>
            <motion.div className="fixed inset-0 z-[80] bg-navy-950/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanel(false)} />
            <motion.div
              className="fixed inset-x-0 bottom-0 z-[90] max-h-[80vh] overflow-y-auto rounded-t-[2rem] bg-white p-6 lg:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => info.offset.y > 120 && setPanel(false)}
            >
              <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-slate-200" />
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-bold text-navy-900">Filters</h2>
                <button onClick={() => setPanel(false)} aria-label="Close filters">
                  <X className="size-5" />
                </button>
              </div>
              {Filters}
              <button onClick={() => setPanel(false)} className="btn btn-primary mt-8 w-full">
                Show {results.length} products
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
