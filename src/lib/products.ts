export type Shape =
  | "courier"
  | "pouch"
  | "ziplock"
  | "bopp"
  | "poly"
  | "dcut"
  | "garbage"
  | "pvc"
  | "roll"
  | "bubble";

export type Seo = { title?: string; description?: string; image?: string };

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  shape: Shape;
  color: string;
  transparent?: boolean;
  image?: string;
  seo?: Seo;
};

export type PriceMode = "on-request" | "range" | "slabs";

export type Product = {
  slug: string;
  name: string;
  category: string;
  shape: Shape;
  colors: string[];
  transparent?: boolean;
  printed?: boolean;
  pod?: boolean;
  window?: boolean;
  images?: { url: string; alt: string }[];
  video?: string;
  specSheet?: string;
  priceMode?: PriceMode;
  priceUnit?: string;
  priceMin?: number;
  priceMax?: number;
  priceSlabs?: { minQty: number; price: number }[];
  faqs?: { q: string; a: string }[];
  seo?: Seo;
  material: string;
  materialTag: string;
  closure: string;
  closureTag: string;
  printing: string;
  sizes: string[];
  thickness: string;
  moq: string;
  leadTime: string;
  applications: string[];
  badges: ("Bestseller" | "New" | "Eco")[];
  short: string;
  description: string;
};

export const categories: Category[] = [
  { slug: "courier-bags", name: "Courier Bags", blurb: "Tamper-proof, POD & printed mailers for e-commerce.", shape: "courier", color: "#1f6feb" },
  { slug: "zipper-pouches", name: "Zipper & Zip-Lock Pouches", blurb: "Stand-up, slider & press-seal pouches.", shape: "pouch", color: "#13b38b" },
  { slug: "bopp-pp-bags", name: "BOPP & PP Bags", blurb: "Crystal-clear retail & garment packaging.", shape: "bopp", color: "#38bdf8", transparent: true },
  { slug: "poly-bags", name: "LD / HDPE Poly Bags", blurb: "Liner, D-cut & carry bags in every gauge.", shape: "dcut", color: "#f0a030" },
  { slug: "garbage-bags", name: "Garbage Bags", blurb: "Rolls, colour-coded & biodegradable bin bags.", shape: "garbage", color: "#1f2937" },
  { slug: "pvc-pouches", name: "PVC Button Pouches", blurb: "Premium soft-PVC pouches with button closure.", shape: "pvc", color: "#818cf8", transparent: true },
  { slug: "packaging-rolls", name: "Packaging Rolls", blurb: "Stretch film, LD rolls & air-bubble rolls.", shape: "bubble", color: "#7dd3fc", transparent: true },
  { slug: "eco-bags", name: "Eco & Compostable", blurb: "Corn-starch compostable & paper courier bags.", shape: "poly", color: "#22c55e" },
];

const base = {
  moq: "5,000 pcs",
  leadTime: "5 - 7 working days",
};

export const products: Product[] = [
  {
    ...base,
    slug: "tamper-proof-courier-bag",
    name: "Tamper-Proof Courier Bag with POD",
    category: "courier-bags",
    shape: "courier",
    colors: ["#f1f5f9", "#1f2937", "#1f6feb"],
    pod: true,
    printed: true,
    material: "Co-extruded LDPE / HDPE (3-layer)",
    materialTag: "LDPE",
    closure: "Permanent self-seal, tamper-evident",
    closureTag: "Peel & Seal",
    printing: "Plain or custom up to 6 colours",
    sizes: ["8 x 10 in", "10 x 12 in", "12 x 14 in", "12 x 18 in", "14 x 20 in"],
    thickness: "50 - 70 micron",
    applications: ["E-commerce", "Garments", "Documents"],
    badges: ["Bestseller"],
    short: "Opaque, tear-resistant mailer with a POD jacket and tamper-evident seal.",
    description:
      "Our flagship e-commerce mailer. The 3-layer co-extruded film is fully opaque, puncture resistant and waterproof. A permanent hot-melt adhesive leaves visible damage if anyone tries to open it, while the transparent POD jacket keeps invoices safe and visible.",
  },
  {
    ...base,
    slug: "printed-courier-bag",
    name: "Custom Printed Courier Bag",
    category: "courier-bags",
    shape: "courier",
    colors: ["#1f6feb", "#e11d48", "#0f172a"],
    printed: true,
    material: "Co-extruded LDPE / HDPE",
    materialTag: "LDPE",
    closure: "Self-seal adhesive strip",
    closureTag: "Peel & Seal",
    printing: "Flexographic, up to 6 colours",
    sizes: ["10 x 12 in", "12 x 16 in", "12 x 18 in", "16 x 20 in"],
    thickness: "55 - 80 micron",
    applications: ["D2C Brands", "Fashion", "Cosmetics"],
    badges: ["Bestseller"],
    short: "Turn every delivery into a billboard with full-colour branded mailers.",
    description:
      "Branded courier bags printed with sharp flexographic graphics. Choose any Pantone colour, add your logo, social handles and a QR code. Ideal for D2C brands that want an unforgettable unboxing experience.",
  },
  {
    ...base,
    slug: "plain-white-courier-bag",
    name: "Plain White HDPE Courier Bag",
    category: "courier-bags",
    shape: "courier",
    colors: ["#e2e8f0", "#9ca3af"],
    material: "HDPE",
    materialTag: "HDPE",
    closure: "Self-seal adhesive strip",
    closureTag: "Peel & Seal",
    printing: "Plain",
    sizes: ["6 x 8 in", "8 x 10 in", "10 x 12 in", "12 x 16 in"],
    thickness: "40 - 60 micron",
    moq: "10,000 pcs",
    applications: ["Couriers", "Logistics", "Retail"],
    badges: [],
    short: "Economical, strong and lightweight everyday mailer.",
    description:
      "A no-nonsense, cost-effective courier bag made from strong HDPE film. Lightweight to reduce shipping cost, with a clean white surface for labels.",
  },
  {
    ...base,
    slug: "printed-zipper-stand-up-pouch",
    name: "Printed Zipper Stand-Up Pouch",
    category: "zipper-pouches",
    shape: "pouch",
    colors: ["#13b38b", "#f0a030", "#7c3aed", "#e11d48"],
    printed: true,
    material: "Multi-layer laminate (PET / PE)",
    materialTag: "Laminate",
    closure: "Press-to-close zipper with tear notch",
    closureTag: "Zipper",
    printing: "Roto-gravure, up to 9 colours",
    sizes: ["100 g", "250 g", "500 g", "1 kg"],
    thickness: "80 - 120 micron",
    moq: "3,000 pcs",
    applications: ["Food", "Bakery", "Spices", "Pet food"],
    badges: ["Bestseller"],
    short: "Shelf-ready stand-up pouches with resealable zipper and vivid print.",
    description:
      "High-barrier laminated pouches that stand tall on shelves. A resealable zipper keeps contents fresh, while rotogravure printing delivers photographic graphics. Optional matte finish, window and euro-hole.",
  },
  {
    ...base,
    slug: "kraft-window-zipper-pouch",
    name: "Kraft Window Zipper Pouch",
    category: "zipper-pouches",
    shape: "pouch",
    colors: ["#b8865b", "#3f3f46"],
    window: true,
    material: "Kraft paper / PE laminate",
    materialTag: "Laminate",
    closure: "Press-to-close zipper",
    closureTag: "Zipper",
    printing: "Plain or 1 - 2 colour print",
    sizes: ["100 g", "250 g", "500 g"],
    thickness: "100 - 130 micron",
    moq: "2,000 pcs",
    applications: ["Tea & Coffee", "Dry fruits", "Organic foods"],
    badges: ["New"],
    short: "Natural kraft look with a clear window to showcase your product.",
    description:
      "A premium, earthy pouch that lets customers see what is inside. Perfect for organic, gourmet and artisanal food brands.",
  },
  {
    ...base,
    slug: "transparent-zip-lock-pouch",
    name: "Transparent Zip-Lock Pouch",
    category: "zipper-pouches",
    shape: "ziplock",
    colors: ["#cbd5e1"],
    transparent: true,
    material: "Virgin LDPE",
    materialTag: "LDPE",
    closure: "Press-seal zip-lock",
    closureTag: "Zipper",
    printing: "Plain / write-on panel",
    sizes: ["2 x 3 in", "3 x 4 in", "4 x 6 in", "6 x 8 in", "9 x 12 in"],
    thickness: "50 - 200 gauge",
    moq: "10,000 pcs",
    applications: ["Spare parts", "Jewellery", "Pharma", "Stationery"],
    badges: [],
    short: "Crystal-clear reusable zip-lock bags in every size.",
    description:
      "Food-grade virgin LDPE zip-lock pouches with a double-track seal. Reusable, moisture proof and available with a white write-on panel.",
  },
  {
    ...base,
    slug: "ld-milky-slider-zip-bag",
    name: "LD Milky Printed Slider Zip Bag",
    category: "zipper-pouches",
    shape: "ziplock",
    colors: ["#e2e8f0", "#fde68a"],
    printed: true,
    material: "LDPE (milky)",
    materialTag: "LDPE",
    closure: "Slider zipper",
    closureTag: "Slider",
    printing: "1 - 4 colour flexo",
    sizes: ["8 x 10 in", "10 x 12 in", "12 x 14 in"],
    thickness: "80 - 100 micron",
    applications: ["Industrial spare parts", "Garments", "Hardware"],
    badges: [],
    short: "Easy-open slider bags with a premium milky finish.",
    description:
      "Slider zipper bags that open and close with one hand. The milky film gives a premium, semi-opaque look suitable for branded retail packs.",
  },
  {
    ...base,
    slug: "bopp-transparent-bag",
    name: "BOPP Self-Adhesive Transparent Bag",
    category: "bopp-pp-bags",
    shape: "bopp",
    colors: ["#93c5fd"],
    transparent: true,
    material: "BOPP film",
    materialTag: "BOPP",
    closure: "Self-adhesive flap",
    closureTag: "Peel & Seal",
    printing: "Plain or custom print",
    sizes: ["4 x 6 in", "6 x 9 in", "9 x 12 in", "12 x 16 in"],
    thickness: "30 - 50 micron",
    moq: "10,000 pcs",
    applications: ["Garments", "Bakery", "Greeting cards", "Retail"],
    badges: ["Bestseller"],
    short: "Glass-clear, crisp BOPP bags that make products shine.",
    description:
      "BOPP bags offer superior clarity and stiffness for a premium retail look. The resealable adhesive flap protects products from dust and moisture.",
  },
  {
    ...base,
    slug: "bopp-header-bag",
    name: "BOPP Header Bag with Hang Hole",
    category: "bopp-pp-bags",
    shape: "bopp",
    colors: ["#f9a8d4", "#a5f3fc"],
    transparent: true,
    printed: true,
    material: "BOPP film",
    materialTag: "BOPP",
    closure: "Self-adhesive flap",
    closureTag: "Peel & Seal",
    printing: "Printed header, up to 4 colours",
    sizes: ["3 x 5 in", "4 x 6 in", "5 x 7 in"],
    thickness: "35 - 50 micron",
    applications: ["Accessories", "Toys", "Hardware", "Peg displays"],
    badges: ["New"],
    short: "Peg-hook ready retail bags with printed branded header.",
    description:
      "Display-ready bags with a reinforced printed header and euro/round hang hole. Perfect for peg-hook retail displays.",
  },
  {
    ...base,
    slug: "transparent-pp-bag",
    name: "Transparent PP Bag",
    category: "bopp-pp-bags",
    shape: "poly",
    colors: ["#bae6fd"],
    transparent: true,
    material: "Polypropylene (PP)",
    materialTag: "PP",
    closure: "Open mouth",
    closureTag: "None",
    printing: "Plain",
    sizes: ["6 x 8 in", "8 x 10 in", "10 x 14 in", "12 x 18 in"],
    thickness: "40 - 80 micron",
    moq: "50 kg",
    applications: ["Sweets", "Namkeen", "Textiles"],
    badges: [],
    short: "Durable, clear PP bags for food and textiles.",
    description:
      "Strong, glossy PP bags with excellent clarity and heat-seal performance. Food-grade and available in custom sizes.",
  },
  {
    ...base,
    slug: "ld-liner-bag",
    name: "LD Liner Bag",
    category: "poly-bags",
    shape: "poly",
    colors: ["#e2e8f0", "#93c5fd"],
    transparent: true,
    material: "LDPE",
    materialTag: "LDPE",
    closure: "Open mouth",
    closureTag: "None",
    printing: "Plain",
    sizes: ["Custom to carton / drum size"],
    thickness: "50 - 200 micron",
    moq: "100 kg",
    applications: ["Cartons", "Drums", "Chemicals", "Food bulk"],
    badges: [],
    short: "Moisture-proof liners for cartons, drums and sacks.",
    description:
      "Heavy-duty LDPE liners that protect bulk goods against moisture and contamination. Made to fit any carton, drum or bag size.",
  },
  {
    ...base,
    slug: "hm-d-cut-carry-bag",
    name: "Printed HM D-Cut Carry Bag",
    category: "poly-bags",
    shape: "dcut",
    colors: ["#f0a030", "#e11d48", "#f8fafc"],
    printed: true,
    material: "HM-HDPE",
    materialTag: "HDPE",
    closure: "D-cut handle",
    closureTag: "D-Cut",
    printing: "1 - 4 colour flexo",
    sizes: ["10 x 14 in", "12 x 16 in", "14 x 18 in"],
    thickness: "50 - 75 micron (compliant)",
    applications: ["Retail", "Pharmacy", "Exhibitions", "Promotions"],
    badges: [],
    short: "Strong branded carry bags with comfortable D-cut handle.",
    description:
      "Plastic-ban compliant carry bags made from high-molecular HDPE. Great for retail stores and promotional events.",
  },
  {
    ...base,
    slug: "black-poly-bag",
    name: "Black Poly Bag",
    category: "poly-bags",
    shape: "dcut",
    colors: ["#111827"],
    material: "LDPE / HDPE blend",
    materialTag: "LDPE",
    closure: "D-cut handle",
    closureTag: "D-Cut",
    printing: "Plain or 1 colour",
    sizes: ["10 x 12 in", "12 x 16 in", "16 x 20 in"],
    thickness: "50 - 75 micron",
    applications: ["Packaging", "Hardware", "Discreet delivery"],
    badges: [],
    short: "Opaque black bags for discreet, durable packing.",
    description: "Fully opaque black poly bags with D-cut handle. Tough and tear resistant.",
  },
  {
    ...base,
    slug: "garbage-bag-roll",
    name: "Garbage Bag Roll (Colour-Coded)",
    category: "garbage-bags",
    shape: "garbage",
    colors: ["#111827", "#16a34a", "#2563eb", "#eab308", "#dc2626"],
    material: "LDPE / LLDPE",
    materialTag: "LDPE",
    closure: "Star seal, perforated roll",
    closureTag: "None",
    printing: "Plain",
    sizes: ["17 x 19 in", "19 x 21 in", "24 x 32 in", "30 x 37 in"],
    thickness: "Medium & heavy duty",
    moq: "500 rolls",
    applications: ["Homes", "Hotels", "Hospitals (BMW colour code)", "Offices"],
    badges: ["Bestseller"],
    short: "Leak-proof star-sealed bin bags in hospital colour codes.",
    description:
      "Leak-proof star-sealed garbage bags on easy-tear perforated rolls. Available in BMW-compliant colours for hospitals and in heavy-duty grades for industry.",
  },
  {
    ...base,
    slug: "biodegradable-garbage-bag",
    name: "Biodegradable Garbage Bag",
    category: "garbage-bags",
    shape: "garbage",
    colors: ["#16a34a"],
    material: "Compostable bio-polymer",
    materialTag: "Compostable",
    closure: "Star seal",
    closureTag: "None",
    printing: "Plain / certification print",
    sizes: ["17 x 19 in", "19 x 21 in", "24 x 32 in"],
    thickness: "Medium duty",
    moq: "300 rolls",
    applications: ["Wet waste", "Kitchens", "Municipal"],
    badges: ["Eco"],
    short: "Compostable bin bags that break down naturally.",
    description: "Certified compostable garbage bags made from plant-based polymers. Ideal for wet waste segregation.",
  },
  {
    ...base,
    slug: "pvc-button-pouch",
    name: "PVC Button Pouch",
    category: "pvc-pouches",
    shape: "pvc",
    colors: ["#a5b4fc", "#cbd5e1"],
    transparent: true,
    material: "Soft PVC",
    materialTag: "PVC",
    closure: "Snap button",
    closureTag: "Button",
    printing: "Plain or screen print",
    sizes: ["6 x 3 in", "8 x 5 in", "10 x 6 in"],
    thickness: "150 - 300 micron",
    moq: "1,000 pcs",
    applications: ["Cosmetics", "Stationery", "Gifting", "Documents"],
    badges: [],
    short: "Premium reusable pouches with piped edges and snap button.",
    description:
      "Soft, glossy PVC pouches with stitched piping and a snap-button closure. Reusable and perfect for cosmetic kits, gift sets and documents.",
  },
  {
    ...base,
    slug: "pvc-hanger-button-pouch",
    name: "Transparent PVC Hanger Pouch",
    category: "pvc-pouches",
    shape: "pvc",
    colors: ["#f9a8d4", "#a7f3d0"],
    transparent: true,
    printed: true,
    material: "Soft PVC",
    materialTag: "PVC",
    closure: "Button with hanger",
    closureTag: "Button",
    printing: "Screen print",
    sizes: ["6 x 10 in", "8 x 12 in"],
    thickness: "200 - 300 micron",
    moq: "1,000 pcs",
    applications: ["Bedsheets", "Garments", "Retail display"],
    badges: ["New"],
    short: "Display pouches with hanger for premium retail.",
    description: "Transparent PVC pouches with a hanger and button closure for premium textile and garment packaging.",
  },
  {
    ...base,
    slug: "ldpe-stretch-film-roll",
    name: "LLDPE Stretch Film Roll",
    category: "packaging-rolls",
    shape: "roll",
    colors: ["#cbd5e1"],
    transparent: true,
    material: "LLDPE (cast)",
    materialTag: "LDPE",
    closure: "-",
    closureTag: "None",
    printing: "Plain",
    sizes: ["12 in", "18 in", "20 in"],
    thickness: "17 - 25 micron",
    moq: "100 rolls",
    applications: ["Pallet wrapping", "Furniture", "Logistics"],
    badges: ["Bestseller"],
    short: "High-cling stretch wrap for pallets and furniture.",
    description: "High-stretch, high-cling cast LLDPE film for secure pallet and product wrapping. Hand and machine grades.",
  },
  {
    ...base,
    slug: "air-bubble-roll",
    name: "Air Bubble Roll",
    category: "packaging-rolls",
    shape: "bubble",
    colors: ["#e0f2fe", "#fbcfe8"],
    transparent: true,
    material: "LDPE bubble film",
    materialTag: "LDPE",
    closure: "-",
    closureTag: "None",
    printing: "Plain",
    sizes: ["0.5 m x 100 m", "1 m x 100 m", "1.5 m x 100 m"],
    thickness: "Single / double layer, 20 - 70 GSM",
    moq: "50 rolls",
    applications: ["Electronics", "Glassware", "E-commerce", "Furniture"],
    badges: [],
    short: "Cushioning bubble wrap that protects fragile goods.",
    description: "Air bubble rolls with uniform bubbles for superior shock absorption. Also available as bubble pouches.",
  },
  {
    ...base,
    slug: "ld-polythene-roll",
    name: "LD Polythene Roll",
    category: "packaging-rolls",
    shape: "roll",
    colors: ["#94a3b8", "#f97316"],
    material: "LDPE",
    materialTag: "LDPE",
    closure: "-",
    closureTag: "None",
    printing: "Plain",
    sizes: ["1 m", "2 m", "5 m width"],
    thickness: "50 - 250 micron",
    moq: "200 kg",
    applications: ["Construction", "Agriculture", "Covering", "Industrial"],
    badges: [],
    short: "Versatile LDPE sheeting rolls for covering and wrapping.",
    description: "LDPE sheet rolls in multiple widths and gauges for covering, lining and industrial wrapping.",
  },
  {
    ...base,
    slug: "corn-starch-compostable-bag",
    name: "Corn-Starch Compostable Bag",
    category: "eco-bags",
    shape: "poly",
    colors: ["#22c55e", "#bef264"],
    printed: true,
    material: "Corn-starch based compostable polymer",
    materialTag: "Compostable",
    closure: "Open / D-cut",
    closureTag: "D-Cut",
    printing: "1 - 2 colour",
    sizes: ["10 x 12 in", "12 x 16 in", "16 x 20 in"],
    thickness: "As per certification",
    moq: "100 kg",
    applications: ["Retail", "Groceries", "Eco brands"],
    badges: ["Eco"],
    short: "Certified compostable alternative to plastic carry bags.",
    description: "Plant-based compostable bags that look and feel like plastic but return to nature. Great for eco-conscious brands.",
  },
  {
    ...base,
    slug: "paper-courier-bag",
    name: "Paper Courier Bag",
    category: "eco-bags",
    shape: "courier",
    colors: ["#b8865b", "#f5f5f4"],
    printed: true,
    material: "Kraft paper",
    materialTag: "Paper",
    closure: "Self-seal + tear strip",
    closureTag: "Peel & Seal",
    printing: "1 - 3 colour",
    sizes: ["8 x 10 in", "10 x 13 in", "12 x 15 in"],
    thickness: "90 - 120 GSM",
    moq: "3,000 pcs",
    applications: ["D2C brands", "Books", "Apparel"],
    badges: ["Eco", "New"],
    short: "Plastic-free paper mailers with tear strip and return seal.",
    description: "Recyclable kraft paper mailers with a tear strip for easy opening and a second seal for returns.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const productsInCategory = (slug: string) => products.filter((p) => p.category === slug);

// Demo pricing so every price mode is visible until real prices are entered in the CMS.
for (const p of products) {
  if (p.slug === "tamper-proof-courier-bag") Object.assign(p, { priceMode: "slabs", priceUnit: "per piece", priceSlabs: [{ minQty: 5000, price: 3.2 }, { minQty: 20000, price: 2.85 }, { minQty: 50000, price: 2.6 }] });
  else if (p.slug === "garbage-bag-roll") Object.assign(p, { priceMode: "range", priceUnit: "per roll", priceMin: 38, priceMax: 95 });
  else p.priceMode ??= "on-request";
}

export function colourFamily(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (l > 0.88) return "White";
  if (l < 0.16) return "Black";
  if (s < 0.18) return "Grey";
  let h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  if (h < 15 || h >= 345) return "Red";
  if (h < 45) return l < 0.5 ? "Brown" : "Orange";
  if (h < 70) return "Yellow";
  if (h < 170) return "Green";
  if (h < 260) return "Blue";
  if (h < 290) return "Purple";
  return "Pink";
}

export const productColours = (p: Product) => (p.transparent ? ["Transparent"] : [...new Set(p.colors.map(colourFamily))]);

export function thicknessBand(thickness: string) {
  if (/gsm/i.test(thickness)) return "GSM rated";
  const nums = (thickness.match(/\d+(\.\d+)?/g) ?? []).map(Number);
  if (!/micron/i.test(thickness) || !nums.length) return "Custom / other";
  const max = Math.max(...nums);
  return max <= 50 ? "Up to 50 micron" : max <= 100 ? "50 - 100 micron" : "100+ micron";
}

export function facetsOf(list: Product[]) {
  const uniq = (xs: string[]) => [...new Set(xs)].sort();
  return {
    material: uniq(list.map((p) => p.materialTag)),
    closure: uniq(list.map((p) => p.closureTag)),
    application: uniq(list.flatMap((p) => p.applications)).slice(0, 18),
    colour: uniq(list.flatMap(productColours)),
    thickness: uniq(list.map((p) => thicknessBand(p.thickness))),
  };
}

export const facets = facetsOf(products);
