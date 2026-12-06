"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FileDown } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

export function CatalogGate() {
  const [unlocked, setUnlocked] = useState(false);

  if (unlocked) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-6 text-center">
        <p className="text-2xl font-extrabold text-navy-900">Your catalog is ready</p>
        <p className="mt-2 text-sm text-slate-500">Always up to date - generated live from our product database.</p>
        <a href="/api/catalog" className="btn btn-primary btn-shine mt-6" download>
          <FileDown className="size-4" /> Download PDF catalog
        </a>
      </motion.div>
    );
  }

  return <EnquiryForm compact type="catalog" submitLabel="Get the catalog" defaultMessage="Please send me the product catalog." onSuccess={() => setUnlocked(true)} />;
}
