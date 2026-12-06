"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { readConsent } from "./CookieConsent";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GADS = process.env.NEXT_PUBLIC_GADS_ID;
const GADS_SEND_TO = process.env.NEXT_PUBLIC_GADS_LEAD_SEND_TO;
const safeId = (id?: string) => (id && /^[A-Za-z0-9-/]+$/.test(id) ? id : undefined);

type Gtag = (...args: unknown[]) => void;

/** Fires a conversion event to every enabled analytics tool. */
export function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { gtag?: Gtag; fbq?: Gtag; clarity?: Gtag };
  w.gtag?.("event", event, params);
  if (event === "generate_lead" && GADS_SEND_TO) w.gtag?.("event", "conversion", { send_to: GADS_SEND_TO });
  w.fbq?.(event === "generate_lead" ? "track" : "trackCustom", event === "generate_lead" ? "Lead" : event, params);
  w.clarity?.("event", event);
}

export function Analytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const check = () => setAllowed(readConsent() === "all");
    check();
    window.addEventListener("expo:consent", check);

    // Track WhatsApp, phone and email clicks site-wide as conversions.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      if (a.href.includes("wa.me")) track("whatsapp_click", { page: location.pathname });
      else if (a.href.startsWith("tel:")) track("call_click", { page: location.pathname });
      else if (a.href.startsWith("mailto:")) track("email_click", { page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("expo:consent", check);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!allowed) return null;
  const ga = safeId(GA), clarity = safeId(CLARITY), pixel = safeId(PIXEL), gads = safeId(GADS);
  const tagId = ga ?? gads;

  return (
    <>
      {tagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());${ga ? `gtag('config','${ga}');` : ""}${gads ? `gtag('config','${gads}');` : ""}`}
          </Script>
        </>
      )}
      {clarity && (
        <Script id="clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarity}");`}
        </Script>
      )}
      {pixel && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
