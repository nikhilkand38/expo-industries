"use client";

import { BadgeCheck, Mail, Phone, Truck } from "lucide-react";
import { site } from "@/lib/site";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { ThemeToggle } from "./ThemeToggle";

export function TopBar({ announcement }: { announcement?: string }) {
  const { t, locale, setLocale } = useI18n();

  return (
    <div className="relative z-[51] hidden bg-navy-950 text-[11px] text-white/70 md:block">
      <div className="container-x flex h-9 items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3.5 text-teal-300" /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white">
            <Mail className="size-3.5 text-teal-300" /> {site.email}
          </a>
          {announcement && <span className="hidden truncate font-semibold text-amber lg:inline">{announcement}</span>}
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1.5 lg:flex">
            <BadgeCheck className="size-3.5 text-teal-300" /> {t("top.verified")}
          </span>
          <span className="hidden items-center gap-1.5 lg:flex">
            <Truck className="size-3.5 text-teal-300" /> {t("top.delivery")}
          </span>
          <div className="flex overflow-hidden rounded-full border border-white/15" role="group" aria-label="Language">
            {(["en", "hi"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                className={`px-2.5 py-0.5 font-semibold ${locale === l ? "bg-teal text-white" : "hover:text-white"}`}
                aria-pressed={locale === l}
              >
                {l === "en" ? "EN" : "हिं"}
              </button>
            ))}
          </div>
          <ThemeToggle className="grid size-6 place-items-center rounded-full border border-white/15 hover:text-white" />
        </div>
      </div>
    </div>
  );
}
