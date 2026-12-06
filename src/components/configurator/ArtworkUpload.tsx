"use client";

import { useCallback, useState } from "react";
import { CircleCheck, FileUp, LoaderCircle } from "lucide-react";
import { Turnstile } from "@/components/global/Turnstile";
import { track } from "@/components/global/Analytics";

const ACCEPT = ".pdf,.ai,.png,.jpg,.jpeg,.webp";

export function ArtworkUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "", website: "" });
  const [token, setToken] = useState<string>();
  const onToken = useCallback((t: string) => setToken(t), []);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return setError("Please choose a file");
    if (file.size > 10 * 1024 * 1024) return setError("File must be under 10 MB");
    setState("busy");
    setError("");
    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v));
    if (token) body.append("turnstileToken", token);
    body.append("file", file);
    const res = await fetch("/api/artwork", { method: "POST", body }).catch(() => null);
    const json = (await res?.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (json?.ok) {
      setState("done");
      track("generate_lead", { type: "artwork" });
    } else {
      setError(json?.error ?? "Upload failed. Please try again.");
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="py-8 text-center">
        <CircleCheck className="mx-auto size-12 text-teal" />
        <p className="mt-4 text-xl font-bold text-navy-900">Artwork received!</p>
        <p className="mt-1 text-sm text-slate-500">Our design team will send a digital proof within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-slate-200 bg-white p-5 transition hover:border-teal">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal">
          <FileUp className="size-6" />
        </span>
        <span className="min-w-0 flex-1 text-sm">
          <span className="block truncate font-semibold text-navy-900">{file ? file.name : "Choose artwork file"}</span>
          <span className="text-xs text-slate-500">PDF, AI, PNG, JPG or WEBP - max 10 MB. Files are virus-scanned.</span>
        </span>
        <input type="file" accept={ACCEPT} className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="aw-name">Name *</label>
          <input id="aw-name" className="input" required minLength={2} maxLength={80} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        </div>
        <div>
          <label className="label" htmlFor="aw-phone">Phone / WhatsApp *</label>
          <input id="aw-phone" className="input" required type="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="aw-email">Email</label>
        <input id="aw-email" className="input" type="email" maxLength={120} value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
      </div>
      <div>
        <label className="label" htmlFor="aw-msg">Notes (bag type, size, colours, quantity)</label>
        <textarea id="aw-msg" className="input min-h-24" maxLength={1000} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
      </div>
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden value={form.website} onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))} />
      <Turnstile onToken={onToken} />
      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
      <button disabled={state === "busy"} className="btn btn-primary w-full">
        {state === "busy" ? <LoaderCircle className="size-4 animate-spin" /> : <FileUp className="size-4" />} Send artwork for proof
      </button>
    </form>
  );
}
