export const usps = [
  { icon: "ShieldCheck", title: "Quality Assured", text: "Every batch is tested for gauge, seal strength and print adhesion before dispatch." },
  { icon: "Palette", title: "Fully Customisable", text: "Any size, thickness, colour and up to 9-colour printing for your brand." },
  { icon: "Factory", title: "In-house Manufacturing", text: "Extrusion, printing, cutting and sealing under one roof for consistent supply." },
  { icon: "Timer", title: "Fast Turnaround", text: "Stock items ship in 24-48 hours, custom orders in as little as 5-7 days." },
  { icon: "IndianRupee", title: "Factory-direct Pricing", text: "No middlemen. Bulk slabs and transparent pricing for repeat buyers." },
  { icon: "Truck", title: "Pan-India Delivery", text: "Reliable logistics partners deliver to every state across India." },
] as const;

export const processSteps = [
  { no: "01", title: "Raw Material", text: "Virgin-grade LDPE, HDPE, PP & BOPP granules sourced from certified suppliers." },
  { no: "02", title: "Film Extrusion", text: "Multi-layer blown-film extrusion gives exact gauge, strength and opacity." },
  { no: "03", title: "Precision Printing", text: "Flexo & rotogravure presses reproduce your brand colours with pin-sharp detail." },
  { no: "04", title: "Cutting & Sealing", text: "Automated machines cut, seal, add zippers, adhesive strips and POD jackets." },
  { no: "05", title: "Quality Check", text: "Seal strength, leak, thickness and print tests on every production lot." },
  { no: "06", title: "Packing & Dispatch", text: "Counted, cartoned and shipped pan-India with tracking." },
] as const;

import type { Seo } from "./products";

export type Industry = {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  intro: string;
  challenges: string[];
  products: string[];
  caseStudy: string;
  seo?: Seo;
};

export const industries: Industry[] = [
  {
    slug: "ecommerce",
    name: "E-commerce & D2C",
    icon: "ShoppingBag",
    summary: "Courier bags, POD bags, bubble rolls",
    intro: "Every parcel is your brand's first physical touchpoint. We help online sellers ship safer, lighter and better-looking parcels.",
    challenges: ["Pilferage and tampering in transit", "Rising courier weight charges", "Plain parcels that look generic", "Returns that need a second seal"],
    products: ["tamper-proof-courier-bag", "printed-courier-bag", "paper-courier-bag", "air-bubble-roll"],
    caseStudy: "A Delhi fashion brand switched to our 55-micron printed POD mailers and cut packaging weight by 18% while reducing tamper complaints to near zero.",
  },
  {
    slug: "food-bakery",
    name: "Food & Bakery",
    icon: "Croissant",
    summary: "Zipper pouches, BOPP bags, PP bags",
    intro: "Food-grade films and resealable pouches that keep products fresh and look stunning on the shelf.",
    challenges: ["Short shelf life from moisture and air", "Packaging that doesn't stand out on shelves", "Food-safety compliance", "Small trial MOQs for new SKUs"],
    products: ["printed-zipper-stand-up-pouch", "kraft-window-zipper-pouch", "bopp-transparent-bag", "transparent-pp-bag"],
    caseStudy: "An artisan bakery moved to our laminated stand-up pouches and extended cookie shelf life from 10 days to 6 weeks.",
  },
  {
    slug: "pharma-healthcare",
    name: "Pharma & Healthcare",
    icon: "Pill",
    summary: "Zip-lock pouches, BMW garbage bags",
    intro: "Clean, consistent and compliant packaging for pharmacies, labs and hospitals.",
    challenges: ["Bio-medical waste colour-coding rules", "Contamination-free storage", "Clear labelling for dispensing", "Reliable monthly supply"],
    products: ["transparent-zip-lock-pouch", "garbage-bag-roll", "ld-liner-bag"],
    caseStudy: "A 300-bed hospital receives BMW-compliant colour-coded garbage bags from us on a fixed monthly schedule.",
  },
  {
    slug: "garments-textiles",
    name: "Garments & Textiles",
    icon: "Shirt",
    summary: "BOPP, PVC pouches, printed courier bags",
    intro: "Crystal-clear and premium packaging that protects fabric and elevates presentation.",
    challenges: ["Dust and moisture on stored garments", "Premium look for gifting", "Peg-hook retail display", "Brand visibility in shipping"],
    products: ["bopp-transparent-bag", "pvc-hanger-button-pouch", "printed-courier-bag", "bopp-header-bag"],
    caseStudy: "A bedsheet manufacturer upgraded to our PVC hanger pouches and increased retail sell-through in premium stores.",
  },
  {
    slug: "electronics",
    name: "Electronics",
    icon: "Cpu",
    summary: "Bubble rolls, zip bags, stretch film",
    intro: "Cushioning and protective films that keep sensitive devices safe from shock and static.",
    challenges: ["Breakage in transit", "Small parts going missing", "Dust and moisture", "Pallet stability"],
    products: ["air-bubble-roll", "transparent-zip-lock-pouch", "ldpe-stretch-film-roll"],
    caseStudy: "An electronics distributor reduced transit damage claims by 40% after switching to double-layer bubble rolls.",
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    icon: "Sprout",
    summary: "LD rolls, liner bags, seed pouches",
    intro: "Durable films and pouches for seeds, fertilisers and farm covering.",
    challenges: ["UV and weather exposure", "Moisture-sensitive seeds", "Bulk storage", "Cost per square metre"],
    products: ["ld-polythene-roll", "ld-liner-bag", "transparent-zip-lock-pouch"],
    caseStudy: "A seed company uses our printed zip pouches for 50 g retail packs across five states.",
  },
  {
    slug: "hotels-hospitals",
    name: "Hotels & Hospitals",
    icon: "Hotel",
    summary: "Garbage bags, laundry bags",
    intro: "Hygienic, leak-proof bags for housekeeping, laundry and waste management.",
    challenges: ["Leaks and tears", "Waste segregation", "High daily volumes", "Eco commitments"],
    products: ["garbage-bag-roll", "biodegradable-garbage-bag", "ld-liner-bag"],
    caseStudy: "A hotel chain moved to our compostable bin bags for wet waste across 12 properties.",
  },
  {
    slug: "industrial",
    name: "Industrial",
    icon: "Cog",
    summary: "Liner bags, stretch film, LD sheets",
    intro: "Heavy-duty films for factories, warehouses and logistics.",
    challenges: ["Moisture damage to bulk goods", "Unstable pallets", "Custom drum and carton sizes", "Consistent gauge"],
    products: ["ld-liner-bag", "ldpe-stretch-film-roll", "ld-polythene-roll", "black-poly-bag"],
    caseStudy: "A chemicals manufacturer sources custom 200-micron drum liners from us every month.",
  },
];

export type Post = { slug: string; title: string; excerpt: string; category: string; author: string; publishedAt: string; body: string[]; seo?: Seo };

export const posts: Post[] = [
  {
    slug: "how-to-choose-courier-bag-size",
    title: "How to choose the right courier bag size (with chart)",
    excerpt: "Stop paying for air. A simple method to pick the perfect mailer size for every product you ship.",
    category: "Guides",
    author: "Expo Packaging Team",
    publishedAt: "2026-10-12",
    body: [
      "Choosing the right courier bag size reduces shipping cost, prevents damage and makes your parcel look professional. The rule of thumb is simple: measure the folded product and add 1.5 inches to the width and 2.5 inches to the length to allow for the flap and sealing.",
      "For apparel, a 12 x 16 inch bag fits most folded T-shirts and shirts, while 14 x 20 inch suits jeans and jackets. Accessories and cosmetics usually fit 8 x 10 or 10 x 12 inch bags.",
      "Thickness matters as much as size. 50-60 micron is ideal for light apparel; choose 70 micron or more for heavy or sharp-edged products. Tamper-proof adhesive and a POD jacket add security for high-value orders.",
      "Still unsure? Send us your product dimensions on WhatsApp and we will recommend the right size and thickness - free.",
    ],
  },
  {
    slug: "plastic-ban-micron-rules-explained",
    title: "Plastic-ban micron rules explained for businesses",
    excerpt: "What the Plastic Waste Management Rules mean for carry bags, mailers and pouches - in plain language.",
    category: "Compliance",
    author: "Expo Packaging Team",
    publishedAt: "2026-09-02",
    body: [
      "India's Plastic Waste Management Rules set minimum thickness limits for plastic carry bags and ban several single-use items. Packaging used for products (like courier bags and pouches) is treated differently from carry bags given to customers.",
      "Carry bags must meet the prescribed minimum thickness, and brand owners may have Extended Producer Responsibility (EPR) obligations for the plastic packaging they put on the market.",
      "All Expo carry bags are manufactured above the minimum thickness, and we offer certified compostable and paper alternatives where plastic is not permitted. Always check the latest notification for your state.",
    ],
  },
  {
    slug: "stand-up-pouch-vs-flat-pouch",
    title: "Stand-up pouch vs flat pouch: which is right for your food brand?",
    excerpt: "Shelf presence, barrier, cost and filling - a side-by-side comparison to help you decide.",
    category: "Food packaging",
    author: "Expo Packaging Team",
    publishedAt: "2026-08-18",
    body: [
      "Stand-up pouches have a bottom gusset that lets them stand on shelves like a box, giving your brand a full billboard. Flat pouches are simpler, cheaper and ideal for smaller quantities or products sold on pegs.",
      "For products that need freshness - snacks, coffee, spices - a laminated stand-up pouch with a zipper offers the best barrier and resealability. For dry goods with a short shelf life, a flat BOPP or PP pouch can cut cost significantly.",
      "We can make both with up to 9-colour printing, windows, tear notches and euro holes. Ask us for samples of each to compare in hand.",
    ],
  },
];

export const certifications = [
  { name: "ISO 9001:2015", body: "Quality Management System", note: "Certificate copy available on request" },
  { name: "MSME / Udyam", body: "Government of India registration", note: "Registered manufacturer" },
  { name: "GST Registered", body: "Goods & Services Tax", note: "Valid GSTIN shown in footer" },
  { name: "Food-grade materials", body: "Virgin resin with supplier COA", note: "For food-contact pouches" },
  { name: "EPR registration", body: "Plastic Waste Management Rules", note: "Compliance support for brand owners" },
  { name: "Compostable certification", body: "For corn-starch range", note: "Certificate shared with every order" },
];

export const qcTests = [
  ["Gauge / thickness", "Micrometer checks across the web width every roll"],
  ["Seal strength", "Peel and burst tests on side and bottom seals"],
  ["Dart impact", "Puncture resistance for courier and garbage bags"],
  ["Print adhesion", "Tape test and rub test on every printed lot"],
  ["Leak test", "Water fill test for garbage bags and liners"],
  ["Dimensional check", "Size, flap and zipper position against approved sample"],
] as const;

// TODO(client): replace founder, team, machinery and capacity with real details and photos.
export const founder = {
  name: "Founder Name",
  title: "Founder & Managing Director",
  message:
    "When we started Expo Packaging, our promise was simple: packaging that our customers never have to worry about. Every bag that leaves our factory carries that promise - consistent quality, honest pricing and on-time delivery. Thank you for trusting us with your brand.",
};

export const team = [
  { name: "Operations Head", role: "Production & planning" },
  { name: "Quality Manager", role: "QC lab & compliance" },
  { name: "Design Lead", role: "Artwork & print proofs" },
  { name: "Sales Manager", role: "Key accounts & exports" },
];

export const machines = [
  { name: "Multi-layer blown film extruders", count: "4 lines", detail: "3-layer co-extrusion, 20 - 250 micron" },
  { name: "Flexographic printing presses", count: "3 presses", detail: "Up to 6 colours, 1,200 mm width" },
  { name: "Rotogravure press", count: "1 press", detail: "Up to 9 colours for laminates" },
  { name: "Bag & pouch making machines", count: "12 machines", detail: "Courier, zipper, D-cut, side-seal" },
  { name: "Garbage bag roll lines", count: "2 lines", detail: "Star-seal, perforated rolls" },
  { name: "Lamination & slitting", count: "2 machines", detail: "PET/PE and kraft laminates" },
  { name: "QC laboratory", count: "In-house", detail: "Gauge, dart impact, seal & print tests" },
  { name: "Warehouse", count: "25,000 sq ft", detail: "Ready stock for 24-48 h dispatch" },
];

export const cities = [
  { slug: "delhi", name: "Delhi", note: "Same-day dispatch from our Okhla factory across Delhi." },
  { slug: "noida", name: "Noida", note: "Next-day delivery to Noida and Greater Noida industrial sectors." },
  { slug: "gurugram", name: "Gurugram", note: "Regular deliveries to Gurugram warehouses and D2C brands." },
  { slug: "faridabad", name: "Faridabad", note: "Bulk supply to Faridabad manufacturing units." },
  { slug: "ghaziabad", name: "Ghaziabad", note: "Fast delivery to Ghaziabad and Sahibabad industrial areas." },
];

// Sample testimonials - replace with genuine, approved client reviews.
export const testimonials = [
  { name: "Rohit Mehra", role: "Founder, D2C apparel brand", text: "Our printed courier bags get compliments from customers on Instagram. Colours are spot on and delivery was faster than promised." },
  { name: "Anjali Verma", role: "Owner, artisan bakery", text: "The stand-up zipper pouches keep our cookies fresh for weeks. The team helped us choose the right film and size." },
  { name: "Sandeep Gupta", role: "Procurement, logistics company", text: "Consistent thickness and strong seals in every lot. Expo has become our single source for courier bags and stretch film." },
  { name: "Farah Khan", role: "Hospital administrator", text: "Colour-coded garbage bags exactly as per BMW rules, delivered on schedule every month. Very reliable partner." },
  { name: "Vikas Jain", role: "Wholesale distributor", text: "Competitive bulk pricing and they never compromise on quality. WhatsApp ordering makes repeat orders effortless." },
] as const;

export const faqs = [
  { q: "What is your minimum order quantity (MOQ)?", a: "MOQ depends on the product - typically 1,000 to 10,000 pieces for bags and pouches, and lower for stock sizes. Custom printed orders usually start at 3,000 - 5,000 pieces." },
  { q: "Can you print my logo and brand colours?", a: "Yes. We offer flexographic printing up to 6 colours and rotogravure up to 9 colours. Share your artwork (AI, PDF or high-res PNG) and we will send a digital proof before production." },
  { q: "Do you provide samples?", a: "Yes, stock samples are available on request. Custom printed samples can be produced against a nominal charge that is adjusted in your first order." },
  { q: "Are your bags compliant with plastic-ban rules?", a: "All our carry bags meet the minimum thickness requirements under the Plastic Waste Management Rules, and we also offer certified compostable and paper alternatives." },
  { q: "How long does delivery take?", a: "Stock items ship within 24 - 48 hours. Custom orders take 5 - 10 working days depending on quantity and printing. We deliver across India." },
  { q: "How do I get a price quote?", a: "Add products to your Enquiry Basket and submit, click any 'Get Best Price' button, or simply message us on WhatsApp. We usually reply within an hour during business hours." },
] as const;
