import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { BlogList } from "@/components/blog/BlogList";
import { getPosts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";

export const metadata: Metadata = {
  title: "Blog & Knowledge Hub",
  description: "Packaging guides, size charts, compliance updates and tips from Expo Packaging Industries.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts(await getLocale());
  return (
    <>
      <PageHero eyebrow="Knowledge hub" title="Packaging, explained." text="Practical guides to choose, buy and use packaging better." crumbs={[{ href: "/", label: "Home" }, { label: "Blog" }]} />
      <section className="container-x py-16 md:py-24">
        <BlogList posts={posts.map(({ slug, title, excerpt, category, publishedAt }) => ({ slug, title, excerpt, category, publishedAt }))} />
      </section>
    </>
  );
}
