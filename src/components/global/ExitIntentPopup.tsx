"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileDown, X } from "lucide-react";
import { BagArt } from "@/components/BagArt";

type Popup = { enabled: boolean; title: string; text: string; delaySeconds: number };
const KEY = "expo-popup-seen";

export function ExitIntentPopup({ popup }: { popup: Popup }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!popup.enabled || sessionStorage.getItem(KEY)) return;
    const show = () => {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, "1");
      setOpen(true);
    };
    const onLeave = (e: MouseEvent) => e.clientY <= 0 && show();
    // Desktop: exit intent. All devices: after a delay, but never immediately on entry.
    document.addEventListener("mouseleave", onLeave);
    const timer = setTimeout(show, Math.max(10, popup.delaySeconds) * 1000);
    return () => {
      document.removeEventListener("mouseleave", onLeave);
      clearTimeout(timer);
    };
  }, [popup]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] grid place-items-center bg-navy-950/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={popup.title}
            initial={{ scale: 0.9, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setOpen(false)} className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-2 hover:bg-white" aria-label="Close">
              <X className="size-5" />
            </button>
            <div className="relative hidden place-items-center bg-linear-to-br from-navy-900 to-teal p-8 md:grid">
              <div className="grid-bg absolute inset-0" />
              <div className="relative flex items-end">
                <BagArt shape="courier" color="#1f6feb" printed pod className="h-40 -rotate-12" />
                <BagArt shape="pouch" color="#f0a030" printed className="-ml-6 h-48 rotate-6" />
              </div>
            </div>
            <div className="p-8 md:p-10">
              <span className="eyebrow">Free download</span>
              <h2 className="mt-4 text-3xl font-extrabold text-navy-900">{popup.title}</h2>
              <p className="mt-3 text-slate-600">{popup.text}</p>
              <Link href="/catalog" onClick={() => setOpen(false)} className="btn btn-primary btn-shine mt-6 w-full">
                <FileDown className="size-4" /> Download catalog
              </Link>
              <button onClick={() => setOpen(false)} className="mt-3 w-full text-center text-sm text-slate-400 hover:text-slate-600">
                No thanks
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
