import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { WhatsAppIcon } from "@/components/Icons";
import { site, waLink } from "@/lib/site";
import { getProduct } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quote",
  description: `Get the best price on bulk packaging from ${site.name}. Call, WhatsApp or send your requirement - we reply within business hours.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product } = await searchParams;
  const p = product ? await getProduct(product.slice(0, 120), await getLocale()) : undefined;

  const cards = [
    { icon: Phone, title: "Call us", value: site.phone, href: site.phoneHref },
    { icon: WhatsAppIcon, title: "WhatsApp", value: "Chat instantly", href: waLink("Hello Expo Packaging!") },
    { icon: Mail, title: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, title: "Business hours", value: site.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact & quote"
        title={
          <>
            Let&apos;s pack something <span className="text-gradient">great together.</span>
          </>
        }
        text="Tell us what you need - product, size, quantity and printing. We'll send the best factory price, usually within the hour."
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      />

      <section className="container-x -mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ icon: I, title, value, href }) => {
          const inner = (
            <>
              <span className="grid size-12 place-items-center rounded-2xl bg-teal/10 text-teal transition group-hover:bg-teal group-hover:text-white">
                <I className="size-6" />
              </span>
              <span className="mt-4 block text-xs font-bold uppercase tracking-widest text-slate-400">{title}</span>
              <span className="mt-1 block font-semibold text-navy-900">{value}</span>
            </>
          );
          return href ? (
            <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card group relative z-10 p-6 transition hover:-translate-y-1">
              {inner}
            </a>
          ) : (
            <div key={title} className="card group relative z-10 p-6">
              {inner}
            </div>
          );
        })}
      </section>

      <section id="quote" className="container-x grid scroll-mt-28 gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div className="card p-6 md:p-10">
          <h2 className="text-3xl font-extrabold text-navy-900">Request a quote</h2>
          <p className="mt-2 text-slate-500">Products from your enquiry basket are included automatically.</p>
          <div className="mt-8">
            <EnquiryForm defaultMessage={p ? `I'm interested in ${p.name}.` : ""} />
          </div>
        </div>
        <div className="space-y-6">
          <div className="card overflow-hidden">
            <iframe
              title="Expo Packaging location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex gap-3 p-6">
              <MapPin className="mt-0.5 size-5 shrink-0 text-teal" />
              <div>
                <p className="font-bold text-navy-900">Factory &amp; office</p>
                <p className="text-sm text-slate-500">{site.address}</p>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-teal hover:underline"
                >
                  Get directions &rarr;
                </a>
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-navy-900 p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-300">Fastest response</p>
            <p className="mt-2 text-2xl font-extrabold">Prefer WhatsApp?</p>
            <p className="mt-2 text-sm text-white/70">Send product photos, sizes or artwork directly to our sales team.</p>
            <a href={waLink("Hello Expo Packaging, I have a packaging requirement.")} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-[#25D366] text-white hover:bg-[#1ebe5a]">
              <WhatsAppIcon className="size-5" /> Start chat
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
