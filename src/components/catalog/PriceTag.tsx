import type { Product } from "@/lib/products";

const inr = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export function PriceTag({ p, className = "", detailed = false }: { p: Product; className?: string; detailed?: boolean }) {
  const unit = p.priceUnit ?? "per piece";

  if (p.priceMode === "range" && p.priceMin != null && p.priceMax != null) {
    return (
      <p className={`text-sm ${className}`}>
        <span className="text-xl font-extrabold text-navy-900">
          {inr(p.priceMin)} - {inr(p.priceMax)}
        </span>{" "}
        <span className="text-slate-500">{unit} (indicative)</span>
      </p>
    );
  }

  if (p.priceMode === "slabs" && p.priceSlabs?.length) {
    const sorted = [...p.priceSlabs].sort((a, b) => a.minQty - b.minQty);
    if (!detailed) {
      return (
        <p className={`text-sm ${className}`}>
          <span className="text-slate-500">From </span>
          <span className="text-xl font-extrabold text-navy-900">{inr(Math.min(...sorted.map((s) => s.price)))}</span>{" "}
          <span className="text-slate-500">{unit}</span>
        </p>
      );
    }
    return (
      <div className={className}>
        <p className="label">Bulk price slabs ({unit}, excl. GST)</p>
        <div className="grid grid-cols-3 gap-2">
          {sorted.map((s) => (
            <div key={s.minQty} className="rounded-2xl border border-slate-200 bg-white p-3 text-center">
              <p className="text-xs text-slate-500">{s.minQty.toLocaleString("en-IN")}+ pcs</p>
              <p className="mt-1 text-lg font-extrabold text-navy-900">{inr(s.price)}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <p className={`text-sm ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 font-semibold text-teal">Factory price on request</span>
    </p>
  );
}
