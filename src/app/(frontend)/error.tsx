"use client";

import Link from "next/link";
import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";
import { RotateCcw } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <section className="grid min-h-[70vh] place-items-center bg-navy-950 px-4 pt-24 text-center text-white">
      <div>
        <p className="font-display text-6xl font-black text-gradient">Oops</p>
        <h1 className="mt-3 text-2xl font-bold">Something went wrong on our side.</h1>
        <p className="mt-2 text-white/60">Our team has been notified. Please try again.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={reset} className="btn btn-primary">
            <RotateCcw className="size-4" /> Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
