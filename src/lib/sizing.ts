export type Need = "ship" | "food" | "retail" | "waste" | "protect";
export type Recommendation = { size: string; thickness: string; categories: string[]; tip: string };

const courierSizes: [number, number][] = [
  [6, 8],
  [8, 10],
  [10, 12],
  [10, 14],
  [12, 16],
  [12, 18],
  [14, 20],
  [16, 20],
  [20, 26],
];

const CM_PER_INCH = 2.54;

/** Flat bag needs: width >= item width + height, length >= item length + height + flap allowance. */
export function recommendFlatSize(lengthCm: number, widthCm: number, heightCm: number) {
  const needW = (widthCm + heightCm + 2) / CM_PER_INCH;
  const needL = (lengthCm + heightCm + 5) / CM_PER_INCH;
  const fit = courierSizes.find(([w, l]) => w >= needW && l >= needL);
  return fit ? `${fit[0]} x ${fit[1]} in` : `Custom ~${Math.ceil(needW)} x ${Math.ceil(needL)} in`;
}

export function recommendThickness(weightKg: number, sharp: boolean) {
  if (weightKg > 2 || sharp) return "70 - 90 micron";
  if (weightKg > 0.5) return "60 - 70 micron";
  return "50 - 60 micron";
}

export function recommend(need: Need, l: number, w: number, h: number, weightKg: number, sharp: boolean): Recommendation {
  const size = recommendFlatSize(l, w, h);
  const thickness = recommendThickness(weightKg, sharp);
  switch (need) {
    case "ship":
      return { size, thickness, categories: ["courier-bags", "packaging-rolls"], tip: sharp ? "Add an inner bubble wrap layer for fragile or sharp items." : "Choose tamper-proof with POD jacket for high-value orders." };
    case "food":
      return { size: weightKg <= 0.1 ? "100 g pouch" : weightKg <= 0.25 ? "250 g pouch" : weightKg <= 0.5 ? "500 g pouch" : "1 kg pouch", thickness: "80 - 120 micron laminate", categories: ["zipper-pouches", "bopp-pp-bags"], tip: "Laminated stand-up pouches give the best freshness and shelf appeal." };
    case "retail":
      return { size, thickness: "30 - 50 micron", categories: ["bopp-pp-bags", "pvc-pouches", "poly-bags"], tip: "BOPP gives glass-like clarity; PVC pouches feel premium and reusable." };
    case "waste":
      return { size: weightKg > 5 ? "30 x 37 in" : weightKg > 2 ? "24 x 32 in" : "19 x 21 in", thickness: weightKg > 5 ? "Heavy duty" : "Medium duty", categories: ["garbage-bags"], tip: "Use BMW colour codes in healthcare; compostable bags for wet waste." };
    case "protect":
      return { size: "Roll - choose width", thickness: "Double-layer bubble / 20-25 micron stretch", categories: ["packaging-rolls", "poly-bags"], tip: "Bubble rolls for cushioning, stretch film for pallet stability, liners for moisture." };
  }
}
