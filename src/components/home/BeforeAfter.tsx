"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { BagArt } from "@/components/BagArt";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[4/3.2] w-full select-none overflow-hidden rounded-[2rem] bg-linear-to-br from-slate-100 to-slate-200 shadow-2xl">
      <div className="absolute inset-0 grid place-items-center">
        <BagArt shape="courier" color="#e11d48" printed pod label="YOUR BRAND" className="h-[85%] drop-shadow-2xl" />
      </div>
      <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-slate-200 to-slate-300" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <BagArt shape="courier" color="#e2e8f0" pod className="h-[85%] drop-shadow-2xl" />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-600 backdrop-blur">Plain</span>
      <span className="absolute right-4 top-4 rounded-full bg-teal px-3 py-1 text-xs font-bold text-white">Branded by Expo</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(0,0,0,.3)]" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy shadow-xl">
          <MoveHorizontal className="size-5" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        aria-label="Compare plain and branded bag"
      />
    </div>
  );
}
