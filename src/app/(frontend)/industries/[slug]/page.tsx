import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, CircleCheck, Quote } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { ProductCard } from "@/components/ProductCard";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { findRedirect, getIndustries, getProducts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { industries as staticIndustries } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return staticIndustries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const ind = (await getIndustries(await getLocale())).find((i) => i.slug === slug);
  if (!ind) return {};
  return { title: ind.seo?.title ?? `Packaging for ${ind.name}`, description: ind.seo?.description ?? ind.intro, alternates: { canonical: `/industries/${slug}` } };
}

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const locale = await getLocale();
  const [industries, products] = await Promise.all([getIndustries(locale), getProducts(locale)]);
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) {
    const to = await findRedirect(`/industries/${slug}`);
    if (to) permanentRedirect(to);
    notFound();
  }
  const recommended = ind.products.map((s) => products.find((p) => p.slug === s)).filter((p) => !!p);

  return (
    <>
      <PageHero eyebrow="Industry solutions" title={`Packaging for ${ind.name}`} text={ind.intro} crumbs={[{ href: "/", label: "Home" }, { href: "/industries", label: "Industries" }, { label: ind.name }]} />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Challenges we solve</span>
            <h2 className="h2">What keeps {ind.name.toLowerCase()} businesses up at night</h2>
            <ul className="mt-8 space-y-4">
              {ind.challenges.map((c) => (
                <li key={c} className="card flex items-center gap-4 p-5">
                  <CircleCheck className="size-6 shrink-0 text-teal" />
                  <span className="font-semibold text-navy-900">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <figure className="relative h-full overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-white md:p-12">
              <div className="grid-bg absolute inset-0" />
              <Quote className="relative size-10 text-teal-300" />
              <p className="relative mt-4 text-xs font-bold uppercase tracking-widest text-teal-300">Case study</p>
              <blockquote className="relative mt-3 text-xl font-semibold leading-relaxed md:text-2xl">{ind.caseStudy}</blockquote>
              <Link href="/contact#quote" className="btn btn-primary relative mt-8">
                Get a similar result <ArrowRight className="size-4" />
              </Link>
            </figure>
          </Reveal>
        </div>
      </section>

      {recommended.length > 0 && (
        <section className="section bg-white">
          <div className="container-x">
            <span className="eyebrow">Recommended</span>
            <h2 className="h2">Best products for {ind.name}</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recommended.map((p) => (
                <ProductCard key={p!.slug} p={p!} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-x max-w-3xl">
          <div className="card p-6 md:p-10">
            <h2 className="text-2xl font-extrabold text-navy-900">Talk to a {ind.name} packaging expert</h2>
            <div className="mt-6">
              <EnquiryForm compact type="callback" submitLabel="Request a callback" defaultMessage={`I need packaging for ${ind.name}.`} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
