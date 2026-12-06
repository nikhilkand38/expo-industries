import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { JsonLd } from "@/components/JsonLd";
import { getFaqs } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";

export const metadata: Metadata = { title: "Frequently Asked Questions", description: "MOQ, printing, samples, delivery and compliance questions answered.", alternates: { canonical: "/faq" } };

export default async function FaqPage() {
  const faqs = await getFaqs(await getLocale());
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions, answered." text="Everything about MOQ, printing, samples, delivery and compliance." crumbs={[{ href: "/", label: "Home" }, { label: "FAQ" }]} />
      <section className="container-x py-16 md:py-24">
        <FaqExplorer faqs={faqs} />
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
