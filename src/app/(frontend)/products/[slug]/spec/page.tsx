import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategories, getProduct } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { site } from "@/lib/site";
import { BagArt } from "@/components/BagArt";
import { PrintButton } from "@/components/catalog/PrintButton";

export const metadata: Metadata = { title: "Specification Sheet", robots: { index: false } };

export default async function SpecSheetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = await getLocale();
  const p = await getProduct(slug, locale);
  if (!p) notFound();
  const cat = (await getCategories(locale)).find((c) => c.slug === p.category);

  const rows: [string, string][] = [
    ["Category", cat?.name ?? "-"],
    ["Material", p.material],
    ["Closure", p.closure],
    ["Printing", p.printing],
    ["Thickness", p.thickness],
    ["Sizes", p.sizes.join(", ")],
    ["Minimum order", p.moq],
    ["Lead time", p.leadTime],
    ["Applications", p.applications.join(", ")],
    ["Country of origin", "India"],
  ];

  return (
    <div className="bg-mist pb-16 pt-28 md:pt-36">
      <div className="container-x mb-6 flex justify-end">
        <PrintButton />
      </div>
      <article className="print-area mx-auto max-w-3xl rounded-3xl bg-white p-10 text-ink shadow-xl print:shadow-none">
        <header className="flex items-start justify-between border-b-4 border-teal pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-teal">Product specification sheet</p>
            <h1 className="mt-2 text-3xl font-extrabold text-navy-900">{p.name}</h1>
            <p className="mt-2 text-sm text-slate-600">{p.short}</p>
          </div>
          <BagArt shape={p.shape} color={p.colors[0]} transparent={p.transparent} printed={p.printed} pod={p.pod} window={p.window} className="h-32 shrink-0" />
        </header>
        <table className="mt-8 w-full text-sm">
          <tbody>
            {rows.map(([k, v], i) => (
              <tr key={k} className={i % 2 ? "bg-slate-50" : ""}>
                <th className="w-48 px-4 py-3 text-left font-semibold text-slate-500">{k}</th>
                <td className="px-4 py-3 font-medium text-navy-900">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8 text-sm leading-relaxed text-slate-600">{p.description}</p>
        <footer className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p className="font-bold text-navy-900">{site.name}</p>
          <p>
            {site.address} | {site.phone} | {site.email} | GSTIN {site.gstin}
          </p>
          <p className="mt-1">{site.url}/products/{p.slug}</p>
        </footer>
      </article>
    </div>
  );
}
