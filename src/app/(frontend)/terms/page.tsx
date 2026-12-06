import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="6 December 2026"
      sections={[
        ["Acceptance", [`By using ${site.url} you agree to these terms. If you do not agree, please do not use the website.`]],
        ["Product information", ["Product images, illustrations, specifications and indicative prices are for reference only. Final specifications, prices, taxes, freight and lead times are confirmed in a written quotation or proforma invoice."]],
        ["Quotations & orders", ["A quotation is valid for the period stated on it. Orders are confirmed only after written acceptance and advance payment where applicable. Custom-printed orders are non-cancellable once production has started."]],
        ["Artwork", ["You confirm that you own or are licensed to use any logo or artwork you share with us, and you indemnify us against third-party claims arising from it. Uploaded artwork in the website designer is processed only in your browser."]],
        ["Tolerances", ["Industry-standard tolerances apply: +/-10% on quantity and thickness, and minor colour variation versus digital proofs."]],
        ["Intellectual property", [`All content on this website is owned by ${site.name} unless stated otherwise and may not be copied without permission.`]],
        ["Liability", ["To the maximum extent permitted by law, we are not liable for indirect or consequential losses arising from use of this website."]],
        ["Governing law", ["These terms are governed by the laws of India, and courts at New Delhi shall have exclusive jurisdiction."]],
      ]}
    />
  );
}
