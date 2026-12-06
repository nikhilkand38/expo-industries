"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, LoaderCircle, Send, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string; products?: { slug: string; name: string }[] };

const suggestions = ["Courier bag for t-shirts", "Pouch for 500 g spices", "What is your MOQ?", "Do you print logos?"];
const greeting: Msg = { role: "assistant", content: "Hi! I'm Expo's packaging assistant. Tell me what you're packing and I'll suggest the right bag, size and thickness." };

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [msgs, busy]);

  const send = async (text: string) => {
    const content = text.trim().slice(0, 600);
    if (!content || busy) return;
    const next = [...msgs, { role: "user" as const, content }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1).slice(-10).map(({ role, content }) => ({ role, content })) }),
      });
      const json = (await res.json()) as { reply?: string; error?: string; products?: Msg["products"] };
      setMsgs((m) => [...m, { role: "assistant", content: json.reply ?? json.error ?? "Sorry, something went wrong.", products: json.products }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "I'm offline right now - please message us on WhatsApp." }]);
    } finally {
      setBusy(false);
    }
  };

  const transcript = msgs
    .filter((m) => m.role === "user")
    .map((m) => `- ${m.content}`)
    .join("\n");

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.6, type: "spring" }}
        className="fixed bottom-24 left-4 z-40 flex items-center gap-2 rounded-full bg-navy-900 py-3 pl-3 pr-4 text-sm font-semibold text-white shadow-xl shadow-navy/30 transition hover:bg-navy md:bottom-6 md:left-6"
        aria-label={open ? "Close assistant" : "Open packaging assistant"}
        aria-expanded={open}
      >
        {open ? <X className="size-5" /> : <Bot className="size-5 text-teal-300" />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask Expo AI"}</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Packaging assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-40 left-3 right-3 z-[75] flex max-h-[70vh] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl sm:left-6 sm:right-auto sm:w-[380px] md:bottom-24"
          >
            <div className="flex items-center gap-3 bg-linear-to-r from-navy-900 to-navy-600 p-4 text-white">
              <span className="grid size-10 place-items-center rounded-full bg-white/10">
                <Bot className="size-5 text-teal-300" />
              </span>
              <div>
                <p className="font-bold">Expo Assistant</p>
                <p className="text-xs text-white/60">Answers from our catalog & FAQs</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
                  <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm ${m.role === "user" ? "bg-teal text-white" : "bg-mist text-slate-700"}`}>{m.content}</div>
                  {m.products?.length ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.products.map((p) => (
                        <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setOpen(false)} className="rounded-full border border-teal/30 bg-white px-3 py-1 text-xs font-semibold text-teal hover:bg-teal hover:text-white">
                          {p.name}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              {busy && <LoaderCircle className="size-5 animate-spin text-teal" />}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => send(s)} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600 hover:border-teal hover:text-teal">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-slate-100 p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex gap-2"
              >
                <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={600} placeholder="Ask about bags, sizes, MOQ..." className="input py-2.5!" aria-label="Your message" />
                <button disabled={busy || !input.trim()} className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal text-white disabled:opacity-50" aria-label="Send">
                  <Send className="size-4" />
                </button>
              </form>
              {msgs.length > 2 && (
                <a href={waLink(`Hello Expo Packaging, I was chatting with your website assistant:\n${transcript}`)} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center justify-center gap-2 text-xs font-semibold text-[#1a9e4b] hover:underline">
                  <WhatsAppIcon className="size-4" /> Continue on WhatsApp for pricing
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
