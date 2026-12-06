import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookie Policy", alternates: { canonical: "/cookies" } };

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="6 December 2026"
      sections={[
        ["What are cookies?", ["Cookies and similar browser storage are small pieces of data saved on your device that help websites work and understand how they are used."]],
        [
          "Essential storage (always on)",
          [
            "expo-enquiry-v1: remembers the products in your enquiry basket.",
            "expo-compare / expo-recent: remembers products you compare and recently viewed.",
            "expo-lang / expo-theme: remembers your language and light/dark preference.",
            "expo-consent: remembers your cookie choice.",
          ],
        ],
        [
          "Analytics & marketing (only with your consent)",
          ["Google Analytics 4 - anonymous usage statistics.", "Microsoft Clarity - heatmaps and session recordings to improve usability.", "Meta Pixel - measures the effectiveness of our ads."],
        ],
        ["Changing your choice", ["Clear your browser's site data for this website to see the consent banner again, or contact us to withdraw consent."]],
      ]}
    />
  );
}
