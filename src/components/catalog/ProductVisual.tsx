"use client";

import Image from "next/image";
import type { Product } from "@/lib/products";
import { BagArt } from "@/components/BagArt";

/** Shows the first uploaded photo when available, otherwise the generated illustration. */
export function ProductVisual({ p, color, custom, className = "" }: { p: Product; color?: string; custom?: boolean; className?: string }) {
  const photo = p.images?.[0];
  const alt = p.images?.[1];
  if (photo && !color) {
    return (
      <span className={`relative block ${className}`}>
        <Image src={photo.url} alt={photo.alt} fill sizes="(min-width: 1024px) 33vw, 90vw" className={`object-contain transition duration-500 ${alt ? "group-hover:opacity-0" : ""}`} />
        {alt && <Image src={alt.url} alt={alt.alt} fill sizes="(min-width: 1024px) 33vw, 90vw" className="object-contain opacity-0 transition duration-500 group-hover:opacity-100" />}
      </span>
    );
  }
  return (
    <BagArt
      shape={p.shape}
      color={color ?? p.colors[0]}
      transparent={p.transparent}
      printed={p.printed || custom}
      pod={p.pod}
      window={p.window}
      title={p.name}
      className={className}
    />
  );
}
