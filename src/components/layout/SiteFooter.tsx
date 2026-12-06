import Link from "next/link";
import { Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import type { Category } from "@/lib/products";
import { site } from "@/lib/site";
import { getT } from "@/lib/i18n-server";
import { Newsletter } from "@/components/global/Newsletter";

const social = [
  { label: "Instagram", href: site.social.instagram, path: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2c-2.7 0-3 0-4.1.1C4.3 2.3 2.3 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.6 2.2 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.6-2.2-5.6-5.8-5.8C15 2 14.7 2 12 2Z" },
  { label: "Facebook", href: site.social.facebook, path: "M14 8V6.5c0-.7.5-1 1-1h2V2h-3c-2.8 0-4 2-4 4.3V8H8v3.5h2V22h4V11.5h2.7L17 8h-3Z" },
  { label: "LinkedIn", href: site.social.linkedin, path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" },
  { label: "YouTube", href: site.social.youtube, path: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z" },
];

export async function SiteFooter({ categories }: { categories: Category[] }) {
  const t = await getT();
  const company: [string, string][] = [
    ["/about", "About Us"],
    ["/infrastructure", "Infrastructure"],
    ["/industries", "Industries"],
    ["/quality", "Quality & Certifications"],
    ["/sustainability", "Sustainability"],
    ["/gallery", "Gallery"],
    ["/clients", "Clients & Reviews"],
    ["/blog", "Blog"],
    ["/faq", "FAQs"],
    ["/size-guide", "Size Guide"],
    ["/catalog", "Download Catalog"],
  ];

  return (
    <footer className="relative overflow-hidden bg-navy-950 pb-24 text-slate-300 md:pb-0">
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-teal/10 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-teal to-navy-600 text-lg font-black text-white">E</span>
            <span className="font-display text-lg font-extrabold text-white">EXPO Packaging</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Manufacturer &amp; supplier of courier bags, zipper pouches, BOPP bags, poly bags, garbage bags, PVC pouches and packaging rolls.
          </p>
          <div className="mt-5 flex gap-2">
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-9 place-items-center rounded-full bg-white/5 transition hover:bg-teal hover:text-white">
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
          <Newsletter />
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">{t("footer.products")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products?cat=${c.slug}`} className="transition hover:text-teal-300">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">{t("footer.company")}</h3>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
            {company.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-teal-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">{t("footer.contact")}</h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-teal-300">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal" /> {site.address}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="flex gap-3 hover:text-teal-300">
                <Phone className="mt-0.5 size-4 shrink-0 text-teal" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-teal-300">
                <Mail className="mt-0.5 size-4 shrink-0 text-teal" /> {site.email}
              </a>
            </li>
            <li className="text-xs text-slate-500">{site.hours}</li>
            <li className="text-xs text-slate-500">GSTIN: {site.gstin}</li>
          </ul>
        </div>
      </div>

      <div className="container-x relative">
        <div className="flex items-start gap-3 rounded-2xl border border-amber/20 bg-amber/5 p-4 text-xs text-amber/90">
          <ShieldAlert className="size-4 shrink-0" />
          <p>
            Important notice: our only official contact number is {site.phone}. If anyone else contacts you claiming to represent Expo Packaging Industries,
            please verify with us before making any payment.
          </p>
        </div>
      </div>

      <div className="container-x relative flex flex-col items-center justify-between gap-3 border-t border-white/5 py-6 text-xs text-slate-500 md:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <nav className="flex gap-4" aria-label="Legal">
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          <Link href="/cookies" className="hover:text-white">Cookies</Link>
          <Link href="/sitemap.xml" className="hover:text-white">Sitemap</Link>
        </nav>
      </div>
    </footer>
  );
}
