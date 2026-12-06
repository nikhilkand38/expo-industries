import Link from "next/link";
import { BagArt } from "@/components/BagArt";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden bg-navy-950 px-4 pt-24 text-center text-white">
      <div className="grid-bg absolute inset-0" />
      <div className="relative">
        <div className="animate-float">
          <BagArt shape="garbage" color="#13b38b" className="mx-auto h-48" />
        </div>
        <p className="mt-6 font-display text-7xl font-black text-gradient">404</p>
        <h1 className="mt-2 text-2xl font-bold">This page got packed away.</h1>
        <p className="mt-2 text-white/60">Let&apos;s get you back to something useful.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Go home</Link>
          <Link href="/products" className="btn btn-ghost">Browse products</Link>
        </div>
      </div>
    </section>
  );
}
