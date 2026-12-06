import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { ArrowLeft, Clock, User } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/Icons";
import { ArticleToc } from "@/components/blog/ArticleToc";
import { findRedirect, getPosts } from "@/lib/data";
import { getLocale } from "@/lib/i18n-server";
import { posts as staticPosts } from "@/lib/content";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return staticPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPosts(await getLocale())).find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.seo?.title ?? post.title,
    description: post.seo?.description ?? post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", publishedTime: post.publishedAt, ...(post.seo?.image ? { images: [post.seo.image] } : {}) },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const posts = await getPosts(await getLocale());
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    const to = await findRedirect(`/blog/${slug}`);
    if (to) permanentRedirect(to);
    notFound();
  }
  const words = post.body.join(" ").split(/\s+/).length + JSON.stringify(post.content ?? "").split(/\s+/).length / 3;
  const minutes = Math.max(1, Math.round(words / 200));
  const url = `${site.url}/blog/${post.slug}`;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} text={post.excerpt} crumbs={[{ href: "/", label: "Home" }, { href: "/blog", label: "Blog" }, { label: post.title }]}>
        <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/60">
          <span className="flex items-center gap-1.5">
            <User className="size-4" /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" /> {minutes} min read
          </span>
          <span>{new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
        </div>
      </PageHero>

      <article className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_280px]">
        <div id="article-body" className="max-w-3xl text-lg leading-relaxed text-slate-700 [&_a]:text-teal [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-navy-900 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_li]:ml-6 [&_li]:list-disc [&_p]:mt-5">
          {post.content ? <RichText data={post.content as SerializedEditorState} /> : post.body.map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <ArticleToc targetId="article-body" />
          <div className="card p-6">
            <p className="label">Share</p>
            <div className="flex gap-2">
              <a href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline px-4! py-2! text-xs">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline px-4! py-2! text-xs">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-navy-900 p-6 text-white">
            <p className="font-bold">Need expert advice?</p>
            <p className="mt-1 text-sm text-white/70">Tell us your product and we&apos;ll recommend the right packaging.</p>
            <Link href="/contact#quote" className="btn btn-primary mt-4 w-full">
              Ask an expert
            </Link>
          </div>
          {related.map((r) => (
            <Link key={r.slug} href={`/blog/${r.slug}`} className="card block p-5 hover:border-teal">
              <p className="text-xs font-bold uppercase tracking-widest text-teal">{r.category}</p>
              <p className="mt-1 font-semibold text-navy-900">{r.title}</p>
            </Link>
          ))}
        </aside>
      </article>
      <div className="container-x pb-16">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline">
          <ArrowLeft className="size-4" /> All articles
        </Link>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          author: { "@type": "Organization", name: post.author },
          publisher: { "@id": `${site.url}/#org` },
          mainEntityOfPage: url,
        }}
      />
    </>
  );
}
