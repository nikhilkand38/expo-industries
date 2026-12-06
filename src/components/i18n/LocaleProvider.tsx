"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext } from "react";
import { dictionaries, LOCALE_COOKIE, type DictKey, type Locale } from "@/lib/i18n";

const Ctx = createContext<{ locale: Locale; t: (k: DictKey) => string; setLocale: (l: Locale) => void } | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const router = useRouter();
  const t = useCallback((k: DictKey) => dictionaries[locale][k], [locale]);
  const setLocale = useCallback(
    (l: Locale) => {
      document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
      document.documentElement.lang = l;
      router.refresh();
    },
    [router],
  );
  return <Ctx.Provider value={{ locale, t, setLocale }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used inside LocaleProvider");
  return ctx;
}
