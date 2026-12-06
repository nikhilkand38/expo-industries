import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SizeWizard } from "@/components/sizing/SizeWizard";
import { getProducts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";

export const metadata: Metadata = {
  title: "Size & Thickness Guide - Which Bag Do I Need?",
  description: "Answer 3 quick questions to find the right courier bag size, pouch size and film thickness for your product.",
  alternates: { canonical: "/size-guide" },
};

const chart = [
  ["6 x 8 in", "Jewellery, accessories, documents"],
  ["8 x 10 in", "Cosmetics, small electronics"],
  ["10 x 12 in", "T-shirts, books"],
  ["12 x 16 in", "Shirts, kurtis, folded garments"],
  ["12 x 18 in", "Shoes (boxed), multiple items"],
  ["14 x 20 in", "Jeans, jackets, bedsheets"],
  ["16 x 20 in", "Hoodies, bulky items"],
  ["20 x 26 in", "Blankets, large orders"],
];

const gauges = [
  ["30 - 50 micron", "BOPP / PP retail bags, light items"],
  ["50 - 60 micron", "Standard courier bags up to 500 g"],
  ["60 - 70 micron", "Courier bags 0.5 - 2 kg"],
  ["70 - 90 micron", "Heavy, sharp or high-value shipments"],
  ["80 - 120 micron", "Laminated food pouches"],
  ["150 - 300 micron", "PVC pouches"],
];

export default async function SizeGuidePage() {
  const products = await getProducts(await getLocale());
  return (
    <>
      <PageHero eyebrow="Size guide" title="Which bag do I need?" text="Answer three quick questions and we'll recommend the right size and thickness - then show you matching products." crumbs={[{ href: "/", label: "Home" }, { label: "Size Guide" }]} />
      <section className="container-x py-12 md:py-16">
        <SizeWizard products={products} />
      </section>
      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h2 text-3xl!">Courier bag size chart</h2>
            <table className="card mt-6 w-full overflow-hidden text-sm">
              <tbody>
                {chart.map(([s, use], i) => (
                  <tr key={s} className={i % 2 ? "bg-mist/60" : ""}>
                    <th className="px-5 py-3 text-left font-bold text-navy-900">{s}</th>
                    <td className="px-5 py-3 text-slate-600">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="h2 text-3xl!">Thickness (micron) explained</h2>
            <p className="mt-3 text-sm text-slate-500">1 micron = 0.001 mm. 1 micron is roughly 4 gauge.</p>
            <table className="card mt-6 w-full overflow-hidden text-sm">
              <tbody>
                {gauges.map(([g, use], i) => (
                  <tr key={g} className={i % 2 ? "bg-mist/60" : ""}>
                    <th className="px-5 py-3 text-left font-bold text-navy-900">{g}</th>
                    <td className="px-5 py-3 text-slate-600">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
