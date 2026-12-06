"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, Trash2, X, ClipboardList } from "lucide-react";
import { BagArt } from "@/components/BagArt";
import { WhatsAppIcon } from "@/components/Icons";
import type { Shape } from "@/lib/products";
import { waLink } from "@/lib/site";

export type EnquiryItem = {
  slug: string;
  name: string;
  shape: Shape;
  color: string;
  qty: number;
  size?: string;
  note?: string;
  transparent?: boolean;
  printed?: boolean;
};

type Ctx = {
  items: EnquiryItem[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: EnquiryItem) => void;
  updateQty: (index: number, qty: number) => void;
  remove: (index: number) => void;
  clear: () => void;
};

const EnquiryContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "expo-enquiry-v1";

export function buildEnquiryText(items: EnquiryItem[], extra?: string) {
  const lines = items.map(
    (i, n) => `${n + 1}. ${i.name}${i.size ? ` | Size: ${i.size}` : ""} | Qty: ${i.qty.toLocaleString("en-IN")}${i.note ? ` | ${i.note}` : ""}`,
  );
  return ["Hello Expo Packaging, I would like a quote for:", ...lines, extra ?? ""].filter(Boolean).join("\n");
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<EnquiryItem[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) setItems(parsed.filter((i) => i && typeof i.slug === "string" && typeof i.qty === "number"));
      // Remember campaign parameters from the landing URL for lead attribution.
      const qs = new URLSearchParams(window.location.search);
      const utm = Object.fromEntries([...qs].filter(([k]) => k.startsWith("utm_")).map(([k, v]) => [k, v.slice(0, 200)]));
      if (Object.keys(utm).length) sessionStorage.setItem("expo-utm", JSON.stringify(utm));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const add = useCallback((item: EnquiryItem) => {
    setItems((prev) => {
      const i = prev.findIndex((p) => p.slug === item.slug && p.size === item.size && p.color === item.color && p.note === item.note);
      if (i === -1) return [...prev, item];
      const next = [...prev];
      next[i] = { ...next[i], qty: next[i].qty + item.qty };
      return next;
    });
    setOpen(true);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      items,
      count: items.length,
      open,
      setOpen,
      add,
      updateQty: (index, qty) => setItems((prev) => prev.map((p, i) => (i === index ? { ...p, qty: Math.max(1, qty) } : p))),
      remove: (index) => setItems((prev) => prev.filter((_, i) => i !== index)),
      clear: () => setItems([]),
    }),
    [items, open, add],
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryDrawer />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}

function EnquiryDrawer() {
  const { items, open, setOpen, updateQty, remove } = useEnquiry();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-navy-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Enquiry basket"
            className="fixed right-0 top-0 z-[90] flex h-dvh w-full max-w-md flex-col bg-white shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-xl font-extrabold text-navy-900">Enquiry Basket</h2>
                <p className="text-sm text-slate-500">{items.length} product{items.length === 1 ? "" : "s"} - one quote for all</p>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-slate-100" aria-label="Close">
                <X className="size-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid size-20 place-items-center rounded-full bg-teal/10 text-teal">
                    <ClipboardList className="size-9" />
                  </div>
                  <p className="mt-4 font-semibold text-navy-900">Your basket is empty</p>
                  <p className="mt-1 text-sm text-slate-500">Add products to request a single consolidated quote.</p>
                  <Link href="/products" onClick={() => setOpen(false)} className="btn btn-primary mt-6">
                    Browse products
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {items.map((item, i) => (
                      <motion.li
                        key={`${item.slug}-${item.size}-${item.color}-${item.note}`}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-3 rounded-2xl border border-slate-100 p-3"
                      >
                        <div className="art-bg grid size-20 shrink-0 place-items-center rounded-xl">
                          <BagArt shape={item.shape} color={item.color} transparent={item.transparent} printed={item.printed} className="h-16" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-navy-900">{item.name}</p>
                          <p className="truncate text-xs text-slate-500">{[item.size, item.note].filter(Boolean).join(" | ") || "Standard"}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-slate-200">
                              <button className="p-1.5" aria-label="Decrease" onClick={() => updateQty(i, item.qty - 500)}>
                                <Minus className="size-3.5" />
                              </button>
                              <input
                                className="w-16 bg-transparent text-center text-sm font-semibold outline-none"
                                value={item.qty}
                                inputMode="numeric"
                                aria-label="Quantity"
                                onChange={(e) => updateQty(i, Number(e.target.value.replace(/\D/g, "")) || 1)}
                              />
                              <button className="p-1.5" aria-label="Increase" onClick={() => updateQty(i, item.qty + 500)}>
                                <Plus className="size-3.5" />
                              </button>
                            </div>
                            <button onClick={() => remove(i)} className="rounded-full p-2 text-slate-400 hover:bg-red-50 hover:text-red-500" aria-label="Remove">
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-3 border-t border-slate-100 p-6">
                <Link href="/contact#quote" onClick={() => setOpen(false)} className="btn btn-primary btn-shine w-full">
                  Request formal quote
                </Link>
                <a href={waLink(buildEnquiryText(items))} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#25D366] text-white hover:bg-[#1ebe5a]">
                  <WhatsAppIcon className="size-5" /> Send on WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
