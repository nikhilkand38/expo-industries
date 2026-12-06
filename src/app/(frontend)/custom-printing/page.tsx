import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Configurator } from "@/components/configurator/Configurator";
import { ArtworkUpload } from "@/components/configurator/ArtworkUpload";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Custom Printed Packaging - Design Your Bag",
  description: "Design custom printed courier bags, stand-up pouches, carry bags and PVC pouches with your logo. Live preview, up to 9-colour printing, digital proof in 24 hours.",
  alternates: { canonical: "/custom-printing" },
};

const steps = [
  ["Share your idea", "Use the designer below or send your artwork on WhatsApp."],
  ["Digital proof", "Our designers send a print-ready proof within 24 hours."],
  ["Approve & produce", "Cylinders/plates are made and production starts."],
  ["Quality & dispatch", "Every lot is QC-tested and shipped pan-India."],
];

export default function CustomPrintingPage() {
  return (
    <>
      <PageHero
        eyebrow="Custom printing studio"
        title={
          <>
            Design your bag. <span className="text-gradient">See it live.</span>
          </>
        }
        text="Pick a bag, colour and size, upload your logo and watch your packaging come to life. Then get a quote in one click."
        crumbs={[{ href: "/", label: "Home" }, { label: "Custom Printing" }]}
      />

      <section className="container-x py-14 md:py-20">
        <Configurator />
      </section>

      <section id="artwork" className="container-x scroll-mt-28 pb-16">
        <div className="grid items-start gap-10 rounded-[2rem] bg-navy-900 p-6 text-white md:p-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow border-white/15 bg-white/5 text-teal-300">Have artwork ready?</span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">Upload your print file</h2>
            <p className="mt-4 text-white/70">Send your logo or full design (PDF/AI preferred). We check print-readiness, match Pantone colours and share a digital proof within 24 hours.</p>
            <ul className="mt-6 space-y-2 text-sm text-white/70">
              <li>- Vector files (PDF / AI) give the sharpest print</li>
              <li>- Raster images should be 300 DPI at print size</li>
              <li>- Convert fonts to outlines before exporting</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 text-ink">
            <ArtworkUpload />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container-x">
          <Reveal className="text-center">
            <span className="eyebrow">Process</span>
            <h2 className="h2">From artwork to delivery in 4 steps</h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <li className="card relative h-full overflow-hidden p-7">
                  <span className="absolute -right-2 -top-6 font-display text-8xl font-black text-mist">{i + 1}</span>
                  <h3 className="relative text-lg font-bold text-navy-900">{t}</h3>
                  <p className="relative mt-2 text-sm text-slate-500">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
