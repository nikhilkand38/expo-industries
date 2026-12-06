"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import clsx from "clsx";
import { BagArt } from "@/components/BagArt";
import type { Product } from "@/lib/products";

type Item = { id: string; group: "Products" | "Factory & events"; label: string; photo?: string; product?: Product; color?: string };

export function GalleryGrid({ products, photos }: { products: Product[]; photos: { url: string; alt: string }[] }) {
  const items: Item[] = [
    ...photos.map((ph, i) => ({ id: `ph-${i}`, group: "Factory & events" as const, label: ph.alt, photo: ph.url })),
    ...products.flatMap((p) => p.colors.slice(0, 2).map((c) => ({ id: `${p.slug}-${c}`, group: "Products" as const, label: p.name, product: p, color: c }))),
  ];
  const groups = ["All", ...new Set(items.map((i) => i.group))];
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Item | null>(null);
  const shown = items.filter((i) => filter === "All" || i.group === filter);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {groups.map((g) => (
          <button key={g} onClick={() => setFilter(g)} className={clsx("chip px-5! py-2! text-sm", filter === g ? "border-navy-900 bg-navy-900 text-white" : "border-slate-200 bg-white text-slate-600")}>
            {g}
          </button>
        ))}
      </div>
      {!photos.length && <p className="mt-4 text-sm text-slate-500">Factory and event photos can be uploaded from the admin panel (Media).</p>}
      <motion.div layout className="mt-8 columns-2 gap-4 md:columns-3 lg:columns-4">
        <AnimatePresence>
          {shown.map((item, i) => (
            <motion.button
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={() => setOpen(item)}
              className={clsx("art-bg group relative mb-4 block w-full overflow-hidden rounded-3xl break-inside-avoid", i % 3 === 0 ? "aspect-[3/4]" : "aspect-square")}
              aria-label={`Open ${item.label}`}
            >
              {item.photo ? (
                <Image src={item.photo} alt={item.label} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              ) : (
                item.product && (
                  <span className="absolute inset-0 grid place-items-center">
                    <BagArt shape={item.product.shape} color={item.color!} transparent={item.product.transparent} printed={item.product.printed} pod={item.product.pod} className="h-3/4 transition duration-700 group-hover:-rotate-6 group-hover:scale-110" />
                  </span>
                )
              )}
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/80 to-transparent p-4 text-left text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">{item.label}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[97] grid place-items-center bg-navy-950/95 p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.label}>
            <button className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white" aria-label="Close">
              <X className="size-6" />
            </button>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="relative h-[80vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              {open.photo ? (
                <Image src={open.photo} alt={open.label} fill sizes="100vw" className="object-contain" />
              ) : (
                open.product && <BagArt shape={open.product.shape} color={open.color!} transparent={open.product.transparent} printed={open.product.printed} pod={open.product.pod} className="h-full w-full" />
              )}
            </motion.div>
            <p className="absolute bottom-6 text-sm text-white/70">{open.label}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
