"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, BadgeCheck, Sparkles, Truck } from "lucide-react";
import { BagArt } from "@/components/BagArt";
import { WhatsAppIcon } from "@/components/Icons";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { waLink } from "@/lib/site";

const Bag3D = dynamic(() => import("@/components/three/Bag3D").then((m) => m.Bag3D), { ssr: false });

function useCapable3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    setOk(
      matchMedia("(min-width: 1024px)").matches &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        (navigator.hardwareConcurrency ?? 4) >= 4 &&
        !nav.connection?.saveData,
    );
  }, []);
  return ok;
}

export function Hero() {
  const { t } = useI18n();
  const words = t("hero.words").split("|");
  const use3D = useCapable3D();
  const [w, setW] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 110, damping: 16 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), { stiffness: 110, damping: 16 });
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [-30, 30]), { stiffness: 80, damping: 20 });
  const py = useSpring(useTransform(my, [-0.5, 0.5], [-20, 20]), { stiffness: 80, damping: 20 });

  useEffect(() => {
    const t = setInterval(() => setW((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);

  const onMove = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative isolate min-h-[100svh] overflow-hidden bg-navy-950 pt-28 text-white md:pt-32"
    >
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="absolute -left-40 -top-20 -z-10 size-[520px] animate-blob rounded-full bg-teal/30 blur-[120px]" />
      <div className="absolute -right-32 top-40 -z-10 size-[480px] animate-blob rounded-full bg-navy-600/60 blur-[120px] [animation-delay:-6s]" />
      <div className="absolute bottom-0 left-1/3 -z-10 size-[360px] animate-blob rounded-full bg-amber/20 blur-[120px] [animation-delay:-12s]" />

      <div className="container-x grid items-center gap-12 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow border-white/15 bg-white/5 text-teal-300"
          >
            <Sparkles className="size-3.5" /> {t("hero.eyebrow")}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl xl:text-7xl"
          >
            {t("hero.title")}
            <span className="relative block h-[1.1em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[w]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient absolute left-0"
                >
                  {words[w]}.
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 max-w-xl text-base text-white/70 md:text-lg"
          >
            {t("hero.text")}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-9 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-primary btn-shine px-7! py-3.5! text-base">
              {t("cta.explore")} <ArrowRight className="size-4" />
            </Link>
            <a
              href={waLink("Hello Expo Packaging, I'd like the best price for bulk packaging.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost px-7! py-3.5! text-base"
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" /> {t("cta.bestPrice")}
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70"
          >
            <li className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-teal-300" /> {t("top.verified")}
            </li>
            <li className="flex items-center gap-2">
              <Truck className="size-4 text-teal-300" /> 24-48h dispatch on stock items
            </li>
          </motion.ul>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[560px] [perspective:1200px]">
          <motion.div style={{ x: px, y: py }} className="absolute inset-[12%] rounded-full border border-white/10" />
          <motion.div style={{ x: py, y: px }} className="absolute inset-[2%] rounded-full border border-dashed border-white/10" />
          <div className="absolute inset-[18%] rounded-full bg-teal/20 blur-3xl" />

          <motion.div
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 grid place-items-center"
          >
            <div className="animate-float">
              {use3D ? (
                <div className="size-[440px]">
                  <Bag3D color="#13b38b" printed />
                </div>
              ) : (
                <BagArt shape="pouch" color="#13b38b" printed className="h-[300px] drop-shadow-[0_40px_40px_rgba(0,0,0,.45)] sm:h-[380px]" title="Printed zipper pouch" />
              )}
            </div>
          </motion.div>

          <motion.div
            style={{ x: px, y: py }}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute left-0 top-[8%] w-[30%] -rotate-12"
          >
            <div className="animate-float [animation-delay:-2s]">
              <BagArt shape="courier" color="#1f6feb" printed pod className="w-full drop-shadow-2xl" />
            </div>
          </motion.div>
          <motion.div
            style={{ x: py, y: px }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-[4%] right-0 w-[34%] rotate-6"
          >
            <div className="animate-float [animation-delay:-4s]">
              <BagArt shape="bubble" color="#7dd3fc" transparent className="w-full drop-shadow-2xl" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="glass absolute right-[2%] top-[14%] rounded-2xl px-4 py-3 text-xs shadow-xl"
          >
            <p className="font-bold text-white">Up to 9-colour print</p>
            <p className="text-white/60">Rotogravure &amp; flexo</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15 }}
            className="glass absolute bottom-[14%] left-[2%] flex items-center gap-3 rounded-2xl px-4 py-3 text-xs shadow-xl"
          >
            <span className="grid size-9 place-items-center rounded-full bg-teal text-white">
              <BadgeCheck className="size-5" />
            </span>
            <span>
              <span className="block font-bold text-white">100% QC tested</span>
              <span className="text-white/60">Every production lot</span>
            </span>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-navy-950" />
    </section>
  );
}
