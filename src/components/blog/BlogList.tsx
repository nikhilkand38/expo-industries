"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import clsx from "clsx";
import { BagArt } from "@/components/BagArt";
import type { Shape } from "@/lib/products";

type PostCard = { slug: string; title: string; excerpt: string; category: string; publishedAt: string };

const covers: { shape: Shape; color: string }[] = [
  { shape: "courier", color: "#1f6feb" },
  { shape: "poly", color: "#22c55e" },
  { shape: "pouch", color: "#f0a030" },
  { shape: "bubble", color: "#7dd3fc" },
];

export function BlogList({ posts }: { posts: PostCard[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const cats = ["All", ...new Set(posts.map((p) => p.category))];
  const shown = useMemo(() => {
    const t = q.toLowerCase().trim();
    return posts.filter((p) => (cat === "All" || p.category === cat) && (!t || `${p.title} ${p.excerpt}`.toLowerCase().includes(t)));
  }, [posts, cat, q]);

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={clsx("chip px-4! py-2! text-sm", cat === c ? "border-navy-900 bg-navy-900 text-white" : "border-slate-200 bg-white text-slate-600")}>
              {c}
            </button>
          ))}
        </div>
        <div className="relative md:w-72">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles..." className="input pl-11" aria-label="Search articles" />
        </div>
      </div>
      <motion.div layout className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((post, i) => (
            <motion.div key={post.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}>
              <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1">
                <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-linear-to-br from-navy-900 to-navy-600">
                  <div className="grid-bg absolute inset-0" />
                  <BagArt {...covers[i % covers.length]} printed className="relative h-3/4 transition duration-700 group-hover:-rotate-6 group-hover:scale-110" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-teal">{post.category}</p>
                  <h2 className="mt-2 text-xl font-bold text-navy-900 group-hover:text-teal">{post.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-slate-500">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" /> {new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                    <ArrowUpRight className="size-4 transition group-hover:rotate-45 group-hover:text-teal" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {!shown.length && <p className="py-12 text-center text-slate-500">No articles found.</p>}
    </>
  );
}
