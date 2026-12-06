// Business details. Override any value with NEXT_PUBLIC_* environment variables - no code change needed.
// Each variable is referenced literally so Next.js can inline it into browser code.
const phone = process.env.NEXT_PUBLIC_COMPANY_PHONE || "+91 90000 00000";

export const site = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME || "Expo Packaging Industries",
  shortName: "Expo Packaging",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.expopackaging.in",
  description:
    "Expo Packaging Industries manufactures courier bags, zipper pouches, BOPP & PP bags, LD/HDPE poly bags, garbage bags, PVC pouches and packaging rolls in Delhi. Custom printing, bulk pricing and pan-India delivery.",
  phone,
  phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`,
  whatsapp: process.env.NEXT_PUBLIC_COMPANY_WHATSAPP || "919000000000",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "sales@expopackaging.in",
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "Okhla Industrial Area, New Delhi - 110020, India",
  mapQuery: process.env.NEXT_PUBLIC_COMPANY_MAP_QUERY || "Okhla Industrial Area Phase 2, New Delhi",
  gstin: process.env.NEXT_PUBLIC_COMPANY_GSTIN || "07XXXXXXXXXX1ZX",
  hours: process.env.NEXT_PUBLIC_COMPANY_HOURS || "Mon - Sat, 9:30 AM - 7:00 PM",
  established: Number(process.env.NEXT_PUBLIC_COMPANY_ESTABLISHED || "2010"),
  social: {
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "https://www.instagram.com/",
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "https://www.facebook.com/",
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://www.linkedin.com/",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "https://www.youtube.com/",
  },
  factoryTourVideo: process.env.NEXT_PUBLIC_FACTORY_TOUR_YOUTUBE_ID || "",
  // TODO(client): replace with real figures.
  stats: [
    { value: 15, suffix: "+", label: "Years of expertise" },
    { value: 120, suffix: "+", label: "Product variants" },
    { value: 1500, suffix: "+", label: "B2B clients served" },
    { value: 300, suffix: " T", label: "Monthly capacity" },
  ],
};

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
