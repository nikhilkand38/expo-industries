import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.name;

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #031424 0%, #0b3d63 55%, #13b38b 100%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#13b38b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 900 }}>E</div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 2 }}>EXPO PACKAGING</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 900, lineHeight: 1.05 }}>Packaging that protects, prints & performs.</div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#cbd5e1" }}>Courier bags | Zipper pouches | BOPP | Garbage bags | Rolls</div>
        </div>
        <div style={{ fontSize: 26, color: "#5fe3bf" }}>{site.url.replace(/^https?:\/\//, "")}</div>
      </div>
    ),
    size,
  );
}
