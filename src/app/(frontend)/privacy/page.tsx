import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="6 December 2026"
      sections={[
        ["Who we are", [`${site.name} ("we", "us") operates ${site.url}. We are the Data Fiduciary for personal data collected through this website under India's Digital Personal Data Protection Act, 2023 (DPDP Act).`]],
        [
          "What we collect",
          [
            "Enquiry data you submit: name, phone/WhatsApp number, email, company, city, requirement and any products in your enquiry basket.",
            "Reviews and newsletter sign-ups you choose to submit.",
            "With your consent, analytics data such as pages visited, device type and approximate location, collected via cookies (see our Cookie Policy).",
          ],
        ],
        ["Why we use it", ["To respond to your enquiry and send quotations, samples and order updates.", "To improve our products, website and service.", "To send newsletters only if you subscribed - you can unsubscribe at any time."]],
        ["Legal basis", ["We process enquiry data on the basis of your consent given when you submit a form, and for the legitimate purpose of responding to your request. Analytics cookies are used only with your explicit consent."]],
        ["Sharing", ["We do not sell your data. We share it only with service providers that help us operate (hosting, email, CRM, analytics) under confidentiality obligations, or where required by law."]],
        ["Retention", ["Enquiry data is retained for up to 3 years from your last interaction, after which it is deleted or anonymised, unless a longer period is required by law (e.g. tax records for orders)."]],
        ["Your rights", [`Under the DPDP Act you may request access to, correction of, or erasure of your personal data, withdraw consent, and nominate another person. Email ${site.email} and we will respond within 30 days. You may also approach the Data Protection Board of India.`]],
        ["Security", ["We use HTTPS, access controls, rate limiting and other safeguards to protect your data. No method of transmission is 100% secure, but we take reasonable measures to prevent misuse."]],
        ["Contact / Grievance officer", [`Grievance Officer, ${site.name}, ${site.address}. Email: ${site.email}. Phone: ${site.phone}.`]],
      ]}
    />
  );
}
