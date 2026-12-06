"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

/** Builds a table of contents from h2/h3 headings inside the element with the given id. */
export function ArticleToc({ targetId }: { targetId: string }) {
  const [items, setItems] = useState<{ id: string; text: string; level: number }[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const headings = [...root.querySelectorAll("h2, h3")] as HTMLElement[];
    const found = headings.map((h, i) => {
      if (!h.id) h.id = `${(h.textContent ?? "section").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 50)}-${i}`;
      h.style.scrollMarginTop = "8rem";
      return { id: h.id, text: h.textContent ?? "", level: h.tagName === "H2" ? 2 : 3 };
    });
    setItems(found);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-20% 0px -70% 0px" });
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [targetId]);

  if (items.length < 2) return null;
  return (
    <nav className="card p-6" aria-label="Table of contents">
      <p className="label">On this page</p>
      <ul className="space-y-2 text-sm">
        {items.map((i) => (
          <li key={i.id} className={i.level === 3 ? "pl-4" : ""}>
            <a href={`#${i.id}`} className={clsx("transition hover:text-teal", active === i.id ? "font-semibold text-teal" : "text-slate-600")}>
              {i.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
