import Link from "next/link";
import { ArrowRight, ArrowUpRight, Leaf, Quote, Star } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { ProcessScroll } from "@/components/home/ProcessScroll";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { Counter, Reveal } from "@/components/motion";
import { ProductCard } from "@/components/ProductCard";
import { BagArt } from "@/components/BagArt";
import { Icon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { usps } from "@/lib/content";
import { getCategories, getFaqs, getIndustries, getProducts, getTestimonials } from "@/lib/data";
import { getLocale, getT } from "@/lib/i18n-server";
import { site } from "@/lib/site";

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getT();
  const [categories, products, industries, testimonials, faqs] = await Promise.all([
    getCategories(locale),
    getProducts(locale),
    getIndustries(locale),
    getTestimonials(locale),
    getFaqs(locale),
  ]);
  const productsInCategory = (slug: string) => products.filter((p) => p.category === slug);
  const featured = products.filter((p) => p.badges.includes("Bestseller")).slice(0, 4);

  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="relative z-10 bg-navy-950 pb-16">
        <div className="container-x">
          <div className="glass grid grid-cols-2 divide-white/10 rounded-3xl text-white md:grid-cols-4 md:divide-x">
            {site.stats.map((s) => (
              <div key={s.label} className="p-6 text-center md:p-8">
                <p className="font-display text-3xl font-extrabold text-white md:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/60 md:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-slate-200 bg-white py-5" aria-hidden>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-xl font-bold text-slate-300 md:text-2xl">
          {[...Array(2)].flatMap((_, k) =>
            ["Courier Bags", "Zipper Pouches", "BOPP Bags", "Garbage Bags", "PVC Pouches", "Stretch Film", "Bubble Rolls", "Compostable Bags", "Custom Printing"].map((t) => (
              <span key={`${k}-${t}`} className="flex items-center gap-12">
                {t} <span className="size-2 rounded-full bg-teal" />
              </span>
            )),
          )}
        </div>
      </div>

      {/* Categories bento */}
      <section className="section">
        <div className="container-x">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">{t("home.range")}</span>
              <h2 className="h2">{t("home.rangeTitle")}</h2>
            </div>
            <Link href="/products" className="btn btn-outline">
              {t("cta.viewAll")} <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[250px]">
            {categories.map((c, i) => {
              const big = i === 0 || i === 5;
              return (
                <Reveal key={c.slug} delay={i * 0.05} className={big ? "col-span-2 row-span-2" : ""}>
                  <Link
                    href={`/products?cat=${c.slug}`}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white p-5 transition duration-500 hover:-translate-y-1 hover:shadow-2xl md:p-7"
                  >
                    <div
                      className="absolute -right-10 -top-10 size-48 rounded-full opacity-20 blur-2xl transition duration-700 group-hover:scale-150 group-hover:opacity-40"
                      style={{ background: c.color }}
                    />
                    <div className="relative flex items-start justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-400">{productsInCategory(c.slug).length} products</p>
                        <h3 className={`mt-1 font-extrabold text-navy-900 ${big ? "text-2xl md:text-3xl" : "text-base md:text-lg"}`}>{c.name}</h3>
                        {big && <p className="mt-2 max-w-xs text-sm text-slate-500">{c.blurb}</p>}
                      </div>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-navy transition group-hover:rotate-45 group-hover:bg-teal group-hover:text-white">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                    <BagArt
                      shape={c.shape}
                      color={c.color}
                      transparent={c.transparent}
                      printed
                      className={`relative self-end transition duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110 ${big ? "h-56 md:h-72" : "h-24 md:h-32"}`}
                    />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="text-center">
            <span className="eyebrow">{t("home.bestsellers")}</span>
            <h2 className="h2">Loved by 1,500+ businesses</h2>
            <p className="lead mx-auto">Our most-ordered packaging - add them to your enquiry basket and get one consolidated quote.</p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="section relative overflow-hidden">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="eyebrow">{t("home.why")}</span>
            <h2 className="h2">Engineered for performance. Priced for growth.</h2>
            <p className="lead">
              From a 1,000-piece trial order to 50 tonnes a month, we combine in-house manufacturing, strict quality control and responsive
              service so your packaging is never a bottleneck.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-dark">
                Our story <ArrowRight className="size-4" />
              </Link>
              <Link href="/contact#quote" className="btn btn-outline">
                Request a sample
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {usps.map((u, i) => (
              <Reveal key={u.title} delay={i * 0.06}>
                <div className="card group h-full p-6 transition duration-500 hover:-translate-y-1 hover:border-teal/40">
                  <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-teal/15 to-navy/10 text-teal transition duration-500 group-hover:scale-110 group-hover:bg-teal group-hover:text-white">
                    <Icon name={u.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{u.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{u.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessScroll />

      {/* Industries */}
      <section id="industries" className="section scroll-mt-20 bg-white">
        <div className="container-x">
          <Reveal className="text-center">
            <span className="eyebrow">{t("home.industries")}</span>
            <h2 className="h2">Packaging tailored to your industry</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={i * 0.04}>
                <Link href={`/industries/${ind.slug}`} className="group relative block h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-mist p-6 transition duration-500 hover:bg-navy-900">
                  <Icon name={ind.icon} className="size-8 text-teal transition duration-500 group-hover:scale-110 group-hover:text-teal-300" />
                  <h3 className="mt-6 font-bold text-navy-900 transition group-hover:text-white">{ind.name}</h3>
                  <p className="mt-1 text-xs text-slate-500 transition group-hover:text-white/60">{ind.summary}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Custom printing CTA */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <BeforeAfter />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Custom printing</span>
            <h2 className="h2">Make every parcel unforgettable.</h2>
            <p className="lead">
              Drag the slider to see the difference branding makes. Upload your logo in our live configurator, choose bag type, size and colour,
              and receive a digital proof within 24 hours.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {["Up to 9-colour rotogravure & 6-colour flexo", "Pantone-matched brand colours", "Free design assistance & digital proof", "MOQ from 3,000 pieces"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-5 place-items-center rounded-full bg-teal text-[10px] text-white">&#10003;</span> {t}
                </li>
              ))}
            </ul>
            <Link href="/custom-printing" className="btn btn-primary btn-shine mt-8">
              Design your bag <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Sustainability */}
      <section className="px-4 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-700 via-emerald-600 to-teal p-8 text-white md:p-14">
          <div className="absolute -right-20 -top-20 size-80 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                <Leaf className="size-3.5" /> Eco range
              </span>
              <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">Greener packaging, same strength.</h2>
              <p className="mt-4 max-w-xl text-white/80">
                Certified compostable corn-starch bags, paper courier bags and recyclable mono-material films - all plastic-ban compliant.
              </p>
              <Link href="/products?cat=eco-bags" className="btn mt-8 bg-white text-green-800 hover:bg-green-50">
                Explore eco packaging <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="flex justify-center gap-4">
              <BagArt shape="poly" color="#bef264" printed label="ECO" className="h-48 -rotate-6 drop-shadow-2xl md:h-64" />
              <BagArt shape="courier" color="#b8865b" printed className="h-48 rotate-6 drop-shadow-2xl md:h-64" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Testimonials */}
      <section className="section overflow-hidden">
        <Reveal className="container-x text-center">
          <span className="eyebrow">Testimonials</span>
          <h2 className="h2">Trusted by brands across India</h2>
        </Reveal>
        <div className="group mt-12 flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials].map((t, i) => (
            <figure key={i} className="card w-[320px] shrink-0 p-7 md:w-[400px]">
              <Quote className="size-8 text-teal/30" />
              <div className="mt-3 flex gap-0.5 text-amber">
                {[...Array(t.rating)].map((_, s) => (
                  <Star key={s} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-slate-600">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-linear-to-br from-teal to-navy text-sm font-bold text-white">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <span>
                  <span className="block text-sm font-bold text-navy-900">{t.name}</span>
                  <span className="block text-xs text-slate-500">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ + Enquiry */}
      <section id="faq" className="section scroll-mt-20 bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">{t("home.faq")}</span>
            <h2 className="h2">Questions, answered.</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-slate-200 bg-mist/60 p-5 open:bg-white open:shadow-lg [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
                    {f.q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-teal transition group-open:rotate-45 group-open:bg-teal group-open:text-white">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card sticky top-28 p-6 md:p-8">
              <h3 className="text-2xl font-extrabold text-navy-900">Get the best price in 60 minutes</h3>
              <p className="mt-2 text-sm text-slate-500">Share your requirement and our packaging expert will call you back.</p>
              <div className="mt-6">
                <EnquiryForm compact />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
