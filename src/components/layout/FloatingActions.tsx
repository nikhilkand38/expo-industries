"use client";

import { ClipboardList, Phone } from "lucide-react";
import { motion } from "motion/react";
import { WhatsAppIcon } from "@/components/Icons";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { site, waLink } from "@/lib/site";

export function FloatingActions() {
  const { count, setOpen } = useEnquiry();
  const { t } = useI18n();
  const wa = waLink("Hello Expo Packaging, I would like to know more about your products and best prices.");

  return (
    <>
      <motion.a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        className="fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-600/30 transition hover:scale-110 md:grid"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WhatsAppIcon className="relative size-7" />
      </motion.a>

      <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 rounded-2xl border border-slate-200/60 bg-white/90 p-1.5 shadow-2xl backdrop-blur-xl md:hidden">
        <a href={site.phoneHref} className="flex flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-semibold text-navy-900 active:bg-mist">
          <Phone className="size-5" /> {t("cta.call")}
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-0.5 rounded-xl bg-[#25D366] py-2 text-[11px] font-semibold text-white">
          <WhatsAppIcon className="size-5" /> {t("cta.whatsapp")}
        </a>
        <button onClick={() => setOpen(true)} className="relative flex flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-semibold text-navy-900 active:bg-mist">
          <ClipboardList className="size-5" /> {t("cta.enquiry")}
          {count > 0 && <span className="absolute right-5 top-1 grid size-4 place-items-center rounded-full bg-amber text-[9px] text-white">{count}</span>}
        </button>
      </div>
    </>
  );
}
