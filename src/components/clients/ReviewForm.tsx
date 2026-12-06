"use client";

import { useCallback, useState } from "react";
import { CircleCheck, LoaderCircle, Star } from "lucide-react";
import clsx from "clsx";
import { Turnstile } from "@/components/global/Turnstile";

export function ReviewForm() {
  const [form, setForm] = useState({ name: "", role: "", text: "", rating: 5, website: "" });
  const [token, setToken] = useState<string>();
  const onToken = useCallback((t: string) => setToken(t), []);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy");
    const res = await fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, turnstileToken: token }) }).catch(() => null);
    const json = (await res?.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (json?.ok) setState("done");
    else {
      setError(json?.error ?? "Could not submit. Please try again.");
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="py-8 text-center">
        <CircleCheck className="mx-auto size-12 text-teal" />
        <p className="mt-4 text-xl font-bold text-navy-900">Thank you for your review!</p>
        <p className="mt-1 text-sm text-slate-500">It will appear on the website after a quick moderation.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <p className="label">Your rating</p>
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={form.rating === n} aria-label={`${n} stars`} onClick={() => setForm((f) => ({ ...f, rating: n }))}>
              <Star className={clsx("size-7 transition", n <= form.rating ? "fill-amber text-amber" : "text-slate-300")} />
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="rv-name">Name *</label>
          <input id="rv-name" className="input" required minLength={2} maxLength={80} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        </div>
        <div>
          <label className="label" htmlFor="rv-role">Company / role</label>
          <input id="rv-role" className="input" maxLength={120} value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="rv-text">Your review *</label>
        <textarea id="rv-text" className="input min-h-28" required minLength={20} maxLength={1000} value={form.text} onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))} />
      </div>
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden value={form.website} onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))} />
      <Turnstile onToken={onToken} />
      {state === "error" && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
      <button disabled={state === "busy"} className="btn btn-primary w-full">
        {state === "busy" && <LoaderCircle className="size-4 animate-spin" />} Submit review
      </button>
    </form>
  );
}
