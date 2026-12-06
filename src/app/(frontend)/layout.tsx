import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { draftMode } from "next/headers";
import { Inter, Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { langAlternates } from "@/lib/seo";
import { ClientBoot } from "@/components/global/ClientBoot";
import { getLocale } from "@/lib/i18n-server";
import { getCategories, getProducts, getSettings } from "@/lib/data";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { EnquiryProvider } from "@/components/enquiry/EnquiryProvider";
import { CompareProvider } from "@/components/catalog/CompareProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { SearchPalette } from "@/components/search/SearchPalette";
import { CookieConsent } from "@/components/global/CookieConsent";
import { Analytics } from "@/components/global/Analytics";
import { ExitIntentPopup } from "@/components/global/ExitIntentPopup";
import { themeInitScript } from "@/components/global/ThemeToggle";
import { Assistant } from "@/components/assistant/Assistant";
import { JsonLd } from "@/components/JsonLd";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["500", "600", "700", "800"] });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap", weight: ["400", "600", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Packaging Material Manufacturer in Delhi`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "packaging material manufacturer in Delhi",
    "courier bag manufacturer",
    "tamper proof courier bags",
    "zip lock pouch manufacturer",
    "BOPP bags supplier",
    "garbage bag manufacturer Delhi",
    "air bubble roll",
    "custom printed pouches",
  ],
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", title: site.name, description: site.description },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  alternates: langAlternates("/"),
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#062a45", width: "device-width", initialScale: 1 };

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const [categories, products, settings] = await Promise.all([getCategories(locale), getProducts(locale), getSettings(locale)]);
  const preview = (await draftMode()).isEnabled;

  return (
    <html lang={locale} className={`${inter.variable} ${jakarta.variable} ${devanagari.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[200] rounded-full bg-teal px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <LocaleProvider locale={locale}>
          <EnquiryProvider>
            <CompareProvider products={products}>
              <SiteHeader categories={categories} announcement={settings.announcement} />
              <main id="main">{children}</main>
              <SiteFooter categories={categories} />
              <FloatingActions />
              <SearchPalette products={products} categories={categories} />
              <ExitIntentPopup popup={settings.popup} />
              <Assistant />
              <CookieConsent />
              <Analytics />
              <Suspense>
                <ClientBoot />
              </Suspense>
              {preview && (
                <div className="fixed left-1/2 top-2 z-[300] -translate-x-1/2 rounded-full bg-amber px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                  Preview mode (drafts visible) -{" "}
                  <a href="/api/exit-preview" className="underline">
                    exit
                  </a>
                </div>
              )}
            </CompareProvider>
          </EnquiryProvider>
        </LocaleProvider>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["Organization", "LocalBusiness"],
                "@id": `${site.url}/#org`,
                name: site.name,
                url: site.url,
                email: site.email,
                telephone: site.phone,
                foundingDate: String(site.established),
                vatID: site.gstin,
                address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: "New Delhi", addressRegion: "Delhi", postalCode: "110020", addressCountry: "IN" },
                openingHours: "Mo-Sa 09:30-19:00",
                areaServed: "IN",
              },
              {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                url: site.url,
                name: site.name,
                publisher: { "@id": `${site.url}/#org` },
                potentialAction: { "@type": "SearchAction", target: `${site.url}/products?q={search_term_string}`, "query-input": "required name=search_term_string" },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
