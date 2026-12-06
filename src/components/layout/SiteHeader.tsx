"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ClipboardList, Menu, Phone, Search, X } from "lucide-react";
import clsx from "clsx";
import type { Category } from "@/lib/products";
import { site } from "@/lib/site";
import type { DictKey } from "@/lib/i18n";
import { BagArt } from "@/components/BagArt";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { TopBar } from "@/components/global/TopBar";
import { ThemeToggle } from "@/components/global/ThemeToggle";

const nav: { href: string; key: DictKey; mega?: boolean }[] = [
  { href: "/products", key: "nav.products", mega: true },
  { href: "/custom-printing", key: "nav.custom" },
  { href: "/industries", key: "nav.industries" },
  { href: "/about", key: "nav.about" },
  { href: "/blog", key: "nav.blog" },
  { href: "/contact", key: "nav.contact" },
];

export function SiteHeader({ categories, announcement }: { categories: Category[]; announcement?: string }) {
  const pathname = usePathname();
  const { count, setOpen } = useEnquiry();
  const { t, locale, setLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobile(false);
    setMega(false);
  }, [pathname]);

  const solid = scrolled || mobile;
  const openSearch = () => window.dispatchEvent(new Event("expo:search"));
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={clsx("overflow-hidden transition-all duration-500", scrolled ? "max-h-0" : "max-h-9")}>
        <TopBar announcement={announcement} />
      </div>
      <div className={clsx("transition-all duration-500", solid ? "bg-white/80 shadow-[0_8px_30px_-12px_rgba(11,61,99,.25)] backdrop-blur-xl" : "bg-transparent")}>
        <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
          <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
            <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl bg-linear-to-br from-teal to-navy-600 text-lg font-black text-white shadow-lg shadow-teal/30">
              E
            </span>
            <span className={clsx("leading-tight transition-colors", solid ? "text-navy-900" : "text-white")}>
              <span className="block font-display text-lg font-extrabold tracking-tight">EXPO</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] opacity-70">Packaging Industries</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
            {nav.map((item) =>
              item.mega ? (
                <div key={item.href} className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
                  <Link
                    href={item.href}
                    className={clsx(
                      "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition",
                      solid ? "text-navy-900 hover:bg-navy/5" : "text-white/90 hover:bg-white/10",
                    )}
                    aria-expanded={mega}
                    onFocus={() => setMega(true)}
                  >
                    {t(item.key)} <ChevronDown className={clsx("size-4 transition", mega && "rotate-180")} />
                  </Link>
                  <AnimatePresence>
                    {mega && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full w-[780px] -translate-x-1/2 pt-3"
                      >
                        <div className="grid grid-cols-4 gap-2 rounded-3xl border border-slate-100 bg-white p-3 shadow-2xl">
                          {categories.map((c) => (
                            <Link key={c.slug} href={`/products?cat=${c.slug}`} className="group rounded-2xl p-3 transition hover:bg-mist">
                              <div className="art-bg grid h-24 place-items-center rounded-xl">
                                <BagArt shape={c.shape} color={c.color} transparent={c.transparent} printed className="h-20 transition duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                              </div>
                              <p className="mt-2 text-sm font-bold text-navy-900">{c.name}</p>
                              <p className="line-clamp-2 text-xs text-slate-500">{c.blurb}</p>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "rounded-full px-3.5 py-2 text-sm font-semibold transition",
                    solid ? "text-navy-900 hover:bg-navy/5" : "text-white/90 hover:bg-white/10",
                    active(item.href) && (solid ? "bg-navy/5" : "bg-white/10"),
                  )}
                >
                  {t(item.key)}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={openSearch}
              className={clsx(
                "hidden items-center gap-2 rounded-full border px-3 py-2 text-sm transition md:flex",
                solid ? "border-slate-200 text-slate-500 hover:border-teal" : "border-white/20 text-white/80 hover:bg-white/10",
              )}
              aria-label="Search products"
            >
              <Search className="size-4" /> {t("search.button")} <kbd className="rounded bg-black/10 px-1.5 text-[10px] font-semibold">Ctrl K</kbd>
            </button>
            <button onClick={openSearch} className={clsx("rounded-full p-2.5 md:hidden", solid ? "text-navy-900" : "text-white")} aria-label="Search">
              <Search className="size-5" />
            </button>
            <button
              onClick={() => setOpen(true)}
              className={clsx("relative rounded-full p-2.5 transition", solid ? "text-navy-900 hover:bg-navy/5" : "text-white hover:bg-white/10")}
              aria-label={`Enquiry basket, ${count} items`}
            >
              <ClipboardList className="size-5" />
              {count > 0 && (
                <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-amber text-[10px] font-bold text-white">
                  {count}
                </motion.span>
              )}
            </button>
            <Link href="/contact#quote" className="btn btn-primary btn-shine hidden px-5! py-2.5! xl:inline-flex">
              <Phone className="size-4" /> {t("cta.bestPrice")}
            </Link>
            <button
              onClick={() => setMobile((v) => !v)}
              className={clsx("rounded-full p-2.5 lg:hidden", solid ? "text-navy-900" : "text-white")}
              aria-label="Toggle menu"
              aria-expanded={mobile}
            >
              {mobile ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-100 bg-white lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-x space-y-1 py-4">
              {nav.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link href={item.href} className="block rounded-xl px-4 py-3 text-lg font-bold text-navy-900 hover:bg-mist">
                    {t(item.key)}
                  </Link>
                </motion.div>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                {categories.map((c) => (
                  <Link key={c.slug} href={`/products?cat=${c.slug}`} className="rounded-xl bg-mist px-3 py-2.5 text-sm font-medium text-navy-900">
                    {c.name}
                  </Link>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex overflow-hidden rounded-full border border-slate-200 text-sm">
                  {(["en", "hi"] as const).map((l) => (
                    <button key={l} onClick={() => setLocale(l)} className={clsx("px-4 py-1.5 font-semibold", locale === l ? "bg-teal text-white" : "text-slate-600")}>
                      {l === "en" ? "English" : "हिन्दी"}
                    </button>
                  ))}
                </div>
                <ThemeToggle className="grid size-9 place-items-center rounded-full border border-slate-200 text-navy-900" />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
