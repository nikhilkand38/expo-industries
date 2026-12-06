"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { processSteps } from "@/lib/content";
import { BagArt } from "@/components/BagArt";
import type { Shape } from "@/lib/products";

const visuals: { shape: Shape; color: string; transparent?: boolean; printed?: boolean }[] = [
  { shape: "roll", color: "#94a3b8" },
  { shape: "roll", color: "#7dd3fc", transparent: true },
  { shape: "pouch", color: "#7c3aed", printed: true },
  { shape: "ziplock", color: "#cbd5e1", transparent: true },
  { shape: "courier", color: "#1f6feb", printed: true },
  { shape: "dcut", color: "#f0a030", printed: true },
];

export function ProcessScroll() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useLayoutEffect(() => {
    const measure = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section ref={ref} className="relative bg-navy-950 text-white" style={{ height: `calc(100vh + ${distance}px)` }} aria-label="Manufacturing process">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="grid-bg absolute inset-0" />
        <div className="container-x relative mb-10">
          <span className="eyebrow border-white/15 bg-white/5 text-teal-300">How we make it</span>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
            From granule to <span className="text-gradient">your doorstep</span>
          </h2>
          <div className="mt-6 h-1 w-full max-w-md overflow-hidden rounded-full bg-white/10">
            <motion.div style={{ width: bar }} className="h-full rounded-full bg-linear-to-r from-teal to-amber" />
          </div>
        </div>
        <motion.div ref={track} style={{ x }} className="relative flex w-max gap-6 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {processSteps.map((s, i) => (
            <article
              key={s.no}
              className="glass group relative flex h-[52vh] max-h-[420px] w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] p-7 sm:w-[46vw] lg:w-[30vw]"
            >
              <span className="absolute -right-4 -top-8 font-display text-[9rem] font-black leading-none text-white/[0.04]">{s.no}</span>
              <div className="relative grid h-1/2 place-items-center">
                <BagArt {...visuals[i]} className="h-full drop-shadow-2xl transition duration-700 group-hover:scale-110" />
              </div>
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal-300">Step {s.no}</p>
                <h3 className="mt-2 text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/65">{s.text}</p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
