"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, GitCompareArrows, Plus, X } from "lucide-react";
import type { Product } from "@/lib/products";
import { BagArt } from "@/components/BagArt";
import { ProductVisual } from "@/components/catalog/ProductVisual";
import { PriceTag } from "@/components/catalog/PriceTag";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

type Ctx = {
  products: Product[];
  compare: string[];
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  quickView: (slug: string) => void;
  recent: string[];
  recordView: (slug: string) => void;
};

const CatalogCtx = createContext<Ctx | null>(null);
const MAX_COMPARE = 3;

function load(key: string): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, 12) : [];
  } catch {
    return [];
  }
}

export function CompareProvider({ products, children }: { products: Product[]; children: React.ReactNode }) {
  const [compare, setCompare] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [quick, setQuick] = useState<string | null>(null);

  useEffect(() => {
    setCompare(load("expo-compare").slice(0, MAX_COMPARE));
    setRecent(load("expo-recent"));
  }, []);

  const toggleCompare = useCallback((slug: string) => {
    setCompare((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug].slice(-MAX_COMPARE);
      localStorage.setItem("expo-compare", JSON.stringify(next));
      return next;
    });
  }, []);

  const recordView = useCallback((slug: string) => {
    setRecent((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 8);
      localStorage.setItem("expo-recent", JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      products,
      compare,
      toggleCompare,
      clearCompare: () => {
        localStorage.setItem("expo-compare", "[]");
        setCompare([]);
      },
      quickView: setQuick,
      recent,
      recordView,
    }),
    [products, compare, toggleCompare, recent, recordView],
  );

  const quickProduct = products.find((p) => p.slug === quick);

  return (
    <CatalogCtx.Provider value={value}>
      {children}
      <CompareBar />
      <AnimatePresence>{quickProduct && <QuickView p={quickProduct} onClose={() => setQuick(null)} />}</AnimatePresence>
    </CatalogCtx.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogCtx);
  if (!ctx) throw new Error("useCatalog must be used inside CompareProvider");
  return ctx;
}

function CompareBar() {
  const { compare, products, toggleCompare, clearCompare } = useCatalog();
  const items = compare.map((s) => products.find((p) => p.slug === s)).filter((p): p is Product => !!p);

  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          className="fixed inset-x-3 bottom-24 z-[60] mx-auto flex max-w-3xl items-center gap-3 rounded-3xl border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur md:bottom-6"
          role="region"
          aria-label="Product comparison"
        >
          <GitCompareArrows className="ml-2 hidden size-5 shrink-0 text-teal sm:block" />
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto">
            {items.map((p) => (
              <span key={p.slug} className="flex shrink-0 items-center gap-2 rounded-2xl bg-mist py-1 pl-1 pr-2 text-xs font-semibold text-navy-900">
                <span className="art-bg grid size-9 place-items-center rounded-xl">
                  <BagArt shape={p.shape} color={p.colors[0]} transparent={p.transparent} printed={p.printed} className="h-8" />
                </span>
                <span className="max-w-28 truncate">{p.name}</span>
                <button onClick={() => toggleCompare(p.slug)} aria-label={`Remove ${p.name} from comparison`}>
                  <X className="size-3.5 text-slate-400 hover:text-red-500" />
                </button>
              </span>
            ))}
            {items.length < MAX_COMPARE && <span className="hidden shrink-0 items-center rounded-2xl border border-dashed border-slate-300 px-3 text-xs text-slate-400 sm:flex">Add {MAX_COMPARE - items.length} more</span>}
          </div>
          <button onClick={clearCompare} className="hidden text-xs text-slate-400 hover:text-slate-600 sm:block">
            Clear
          </button>
          <Link href={`/compare?items=${compare.join(",")}`} className="btn btn-primary shrink-0 px-4! py-2.5!">
            Compare <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function QuickView({ p, onClose }: { p: Product; onClose: () => void }) {
  const { add } = useEnquiry();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[96] grid place-items-center bg-navy-950/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-2" aria-label="Close">
          <X className="size-5" />
        </button>
        <div className="art-bg grid aspect-square place-items-center p-8">
          <ProductVisual p={p} className="h-full w-full" />
        </div>
        <div className="flex flex-col p-7 md:p-9">
          <h2 className="text-2xl font-extrabold text-navy-900">{p.name}</h2>
          <p className="mt-2 text-slate-600">{p.short}</p>
          <PriceTag p={p} className="mt-4" />
          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {[
              ["Material", p.material],
              ["Closure", p.closure],
              ["Thickness", p.thickness],
              ["MOQ", p.moq],
              ["Sizes", p.sizes.slice(0, 3).join(", ")],
              ["Lead time", p.leadTime],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-slate-400">{k}</dt>
                <dd className="font-semibold text-navy-900">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-col gap-2 pt-6 sm:flex-row">
            <button
              onClick={() => {
                add({ slug: p.slug, name: p.name, shape: p.shape, color: p.colors[0], qty: 5000, size: p.sizes[0], transparent: p.transparent, printed: p.printed });
                onClose();
              }}
              className="btn btn-dark flex-1"
            >
              <Plus className="size-4" /> Add to enquiry
            </button>
            <a href={waLink(`Hello Expo Packaging, please share the best price for "${p.name}".`)} target="_blank" rel="noopener noreferrer" className="btn flex-1 bg-[#25D366] text-white">
              <WhatsAppIcon className="size-5" /> Best price
            </a>
          </div>
          <Link href={`/products/${p.slug}`} onClick={onClose} className="mt-3 text-center text-sm font-semibold text-teal hover:underline">
            View full details &rarr;
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
