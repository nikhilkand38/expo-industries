import type { Metadata } from "next";
import { WifiOff } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Offline", robots: { index: false } };

export default function OfflinePage() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-navy-950 px-4 pt-24 text-center text-white">
      <div>
        <WifiOff className="mx-auto size-14 text-teal-300" />
        <h1 className="mt-6 text-3xl font-extrabold">You&apos;re offline</h1>
        <p className="mt-2 text-white/60">Check your connection and try again. You can still call us at {site.phone}.</p>
        <a href={site.phoneHref} className="btn btn-primary mt-8">
          Call {site.phone}
        </a>
      </div>
    </section>
  );
}
