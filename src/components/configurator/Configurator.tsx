"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ImageUp, Plus, RotateCcw, X } from "lucide-react";
import clsx from "clsx";
import { BagArt } from "@/components/BagArt";
import { WhatsAppIcon } from "@/components/Icons";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import type { Shape } from "@/lib/products";
import { waLink } from "@/lib/site";

const Bag3D = dynamic(() => import("@/components/three/Bag3D").then((m) => m.Bag3D), { ssr: false });

const types: { shape: Shape; name: string; slug: string; sizes: string[] }[] = [
  { shape: "courier", name: "Courier Bag", slug: "printed-courier-bag", sizes: ["10 x 12 in", "12 x 16 in", "12 x 18 in", "16 x 20 in"] },
  { shape: "pouch", name: "Stand-up Pouch", slug: "printed-zipper-stand-up-pouch", sizes: ["100 g", "250 g", "500 g", "1 kg"] },
  { shape: "dcut", name: "D-Cut Carry Bag", slug: "hm-d-cut-carry-bag", sizes: ["10 x 14 in", "12 x 16 in", "14 x 18 in"] },
  { shape: "ziplock", name: "Zip-Lock Bag", slug: "ld-milky-slider-zip-bag", sizes: ["4 x 6 in", "6 x 8 in", "9 x 12 in"] },
  { shape: "pvc", name: "PVC Pouch", slug: "pvc-button-pouch", sizes: ["6 x 3 in", "8 x 5 in", "10 x 6 in"] },
  { shape: "poly", name: "Flat Poly Bag", slug: "corn-starch-compostable-bag", sizes: ["10 x 12 in", "12 x 16 in", "16 x 20 in"] },
];

const palette = ["#f1f5f9", "#111827", "#1f6feb", "#13b38b", "#e11d48", "#f0a030", "#7c3aed", "#b8865b", "#ec4899", "#0ea5e9"];
const printColours = ["1 colour", "2 colours", "4 colours (CMYK)", "6+ colours (photo)"];
const MAX_LOGO = 2 * 1024 * 1024;

export function Configurator() {
  const { add } = useEnquiry();
  const fileRef = useRef<HTMLInputElement>(null);
  const [type, setType] = useState(types[0]);
  const [color, setColor] = useState("#e11d48");
  const [size, setSize] = useState(types[0].sizes[1]);
  const [print, setPrint] = useState(printColours[1]);
  const [brand, setBrand] = useState("YOUR BRAND");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoError, setLogoError] = useState("");
  const [qty, setQty] = useState(5000);
  const [done, setDone] = useState(false);
  const [mode, setMode] = useState<"2d" | "3d">("2d");

  const onFile = (f?: File) => {
    setLogoError("");
    if (!f) return;
    if (!["image/png", "image/jpeg", "image/webp", "image/svg+xml"].includes(f.type)) return setLogoError("Please upload PNG, JPG, WEBP or SVG.");
    if (f.size > MAX_LOGO) return setLogoError("Logo must be under 2 MB.");
    const reader = new FileReader();
    reader.onload = () => setLogo(typeof reader.result === "string" ? reader.result : null);
    reader.readAsDataURL(f);
  };

  const summary = `${type.name} | ${size} | ${print} | Bag colour ${color}${brand ? ` | Text: ${brand}` : ""}${logo ? " | Logo to be shared" : ""}`;

  const addToEnquiry = () => {
    add({ slug: type.slug, name: `Custom ${type.name}`, shape: type.shape, color, qty, size, note: `${print}, custom print`, printed: true });
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      {/* Preview */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[2.5rem] bg-navy-950">
          <div className="grid-bg absolute inset-0" />
          <motion.div
            className="absolute size-2/3 rounded-full blur-3xl"
            animate={{ backgroundColor: color, opacity: 0.35 }}
            transition={{ duration: 0.6 }}
          />
          <AnimatePresence mode="wait">
            {mode === "3d" ? (
              <motion.div key="3d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <Bag3D color={color} printed label={brand || "BRAND"} logo={logo} />
              </motion.div>
            ) : (
            <motion.div
              key={type.shape}
              initial={{ opacity: 0, y: 40, rotate: -8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, rotate: 8, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative h-[78%] animate-float"
            >
              <BagArt shape={type.shape} color={color} printed label={brand || "BRAND"} logo={logo} pod={type.shape === "courier"} className="h-full drop-shadow-[0_40px_40px_rgba(0,0,0,.5)]" />
            </motion.div>
            )}
          </AnimatePresence>
          <div className="absolute right-4 top-4 flex overflow-hidden rounded-full border border-white/20 bg-white/10 text-xs font-bold text-white backdrop-blur" role="group" aria-label="Preview mode">
            {(["2d", "3d"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={clsx("px-4 py-1.5 uppercase", mode === m && "bg-teal")} aria-pressed={mode === m}>
                {m}
              </button>
            ))}
          </div>
          <div className="glass absolute bottom-5 left-5 right-5 rounded-2xl px-5 py-3 text-xs text-white/80">{summary}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-8">
        <Step n={1} title="Choose bag type">
          <div className="grid grid-cols-3 gap-3">
            {types.map((t) => (
              <button
                key={t.shape}
                onClick={() => {
                  setType(t);
                  setSize(t.sizes[0]);
                }}
                className={clsx("rounded-2xl border-2 bg-white p-3 text-center transition", t.shape === type.shape ? "border-teal shadow-lg" : "border-slate-100 hover:border-slate-300")}
              >
                <BagArt shape={t.shape} color={t.shape === type.shape ? color : "#cbd5e1"} printed={t.shape === type.shape} className="mx-auto h-16" />
                <span className="mt-1 block text-xs font-semibold text-navy-900">{t.name}</span>
              </button>
            ))}
          </div>
        </Step>

        <Step n={2} title="Bag colour">
          <div className="flex flex-wrap items-center gap-2.5">
            {palette.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={clsx("grid size-10 place-items-center rounded-full border-2 transition hover:scale-110", c === color ? "scale-110 border-navy" : "border-white shadow")}
                style={{ background: c }}
                aria-label={`Colour ${c}`}
              >
                {c === color && <Check className="size-4 text-white mix-blend-difference" />}
              </button>
            ))}
            <label className="relative grid size-10 cursor-pointer place-items-center overflow-hidden rounded-full border-2 border-dashed border-slate-300 text-slate-400" title="Custom colour">
              <Plus className="size-4" />
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label="Custom colour" />
            </label>
          </div>
        </Step>

        <Step n={3} title="Size & print">
          <div className="flex flex-wrap gap-2">
            {type.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)} className={clsx("chip px-4! py-2! text-sm", s === size ? "border-navy-900 bg-navy-900 text-white" : "border-slate-200 bg-white text-slate-600")}>
                {s}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {printColours.map((s) => (
              <button key={s} onClick={() => setPrint(s)} className={clsx("chip px-4! py-2! text-sm", s === print ? "border-teal bg-teal text-white" : "border-slate-200 bg-white text-slate-600")}>
                {s}
              </button>
            ))}
          </div>
        </Step>

        <Step n={4} title="Your branding">
          <label className="label" htmlFor="brand">Brand text</label>
          <input id="brand" className="input" maxLength={12} value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="YOUR BRAND" />
          <div
            className="mt-3 flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-slate-200 bg-white p-4 transition hover:border-teal"
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              onFile(e.dataTransfer.files[0]);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
          >
            <span className="grid size-12 place-items-center rounded-xl bg-teal/10 text-teal">
              <ImageUp className="size-6" />
            </span>
            <span className="flex-1 text-sm">
              <span className="block font-semibold text-navy-900">{logo ? "Logo uploaded - looks great!" : "Upload your logo"}</span>
              <span className="text-xs text-slate-500">PNG, JPG, WEBP or SVG up to 2 MB. Preview only - stays on your device.</span>
            </span>
            {logo && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLogo(null);
                }}
                className="rounded-full p-2 text-slate-400 hover:text-red-500"
                aria-label="Remove logo"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          {logoError && <p className="mt-2 text-sm text-red-600">{logoError}</p>}
        </Step>

        <Step n={5} title="Quantity">
          <input
            type="range"
            min={3000}
            max={100000}
            step={1000}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="w-full accent-teal"
            aria-label="Quantity"
          />
          <p className="mt-2 font-display text-2xl font-extrabold text-navy-900">
            {qty.toLocaleString("en-IN")} <span className="text-sm font-medium text-slate-500">pieces</span>
          </p>
        </Step>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button onClick={addToEnquiry} className="btn btn-primary btn-shine flex-1 py-4!">
            {done ? <Check className="size-4" /> : <Plus className="size-4" />} {done ? "Added!" : "Add design to enquiry"}
          </button>
          <a
            href={waLink(`Hello Expo Packaging, I designed a custom bag on your website:\n${summary}\nQuantity: ${qty.toLocaleString("en-IN")} pcs\nPlease share a quote and digital proof.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn flex-1 bg-[#25D366] py-4! text-white hover:bg-[#1ebe5a]"
          >
            <WhatsAppIcon className="size-5" /> Quote on WhatsApp
          </a>
        </div>
        <button
          onClick={() => {
            setType(types[0]);
            setColor("#e11d48");
            setBrand("YOUR BRAND");
            setLogo(null);
          }}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-navy"
        >
          <RotateCcw className="size-4" /> Reset design
        </button>
      </div>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 flex items-center gap-3 font-bold text-navy-900">
        <span className="grid size-7 place-items-center rounded-full bg-navy-900 text-xs text-white">{n}</span>
        {title}
      </h3>
      {children}
    </div>
  );
}
