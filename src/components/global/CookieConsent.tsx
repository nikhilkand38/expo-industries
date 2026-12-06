"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cookie } from "lucide-react";
import { useI18n } from "@/components/i18n/LocaleProvider";

export type Consent = "all" | "essential";
export const CONSENT_KEY = "expo-consent";

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!readConsent()) {
      const id = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(id);
    }
  }, []);

  const choose = (c: Consent) => {
    localStorage.setItem(CONSENT_KEY, c);
    window.dispatchEvent(new Event("expo:consent"));
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="fixed inset-x-3 bottom-20 z-[70] mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl md:bottom-6 md:left-6 md:right-auto"
        >
          <div className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber">
              <Cookie className="size-5" />
            </span>
            <div className="text-sm text-slate-600">
              <p>
                {t("consent.text")}{" "}
                <Link href="/cookies" className="font-semibold text-teal underline">
                  Cookie policy
                </Link>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => choose("all")} className="btn btn-primary px-5! py-2!">
                  {t("consent.accept")}
                </button>
                <button onClick={() => choose("essential")} className="btn btn-outline px-5! py-2!">
                  {t("consent.reject")}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
