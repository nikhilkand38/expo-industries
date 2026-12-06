import Image from "next/image";
import { Star } from "lucide-react";
import { getGoogleReviews, getInstagramPosts } from "@/lib/social";

export async function GoogleReviews() {
  const g = await getGoogleReviews();
  if (!g) return null;
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Google reviews</span>
            <h2 className="h2">
              {g.rating.toFixed(1)} <span className="text-amber">&#9733;</span> from {g.count} Google reviews
            </h2>
          </div>
          <a href={g.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Read all on Google
          </a>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {g.reviews.map((r, i) => (
            <figure key={i} className="card p-6">
              <div className="flex gap-0.5 text-amber">
                {Array.from({ length: Math.round(r.rating) }).map((_, s) => (
                  <Star key={s} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-3 line-clamp-6 text-sm text-slate-600">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm font-bold text-navy-900">
                {r.author} {r.when && <span className="font-normal text-slate-400">- {r.when}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function InstagramFeed() {
  const posts = await getInstagramPosts();
  if (!posts.length) return null;
  return (
    <section className="container-x pb-16">
      <h2 className="h2 text-3xl!">Follow us on Instagram</h2>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {posts.map((p) => (
          <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="group relative aspect-square overflow-hidden rounded-2xl bg-mist">
            <Image src={p.image} alt={p.caption || "Instagram post"} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
          </a>
        ))}
      </div>
    </section>
  );
}
