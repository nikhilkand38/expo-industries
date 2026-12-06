import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  crumbs: { href?: string; label: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-16 pt-32 text-white md:pb-20 md:pt-44">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: new URL(c.href, site.url).toString() } : {}),
          })),
        }}
      />
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-24 top-10 size-96 animate-blob rounded-full bg-teal/25 blur-3xl" />
      <div className="absolute -right-24 bottom-0 size-96 animate-blob rounded-full bg-navy-600/40 blur-3xl [animation-delay:-8s]" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-white/60">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3" />}
              {c.href ? (
                <Link href={c.href} className="hover:text-teal-300">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white/90">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow mt-6 border-white/15 bg-white/5 text-teal-300">{eyebrow}</span>}
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-base text-white/70 md:text-lg">{text}</p>}
        {children}
      </div>
    </section>
  );
}
