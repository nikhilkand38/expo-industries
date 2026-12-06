import type { Metadata } from "next";
import { Quote, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { ReviewForm } from "@/components/clients/ReviewForm";
import { GoogleReviews } from "@/components/social/SocialProof";
import { JsonLd } from "@/components/JsonLd";
import { getTestimonials } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Clients & Reviews", description: "What our customers say about Expo Packaging Industries.", alternates: { canonical: "/clients" } };

// TODO(client): replace with real client names/logos (with permission).
const clients = ["ShopKart", "UrbanThreads", "Daily Bake Co.", "MediPlus", "FreshFarm", "TechNest", "HomeEase", "Spice Route", "CityCare Hospital", "PackRight Logistics"];

export default async function ClientsPage() {
  const reviews = await getTestimonials(await getLocale());
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 5;

  return (
    <>
      <PageHero eyebrow="Clients" title="Trusted by brands across India" text={`Rated ${avg.toFixed(1)}/5 by ${reviews.length}+ verified business customers.`} crumbs={[{ href: "/", label: "Home" }, { label: "Clients & Reviews" }]} />

      <section className="border-b border-slate-200 bg-white py-10">
        <div className="container-x grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((c) => (
            <div key={c} className="grid h-16 place-items-center rounded-2xl border border-slate-100 font-display text-sm font-extrabold tracking-wide text-slate-400 grayscale transition hover:text-navy">
              {c}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x columns-1 gap-6 md:columns-2 lg:columns-3">
          {reviews.map((r, i) => (
            <Reveal key={`${r.name}-${i}`} delay={(i % 3) * 0.05} className="mb-6 break-inside-avoid">
              <figure className="card p-7">
                <Quote className="size-8 text-teal/30" />
                <div className="mt-3 flex gap-0.5 text-amber">
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-600">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm font-bold text-navy-900">
                  {r.name} <span className="block text-xs font-normal text-slate-500">{r.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <GoogleReviews />

      <section id="review" className="section scroll-mt-28 bg-white">
        <div className="container-x max-w-2xl">
          <h2 className="h2 text-center">Worked with us? Leave a review</h2>
          <div className="card mt-10 p-6 md:p-10">
            <ReviewForm />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${site.url}/#org`,
          aggregateRating: { "@type": "AggregateRating", ratingValue: avg.toFixed(1), reviewCount: reviews.length },
          review: reviews.slice(0, 10).map((r) => ({ "@type": "Review", author: { "@type": "Person", name: r.name }, reviewBody: r.text, reviewRating: { "@type": "Rating", ratingValue: r.rating } })),
        }}
      />
    </>
  );
}
