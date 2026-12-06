import { ImageResponse } from "next/og";
import { getProduct } from "@/lib/data";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Product";

export default async function ProductOg({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug, "en");
  const color = p?.colors[0] ?? "#13b38b";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#031424", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64 }}>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 3, color: "#5fe3bf" }}>EXPO PACKAGING</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 60, fontWeight: 900, lineHeight: 1.05 }}>{p?.name ?? "Packaging"}</div>
            <div style={{ fontSize: 26, marginTop: 20, color: "#cbd5e1" }}>{p?.short ?? site.description}</div>
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 22 }}>
            <div style={{ padding: "10px 20px", borderRadius: 999, background: "#13b38b" }}>MOQ {p?.moq ?? "-"}</div>
            <div style={{ padding: "10px 20px", borderRadius: 999, border: "2px solid #ffffff40" }}>{p?.materialTag ?? ""}</div>
          </div>
        </div>
        <div style={{ width: 420, display: "flex", alignItems: "center", justifyContent: "center", background: `radial-gradient(circle, ${color}66, transparent 70%)` }}>
          <div style={{ width: 240, height: 310, borderRadius: 24, background: `linear-gradient(135deg, ${color}, #0b3d63)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 900, boxShadow: "0 40px 80px rgba(0,0,0,.5)" }}>
            EXPO
          </div>
        </div>
      </div>
    ),
    size,
  );
}
