"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Box, Flame, Package, ShoppingBasket, Trash2, Truck } from "lucide-react";
import clsx from "clsx";
import type { Product } from "@/lib/products";
import { recommend, type Need } from "@/lib/sizing";
import { ProductCard } from "@/components/ProductCard";

const needs: { id: Need; label: string; icon: typeof Truck }[] = [
  { id: "ship", label: "Shipping orders", icon: Truck },
  { id: "food", label: "Packing food", icon: Flame },
  { id: "retail", label: "Retail display", icon: ShoppingBasket },
  { id: "waste", label: "Waste & bins", icon: Trash2 },
  { id: "protect", label: "Protect & wrap", icon: Box },
];

export function SizeWizard({ products }: { products: Product[] }) {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<Need>("ship");
  const [dims, setDims] = useState({ l: 30, w: 20, h: 5 });
  const [weight, setWeight] = useState(0.5);
  const [sharp, setSharp] = useState(false);

  const rec = useMemo(() => recommend(need, dims.l, dims.w, dims.h, weight, sharp), [need, dims, weight, sharp]);
  const matches = products.filter((p) => rec.categories.includes(p.category)).slice(0, 4);

  const num = (v: string, max: number) => Math.min(max, Math.max(0, Number(v) || 0));

  return (
    <div>
      <div className="mx-auto mb-8 flex max-w-md items-center gap-2" aria-label={`Step ${step + 1} of 3`}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
            <motion.div className="h-full bg-teal" animate={{ width: i <= step ? "100%" : "0%" }} />
          </div>
        ))}
      </div>

      <div className="card mx-auto max-w-3xl p-6 md:p-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h2 className="text-2xl font-extrabold text-navy-900">1. What do you need packaging for?</h2>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {needs.map(({ id, label, icon: I }) => (
                  <button key={id} onClick={() => setNeed(id)} className={clsx("rounded-2xl border-2 p-5 text-left transition", need === id ? "border-teal bg-teal/5" : "border-slate-100 hover:border-slate-300")}>
                    <I className="size-7 text-teal" />
                    <span className="mt-3 block font-semibold text-navy-900">{label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h2 className="text-2xl font-extrabold text-navy-900">2. How big is the item (folded / packed)?</h2>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {(["l", "w", "h"] as const).map((k) => (
                  <div key={k}>
                    <label className="label" htmlFor={`dim-${k}`}>
                      {k === "l" ? "Length" : k === "w" ? "Width" : "Height"} (cm)
                    </label>
                    <input id={`dim-${k}`} type="number" min={0} max={200} className="input" value={dims[k]} onChange={(e) => setDims((d) => ({ ...d, [k]: num(e.target.value, 200) }))} />
                  </div>
                ))}
              </div>
              <div className="mt-6 grid place-items-center rounded-2xl bg-mist p-6">
                <Package className="text-teal" style={{ width: `${Math.min(160, 40 + dims.w * 2)}px`, height: `${Math.min(160, 40 + dims.l * 2)}px` }} />
              </div>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h2 className="text-2xl font-extrabold text-navy-900">3. How heavy and how delicate?</h2>
              <label className="label mt-6" htmlFor="weight">
                Weight: {weight} kg
              </label>
              <input id="weight" type="range" min={0.05} max={10} step={0.05} value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full accent-teal" />
              <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-700">
                <input type="checkbox" checked={sharp} onChange={(e) => setSharp(e.target.checked)} className="size-4 accent-teal" /> Fragile, sharp-edged or high-value
              </label>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex justify-between">
          <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="btn btn-outline disabled:invisible">
            <ArrowLeft className="size-4" /> Back
          </button>
          {step < 2 ? (
            <button onClick={() => setStep((s) => s + 1)} className="btn btn-primary">
              Next <ArrowRight className="size-4" />
            </button>
          ) : (
            <a href="#result" className="btn btn-primary">
              See recommendation <ArrowRight className="size-4" />
            </a>
          )}
        </div>
      </div>

      <div id="result" className="mx-auto mt-10 max-w-3xl scroll-mt-28 rounded-[2rem] bg-navy-900 p-8 text-white md:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-300">Our recommendation</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm text-white/60">Size</p>
            <p className="font-display text-3xl font-extrabold">{rec.size}</p>
          </div>
          <div>
            <p className="text-sm text-white/60">Thickness</p>
            <p className="font-display text-3xl font-extrabold">{rec.thickness}</p>
          </div>
        </div>
        <p className="mt-6 text-sm text-white/75">{rec.tip}</p>
      </div>

      {matches.length > 0 && (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {matches.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}
