"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleCheck, LoaderCircle, Send, X } from "lucide-react";
import clsx from "clsx";
import { buildEnquiryText, useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { WhatsAppIcon } from "@/components/Icons";
import { Turnstile } from "@/components/global/Turnstile";
import { track } from "@/components/global/Analytics";
import { waLink } from "@/lib/site";

type Status = "idle" | "sending" | "done" | "error";
type LeadType = "quote" | "quick" | "sample" | "catalog" | "callback";

function readUtm(): Record<string, string> | undefined {
  try {
    const raw = sessionStorage.getItem("expo-utm");
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

export function EnquiryForm({
  compact = false,
  defaultMessage = "",
  type,
  submitLabel = "Submit enquiry",
  onSuccess,
}: {
  compact?: boolean;
  defaultMessage?: string;
  type?: LeadType;
  submitLabel?: string;
  onSuccess?: () => void;
}) {
  const { items, remove, clear } = useEnquiry();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState<string>();
  const onToken = useCallback((t: string) => setToken(t), []);
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "", city: "", message: defaultMessage, website: "" });
  const leadType: LeadType = type ?? (compact ? "quick" : "quote");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          type: leadType,
          source: window.location.pathname,
          utm: readUtm(),
          turnstileToken: token,
          items: compact ? [] : items.map(({ name, qty, size, note }) => ({ name, qty, size, note })),
        }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error ?? "Something went wrong");
      setStatus("done");
      track("generate_lead", { type: leadType });
      if (!compact) clear();
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  };

  const waText = buildEnquiryText(compact ? [] : items, [form.name && `Name: ${form.name}`, form.company && `Company: ${form.company}`, form.city && `City: ${form.city}`, form.message].filter(Boolean).join("\n"));

  return (
    <AnimatePresence mode="wait">
      {status === "done" ? (
        <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
          <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 0.1 }} className="mx-auto grid size-20 place-items-center rounded-full bg-teal/10 text-teal">
            <CircleCheck className="size-10" />
          </motion.div>
          <h3 className="mt-5 text-2xl font-extrabold text-navy-900">Thank you, {form.name.split(" ")[0]}!</h3>
          <p className="mt-2 text-slate-500">Your enquiry is with our sales team. Expect a call or WhatsApp within business hours.</p>
          <button onClick={() => setStatus("idle")} className="btn btn-outline mt-6">
            Send another enquiry
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {!compact && items.length > 0 && (
            <div className="rounded-2xl border border-teal/20 bg-teal/5 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-teal">Products in your enquiry</p>
              <ul className="mt-3 space-y-2">
                {items.map((i, idx) => (
                  <li key={idx} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 text-sm">
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-navy-900">{i.name}</span>
                      <span className="text-xs text-slate-500">
                        {[i.size, i.note].filter(Boolean).join(" | ")} | Qty {i.qty.toLocaleString("en-IN")}
                      </span>
                    </span>
                    <button type="button" onClick={() => remove(idx)} className="rounded-full p-1 text-slate-400 hover:text-red-500" aria-label={`Remove ${i.name}`}>
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={clsx("grid gap-4", !compact && "sm:grid-cols-2")}>
            <div>
              <label className="label" htmlFor="eq-name">Full name *</label>
              <input id="eq-name" className="input" required minLength={2} maxLength={80} value={form.name} onChange={set("name")} autoComplete="name" />
            </div>
            <div>
              <label className="label" htmlFor="eq-phone">Phone / WhatsApp *</label>
              <input id="eq-phone" className="input" required type="tel" pattern="[+]?[0-9\s\-]{10,16}" value={form.phone} onChange={set("phone")} autoComplete="tel" />
            </div>
            {!compact && (
              <>
                <div>
                  <label className="label" htmlFor="eq-email">Email</label>
                  <input id="eq-email" className="input" type="email" maxLength={120} value={form.email} onChange={set("email")} autoComplete="email" />
                </div>
                <div>
                  <label className="label" htmlFor="eq-company">Company</label>
                  <input id="eq-company" className="input" maxLength={120} value={form.company} onChange={set("company")} autoComplete="organization" />
                </div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="eq-city">Delivery city / pincode</label>
                  <input id="eq-city" className="input" maxLength={80} value={form.city} onChange={set("city")} />
                </div>
              </>
            )}
          </div>
          <div>
            <label className="label" htmlFor="eq-msg">Requirement</label>
            <textarea
              id="eq-msg"
              className="input min-h-28"
              maxLength={2000}
              value={form.message}
              onChange={set("message")}
              placeholder="e.g. 10,000 printed courier bags 12x16 in, 2-colour logo"
            />
          </div>
          {/* Honeypot: hidden from humans */}
          <input type="text" name="website" value={form.website} onChange={set("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

          {status === "error" && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
          <Turnstile onToken={onToken} />

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="submit" disabled={status === "sending"} className="btn btn-primary btn-shine flex-1">
              {status === "sending" ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
              {status === "sending" ? "Sending..." : submitLabel}
            </button>
            <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="btn flex-1 bg-[#25D366] text-white hover:bg-[#1ebe5a]">
              <WhatsAppIcon className="size-5" /> Send via WhatsApp
            </a>
          </div>
          <p className="text-center text-[11px] text-slate-400">We respect your privacy. Your details are only used to respond to this enquiry.</p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
