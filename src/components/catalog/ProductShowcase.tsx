"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Box, Check, FileDown, GitCompareArrows, Maximize2, Minus, Phone, PlayCircle, Plus, Sparkles, TestTube2, X } from "lucide-react";
import clsx from "clsx";
import type { Product } from "@/lib/products";
import { BagArt } from "@/components/BagArt";
import { WhatsAppIcon } from "@/components/Icons";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { useCatalog } from "@/components/catalog/CompareProvider";
import { PriceTag } from "@/components/catalog/PriceTag";
import { site, waLink } from "@/lib/site";

const Bag3D = dynamic(() => import("@/components/three/Bag3D").then((m) => m.Bag3D), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm text-slate-400">Loading 3D view...</div>,
});

type View = { kind: "art"; color: string } | { kind: "photo"; url: string; alt: string } | { kind: "video"; id: string } | { kind: "3d" };

export function ProductShowcase({ p }: { p: Product }) {
  const { add } = useEnquiry();
  const { compare, toggleCompare, recordView } = useCatalog();
  const [color, setColor] = useState(p.colors[0]);
  const [size, setSize] = useState(p.sizes[0]);
  const [qty, setQty] = useState(5000);
  const [custom, setCustom] = useState(false);
  const [added, setAdded] = useState(false);
  const [sample, setSample] = useState(false);
  const [zoom, setZoom] = useState(false);

  const views: View[] = [
    ...(p.images ?? []).map((m) => ({ kind: "photo" as const, url: m.url, alt: m.alt })),
    ...p.colors.map((c) => ({ kind: "art" as const, color: c })),
    { kind: "3d" as const },
    ...(p.video ? [{ kind: "video" as const, id: p.video }] : []),
  ];
  const [view, setView] = useState<View>(views[0]);

  useEffect(() => recordView(p.slug), [p.slug, recordView]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 140, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 140, damping: 16 });

  const note = custom ? "Custom printed" : undefined;
  const onAdd = () => {
    add({ slug: p.slug, name: p.name, shape: p.shape, color, qty, size, note, transparent: p.transparent, printed: p.printed || custom });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };
  const pickColor = (c: string) => {
    setColor(c);
    setView({ kind: "art", color: c });
  };

  const wa = waLink(`Hello Expo Packaging, please share the best price for:\n${p.name}\nSize: ${size}\nQty: ${qty.toLocaleString("en-IN")}${custom ? "\nWith custom printing" : ""}`);
  const artColor = view.kind === "art" ? view.color : color;

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Gallery */}
      <div className="lg:sticky lg:top-32 lg:self-start">
        <div
          className="art-bg relative grid aspect-square place-items-center overflow-hidden rounded-[2.5rem] border border-slate-200/70 [perspective:1000px]"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          {view.kind === "3d" ? (
            <div className="absolute inset-0">
              <Bag3D color={color} printed={p.printed || custom} />
            </div>
          ) : view.kind === "video" ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(view.id)}`}
              title={`${p.name} video`}
              allow="accelerometer; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <div className="absolute inset-0 transition-colors duration-700" style={{ background: `radial-gradient(circle at 50% 55%, ${artColor}40, transparent 65%)` }} />
              <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative h-[78%] w-[78%]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={view.kind === "photo" ? view.url : `${artColor}-${custom}`}
                    initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.9, rotate: 4 }}
                    transition={{ duration: 0.35 }}
                    className="relative h-full w-full"
                  >
                    {view.kind === "photo" ? (
                      <Image src={view.url} alt={view.alt} fill sizes="(min-width:1024px) 45vw, 90vw" className="object-contain" priority />
                    ) : (
                      <BagArt
                        shape={p.shape}
                        color={artColor}
                        transparent={p.transparent}
                        printed={p.printed || custom}
                        pod={p.pod}
                        window={p.window}
                        title={p.name}
                        className="h-full w-full drop-shadow-[0_30px_30px_rgba(11,61,99,.35)]"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
              <button onClick={() => setZoom(true)} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/90 text-navy shadow-lg hover:bg-teal hover:text-white" aria-label="Zoom image">
                <Maximize2 className="size-4" />
              </button>
            </>
          )}
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {views.map((v, i) => {
            const selected = JSON.stringify(v) === JSON.stringify(view);
            return (
              <button
                key={i}
                onClick={() => {
                  setView(v);
                  if (v.kind === "art") setColor(v.color);
                }}
                className={clsx("art-bg relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 transition", selected ? "border-teal shadow-lg" : "border-transparent")}
                aria-label={v.kind === "3d" ? "3D view" : v.kind === "video" ? "Video" : v.kind === "photo" ? v.alt : `Colour ${v.color}`}
              >
                {v.kind === "photo" && <Image src={v.url} alt="" fill sizes="80px" className="object-contain p-1" />}
                {v.kind === "art" && <BagArt shape={p.shape} color={v.color} transparent={p.transparent} printed={p.printed} className="h-16" />}
                {v.kind === "3d" && (
                  <span className="flex flex-col items-center text-[10px] font-bold text-navy">
                    <Box className="size-6 text-teal" /> 3D
                  </span>
                )}
                {v.kind === "video" && <PlayCircle className="size-8 text-teal" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Configuration */}
      <div>
        <div className="flex flex-wrap gap-2">
          {p.badges.map((b) => (
            <span key={b} className="rounded-full bg-amber/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber">
              {b}
            </span>
          ))}
          <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal">In production</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy-900 md:text-5xl">{p.name}</h1>
        <p className="mt-4 text-lg text-slate-600">{p.short}</p>
        <PriceTag p={p} detailed className="mt-6" />

        <div className="mt-8 space-y-6">
          {p.colors.length > 1 && (
            <div>
              <p className="label">Colour</p>
              <div className="flex gap-2">
                {p.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => pickColor(c)}
                    className={clsx("grid size-9 place-items-center rounded-full border-2 transition", c === color ? "scale-110 border-navy" : "border-white shadow")}
                    style={{ background: c }}
                    aria-label={`Select colour ${c}`}
                  >
                    {c === color && <Check className="size-4 text-white mix-blend-difference" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="label">Size</p>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={clsx("chip px-4! py-2! text-sm", s === size ? "border-navy-900 bg-navy-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-navy")}
                >
                  {s}
                </button>
              ))}
            </div>
            <Link href="/size-guide" className="mt-2 inline-block text-xs font-semibold text-teal hover:underline">
              Not sure? Use our size guide &rarr;
            </Link>
          </div>

          <div className="flex flex-wrap items-end gap-6">
            <div>
              <p className="label">Quantity (pcs)</p>
              <div className="flex items-center rounded-full border border-slate-200 bg-white">
                <button className="p-3" onClick={() => setQty((q) => Math.max(500, q - 500))} aria-label="Decrease quantity">
                  <Minus className="size-4" />
                </button>
                <input
                  className="w-24 bg-transparent text-center font-bold outline-none"
                  value={qty}
                  inputMode="numeric"
                  onChange={(e) => setQty(Number(e.target.value.replace(/\D/g, "")) || 0)}
                  aria-label="Quantity"
                />
                <button className="p-3" onClick={() => setQty((q) => q + 500)} aria-label="Increase quantity">
                  <Plus className="size-4" />
                </button>
              </div>
            </div>
            <label className="flex cursor-pointer items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
              <input type="checkbox" checked={custom} onChange={(e) => setCustom(e.target.checked)} className="size-4 accent-teal" />
              <Sparkles className="size-4 text-amber" /> Add custom printing
            </label>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button onClick={onAdd} className="btn btn-primary btn-shine flex-1 py-4!">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={String(added)} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="flex items-center gap-2">
                {added ? <Check className="size-4" /> : <Plus className="size-4" />}
                {added ? "Added to enquiry" : "Add to enquiry basket"}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn flex-1 bg-[#25D366] py-4! text-white hover:bg-[#1ebe5a]">
            <WhatsAppIcon className="size-5" /> Get best price
          </a>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <a href={site.phoneHref} className="btn btn-outline px-3! py-2.5! text-xs">
            <Phone className="size-4" /> Call now
          </a>
          <button onClick={() => setSample(true)} className="btn btn-outline px-3! py-2.5! text-xs">
            <TestTube2 className="size-4" /> Request sample
          </button>
          <a href={p.specSheet ?? `/products/${p.slug}/spec`} target="_blank" rel="noopener noreferrer" className="btn btn-outline px-3! py-2.5! text-xs">
            <FileDown className="size-4" /> Spec sheet
          </a>
          <button onClick={() => toggleCompare(p.slug)} className={clsx("btn px-3! py-2.5! text-xs", compare.includes(p.slug) ? "btn-primary" : "btn-outline")} aria-pressed={compare.includes(p.slug)}>
            <GitCompareArrows className="size-4" /> Compare
          </button>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          MOQ {p.moq} | Lead time {p.leadTime} | Prices exclude GST &amp; freight.
        </p>
      </div>

      {/* Zoom lightbox */}
      <AnimatePresence>{zoom && view.kind !== "3d" && view.kind !== "video" && <Lightbox p={p} view={view} color={artColor} custom={custom} onClose={() => setZoom(false)} />}</AnimatePresence>

      {/* Sample request */}
      <AnimatePresence>
        {sample && (
          <motion.div className="fixed inset-0 z-[96] grid place-items-center bg-navy-950/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSample(false)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Request a sample"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-white p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setSample(false)} className="absolute right-4 top-4 rounded-full p-2 hover:bg-mist" aria-label="Close">
                <X className="size-5" />
              </button>
              <h2 className="text-2xl font-extrabold text-navy-900">Request a sample</h2>
              <p className="mt-1 text-sm text-slate-500">We&apos;ll courier stock samples of {p.name}. Custom-print samples are charged and adjusted in your first order.</p>
              <div className="mt-6">
                <EnquiryForm compact type="sample" submitLabel="Request sample" defaultMessage={`Sample request: ${p.name}, size ${size}, colour ${color}.`} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Lightbox({ p, view, color, custom, onClose }: { p: Product; view: View; color: string; custom: boolean; onClose: () => void }) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[97] bg-navy-950/95" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={`${p.name} zoom`}>
      <button onClick={onClose} className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" aria-label="Close">
        <X className="size-6" />
      </button>
      <div
        className={clsx("grid h-full w-full place-items-center overflow-hidden", zoomed ? "cursor-zoom-out" : "cursor-zoom-in")}
        onClick={() => setZoomed((z) => !z)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
        }}
      >
        <div className="relative h-[85vh] w-[85vw] transition-transform duration-300" style={{ transform: zoomed ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}>
          {view.kind === "photo" ? (
            <Image src={view.url} alt={view.alt} fill sizes="100vw" className="object-contain" />
          ) : (
            <BagArt shape={p.shape} color={color} transparent={p.transparent} printed={p.printed || custom} pod={p.pod} window={p.window} className="h-full w-full" />
          )}
        </div>
      </div>
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-white/50">Click to {zoomed ? "zoom out" : "zoom in"} | Esc to close</p>
    </motion.div>
  );
}
