"use client";

import { useId } from "react";
import type { Shape } from "@/lib/products";

type Props = {
  shape: Shape;
  color: string;
  transparent?: boolean;
  printed?: boolean;
  pod?: boolean;
  window?: boolean;
  label?: string;
  logo?: string | null;
  className?: string;
  title?: string;
};

function mix(hex: string, pct: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = pct < 0 ? 0 : 255, p = Math.abs(pct) / 100;
  const c = (v: number) => Math.round((t - v) * p + v);
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}

function isLight(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 170;
}

export function BagArt({ shape, color, transparent, printed, pod, window: hasWindow, label = "EXPO", logo, className, title }: Props) {
  const id = "b" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const body = `url(#${id}-body)`;
  const gloss = `url(#${id}-gloss)`;
  const op = transparent ? 0.42 : 1;
  const dark = mix(color, -28);
  const light = mix(color, 25);
  const ink = transparent || isLight(color) ? "#0b3d63" : "#ffffff";

  const Print = ({ x, y, w = 90 }: { x: number; y: number; w?: number }) =>
    logo ? (
      <image href={logo} x={x - w / 2} y={y - w / 2} width={w} height={w} preserveAspectRatio="xMidYMid meet" />
    ) : printed ? (
      <g>
        <circle cx={x} cy={y - 14} r={13} fill="none" stroke={ink} strokeWidth={3} opacity={0.9} />
        <path d={`M${x - 6} ${y - 14} l5 5 l8 -10`} stroke={ink} strokeWidth={3} fill="none" strokeLinecap="round" />
        <text x={x} y={y + 18} textAnchor="middle" fontSize="17" fontWeight="800" letterSpacing="3" fill={ink} fontFamily="var(--font-jakarta), sans-serif">
          {label.slice(0, 10).toUpperCase()}
        </text>
        <text x={x} y={y + 32} textAnchor="middle" fontSize="7" letterSpacing="2.5" fill={ink} opacity={0.75}>
          PACKAGING
        </text>
      </g>
    ) : null;

  const GlossStreak = ({ d }: { d: string }) => <path d={d} fill={gloss} />;

  let art: React.ReactNode = null;
  switch (shape) {
    case "courier":
      art = (
        <>
          <rect x="32" y="44" width="136" height="172" rx="8" fill={body} opacity={op} />
          <path d="M32 58 V52 Q32 30 54 30 H146 Q168 30 168 52 V58 Z" fill={dark} opacity={transparent ? 0.6 : 1} />
          <rect x="40" y="38" width="120" height="7" rx="3.5" fill="#fff" opacity={0.55} />
          {pod && (
            <g>
              <rect x="52" y="74" width="96" height="56" rx="5" fill="#fff" opacity={0.38} stroke="#fff" strokeOpacity={0.8} />
              <rect x="60" y="84" width="50" height="4" rx="2" fill={ink} opacity={0.35} />
              <rect x="60" y="94" width="70" height="4" rx="2" fill={ink} opacity={0.25} />
              <rect x="60" y="104" width="40" height="4" rx="2" fill={ink} opacity={0.25} />
            </g>
          )}
          <Print x={100} y={pod ? 168 : 135} />
          <GlossStreak d="M44 62 L74 62 L50 210 L40 210 Z" />
        </>
      );
      break;
    case "pouch":
      art = (
        <>
          <path d="M48 34 H152 Q158 34 158 40 L166 204 Q166 216 154 216 H46 Q34 216 34 204 L42 40 Q42 34 48 34 Z" fill={body} opacity={op} />
          <path d="M43 60 H157" stroke={dark} strokeWidth="5" strokeLinecap="round" />
          <path d="M44 68 H156" stroke="#fff" strokeOpacity={0.5} strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M42 48 l6 3 l-6 3 Z M158 48 l-6 3 l6 3 Z" fill={dark} />
          <path d="M37 192 Q100 176 163 192" stroke={dark} strokeOpacity={0.45} strokeWidth="2" fill="none" />
          {hasWindow && <rect x="70" y="150" width="60" height="34" rx="17" fill="#fff" opacity={0.5} stroke="#fff" />}
          <Print x={100} y={hasWindow ? 108 : 122} />
          <GlossStreak d="M52 76 L80 76 L60 200 L48 200 Z" />
        </>
      );
      break;
    case "ziplock":
      art = (
        <>
          <rect x="40" y="36" width="120" height="180" rx="5" fill={body} opacity={op} stroke="#fff" strokeOpacity={0.6} />
          <path d="M40 56 H160" stroke="#e23b3b" strokeWidth="3" />
          <path d="M40 62 H160" stroke={transparent ? "#94a3b8" : dark} strokeWidth="2" />
          <g opacity={0.85}>
            <rect x="54" y="176" width="92" height="28" rx="3" fill="#fff" opacity={0.75} />
            <path d="M60 186 H140 M60 196 H120" stroke="#94a3b8" strokeWidth="1.5" />
          </g>
          <Print x={100} y={118} />
          <GlossStreak d="M50 70 L76 70 L58 170 L48 170 Z" />
        </>
      );
      break;
    case "bopp":
      art = (
        <>
          <rect x="40" y="30" width="120" height="34" rx="3" fill={printed ? color : body} opacity={printed ? 0.95 : 0.35} />
          <ellipse cx="100" cy="42" rx="11" ry="4.5" fill="#e2e8f0" stroke={dark} strokeOpacity={0.4} />
          <rect x="40" y="62" width="120" height="154" rx="3" fill={body} opacity={op} stroke="#fff" strokeOpacity={0.7} />
          <rect x="40" y="62" width="120" height="6" fill="#fff" opacity={0.7} />
          {printed && <text x="100" y="58" textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="3" fill="#fff">{label.slice(0, 10).toUpperCase()}</text>}
          <GlossStreak d="M52 76 L84 76 L62 210 L48 210 Z" />
        </>
      );
      break;
    case "poly":
      art = (
        <>
          <rect x="38" y="30" width="124" height="186" rx="4" fill={body} opacity={op} stroke="#fff" strokeOpacity={transparent ? 0.7 : 0} />
          <path d="M38 204 H162 M38 208 H162" stroke={dark} strokeOpacity={0.5} />
          <Print x={100} y={115} />
          <GlossStreak d="M48 40 L80 40 L58 200 L46 200 Z" />
        </>
      );
      break;
    case "dcut":
      art = (
        <>
          <mask id={`${id}-cut`}>
            <rect width="200" height="240" fill="#fff" />
            <rect x="76" y="44" width="48" height="18" rx="9" fill="#000" />
          </mask>
          <g mask={`url(#${id}-cut)`}>
            <rect x="34" y="28" width="132" height="188" rx="5" fill={body} opacity={op} />
            <path d="M34 44 H166" stroke={dark} strokeOpacity={0.35} strokeWidth="2" />
          </g>
          <Print x={100} y={130} />
          <GlossStreak d="M44 70 L74 70 L54 206 L42 206 Z" />
        </>
      );
      break;
    case "garbage":
      art = (
        <>
          <path d="M62 52 Q100 64 138 52 L170 196 Q174 218 152 218 H48 Q26 218 30 196 Z" fill={body} opacity={op} />
          <path d="M80 54 Q100 30 120 54 Z" fill={dark} />
          <path d="M92 36 Q74 12 96 22 Z M108 36 Q126 12 104 22 Z" fill={dark} />
          <path d="M70 90 Q78 140 64 190 M130 90 Q122 140 136 190 M100 80 Q104 140 98 200" stroke="#fff" strokeOpacity={0.12} strokeWidth="3" fill="none" />
          <GlossStreak d="M60 70 L82 74 L60 200 L46 200 Z" />
        </>
      );
      break;
    case "pvc":
      art = (
        <>
          <rect x="34" y="42" width="132" height="168" rx="16" fill={body} opacity={op} stroke={dark} strokeWidth="6" />
          <path d="M37 46 H163 V84 Q100 104 37 84 Z" fill={color} opacity={0.55} stroke={dark} strokeWidth="3" />
          <circle cx="100" cy="88" r="9" fill={dark} />
          <circle cx="100" cy="88" r="4" fill={light} />
          <Print x={100} y={150} w={70} />
          <GlossStreak d="M48 104 L74 104 L60 196 L48 196 Z" />
        </>
      );
      break;
    case "roll":
    case "bubble":
      art = (
        <>
          {shape === "bubble" && (
            <pattern id={`${id}-dots`} width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="6" r="3.6" fill="#fff" opacity={0.75} />
            </pattern>
          )}
          <path d="M48 150 H152 L176 214 H70 Z" fill={body} opacity={0.38} />
          {shape === "bubble" && <path d="M48 150 H152 L176 214 H70 Z" fill={`url(#${id}-dots)`} />}
          <rect x="40" y="70" width="120" height="84" fill={body} opacity={transparent ? 0.7 : 1} />
          {shape === "bubble" && <rect x="40" y="70" width="120" height="84" fill={`url(#${id}-dots)`} />}
          <ellipse cx="40" cy="112" rx="15" ry="42" fill={dark} opacity={0.85} />
          <ellipse cx="160" cy="112" rx="15" ry="42" fill={light} />
          <ellipse cx="160" cy="112" rx="10" ry="28" fill="none" stroke={dark} strokeOpacity={0.25} />
          <ellipse cx="160" cy="112" rx="6" ry="14" fill="#7c5a3a" />
          <ellipse cx="160" cy="112" rx="3" ry="7" fill="#3b2a1c" />
          <path d="M48 80 H150" stroke="#fff" strokeOpacity={0.6} strokeWidth="4" strokeLinecap="round" />
        </>
      );
      break;
  }

  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-label={title ?? "Packaging illustration"}>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.55" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop offset="0" stopColor="#0b3d63" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0b3d63" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="226" rx="78" ry="9" fill={`url(#${id}-shadow)`} />
      {art}
    </svg>
  );
}
