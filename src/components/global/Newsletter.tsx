"use client";

import { useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { useI18n } from "@/components/i18n/LocaleProvider";

export function Newsletter() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy");
    const res = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }).catch(() => null);
    setState(res?.ok ? "done" : "error");
  };

  return (
    <form onSubmit={submit} className="mt-5">
      <label htmlFor="nl-email" className="text-xs text-slate-400">
        {t("footer.newsletter")}
      </label>
      <div className="mt-2 flex overflow-hidden rounded-full border border-white/10 bg-white/5 focus-within:border-teal">
        <input
          id="nl-email"
          type="email"
          required
          maxLength={120}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500"
        />
        <button disabled={state === "busy" || state === "done"} className="bg-teal px-4 text-xs font-bold text-white disabled:opacity-80">
          {state === "busy" ? <LoaderCircle className="size-4 animate-spin" /> : state === "done" ? <Check className="size-4" /> : t("footer.subscribe")}
        </button>
      </div>
      {state === "error" && <p className="mt-2 text-xs text-red-400">Could not subscribe. Please try again.</p>}
    </form>
  );
}
