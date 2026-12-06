"use client";

import { useEffect, useRef } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type TurnstileApi = { render: (el: HTMLElement, opts: Record<string, unknown>) => string; remove: (id: string) => void };

/** Renders Cloudflare Turnstile when a site key is configured; otherwise renders nothing. */
export function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!SITE_KEY || !ref.current) return;
    let id: string | undefined;
    const mount = () => {
      const api = (window as unknown as { turnstile?: TurnstileApi }).turnstile;
      if (api && ref.current) id = api.render(ref.current, { sitekey: SITE_KEY, callback: onToken, theme: "auto" });
    };
    if ((window as unknown as { turnstile?: unknown }).turnstile) mount();
    else {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = mount;
      document.head.appendChild(s);
    }
    return () => {
      if (id) (window as unknown as { turnstile?: TurnstileApi }).turnstile?.remove(id);
    };
  }, [onToken]);

  return SITE_KEY ? <div ref={ref} className="min-h-[65px]" /> : null;
}
