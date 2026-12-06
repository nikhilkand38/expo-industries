"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { isLocale } from "@/lib/i18n";

/** Registers the service worker (production only) and applies ?lang= links used by hreflang alternates. */
export function ClientBoot() {
  const params = useSearchParams();
  const { locale, setLocale } = useI18n();

  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const lang = params.get("lang");
    if (isLocale(lang) && lang !== locale) setLocale(lang);
  }, [params, locale, setLocale]);

  return null;
}
