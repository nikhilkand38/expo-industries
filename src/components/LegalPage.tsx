import { PageHero } from "@/components/PageHero";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: [string, string[]][] }) {
  return (
    <>
      <PageHero title={title} text={`Last updated: ${updated}`} crumbs={[{ href: "/", label: "Home" }, { label: title }]} />
      <article className="container-x max-w-3xl py-16">
        {sections.map(([h, paras]) => (
          <section key={h} className="mt-10 first:mt-0">
            <h2 className="text-2xl font-extrabold text-navy-900">{h}</h2>
            {paras.map((p, i) => (
              <p key={i} className="mt-4 leading-relaxed text-slate-600">
                {p}
              </p>
            ))}
          </section>
        ))}
        <p className="mt-12 rounded-2xl bg-amber/10 p-4 text-xs text-slate-600">
          This document is a template provided for convenience and should be reviewed by a qualified legal professional before publication.
        </p>
      </article>
    </>
  );
}
