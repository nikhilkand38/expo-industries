import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { InstagramFeed } from "@/components/social/SocialProof";
import { getGallery, getProducts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";

export const metadata: Metadata = { title: "Gallery", description: "Products, factory and events at Expo Packaging Industries.", alternates: { canonical: "/gallery" } };

export default async function GalleryPage() {
  const locale = await getLocale();
  const [products, photos] = await Promise.all([getProducts(locale), getGallery(locale)]);
  return (
    <>
      <PageHero eyebrow="Gallery" title="Inside Expo Packaging" text="Our products, our factory floor and the people behind every bag." crumbs={[{ href: "/", label: "Home" }, { label: "Gallery" }]} />
      <section className="container-x py-12 md:py-16">
        <GalleryGrid products={products} photos={photos} />
      </section>
      <InstagramFeed />
    </>
  );
}
