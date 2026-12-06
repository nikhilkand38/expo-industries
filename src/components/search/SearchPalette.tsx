"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CornerDownLeft, Search } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/i18n/LocaleProvider";
import type { Category, Product } from "@/lib/products";
import { BagArt } from "@/components/BagArt";

export function SearchPalette({ products, categories }: { products: Product[]; categories: Category[] }) {
  const router = useRouter();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("expo:search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("expo:search", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const [remote, setRemote] = useState<string[] | null>(null);

  // Optional typo-tolerant server search (Meilisearch) - enabled with NEXT_PUBLIC_SEARCH_PROVIDER=meili.
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SEARCH_PROVIDER !== "meili" || !q.trim()) return setRemote(null);
    const ctrl = new AbortController();
    const id = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal })
        .then((r) => r.json() as Promise<{ slugs: string[] }>)
        .then((d) => setRemote(d.slugs))
        .catch(() => undefined);
    }, 150);
    return () => {
      clearTimeout(id);
      ctrl.abort();
    };
  }, [q]);

  const results = useMemo(() => {
    if (remote) return remote.map((s) => products.find((p) => p.slug === s)).filter((p): p is (typeof products)[number] => !!p);
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return products.filter((p) => p.badges.includes("Bestseller"));
    return products
      .filter((p) => {
        const cat = categories.find((c) => c.slug === p.category)?.name ?? "";
        const hay = `${p.name} ${cat} ${p.material} ${p.closure} ${p.applications.join(" ")} ${p.short}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 8);
  }, [q, remote, products, categories]);

  const go = (slug: string) => {
    setOpen(false);
    router.push(`/products/${slug}`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) go(results[active].slug);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-navy-950/60 p-4 pt-[12vh] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-5">
              <Search className="size-5 text-slate-400" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder={t("search.placeholder")}
                className="h-16 flex-1 bg-transparent text-base outline-none placeholder:text-slate-400"
                aria-label="Search"
              />
              <kbd className="rounded-md border border-slate-200 px-2 py-1 text-[10px] font-semibold text-slate-400">ESC</kbd>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-2">
              <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                {q ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular products"}
              </p>
              {results.length === 0 && <p className="px-3 py-8 text-center text-sm text-slate-500">No products match &ldquo;{q}&rdquo;. Try another keyword.</p>}
              {results.map((p, i) => (
                <button
                  key={p.slug}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(p.slug)}
                  className={clsx("flex w-full items-center gap-4 rounded-2xl p-2.5 text-left transition", i === active && "bg-mist")}
                >
                  <span className="art-bg grid size-14 shrink-0 place-items-center rounded-xl">
                    <BagArt shape={p.shape} color={p.colors[0]} transparent={p.transparent} printed={p.printed} pod={p.pod} className="h-12" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-navy-900">{p.name}</span>
                    <span className="block truncate text-xs text-slate-500">{p.short}</span>
                  </span>
                  {i === active ? <CornerDownLeft className="size-4 text-teal" /> : <ArrowRight className="size-4 text-slate-300" />}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
