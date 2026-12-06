import { saveLead } from "./data";
import { escapeHtml as esc } from "./security";

export type Lead = {
  type: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  city?: string;
  message?: string;
  items?: { name: string; qty: number; size?: string; note?: string }[];
  source?: string;
  utm?: Record<string, string>;
  artwork?: string | number;
  attachment?: { filename: string; content: string };
};

async function email(lead: Lead) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  if (!key || !to) return false;
  const rows = (lead.items ?? [])
    .map((i) => `<tr><td>${esc(i.name)}</td><td>${esc(i.size ?? "-")}</td><td>${i.qty}</td><td>${esc(i.note ?? "")}</td></tr>`)
    .join("");
  const html = `
    <h2>New ${esc(lead.type)} lead from the website</h2>
    <p><b>Name:</b> ${esc(lead.name)}<br/><b>Company:</b> ${esc(lead.company ?? "")}<br/><b>Phone:</b> ${esc(lead.phone)}<br/>
    <b>Email:</b> ${esc(lead.email ?? "")}<br/><b>City:</b> ${esc(lead.city ?? "")}<br/><b>Page:</b> ${esc(lead.source ?? "")}</p>
    <p><b>Message:</b><br/>${esc(lead.message ?? "").replace(/\n/g, "<br/>")}</p>
    ${rows ? `<table border="1" cellpadding="6" cellspacing="0"><tr><th>Product</th><th>Size</th><th>Qty</th><th>Note</th></tr>${rows}</table>` : ""}
    ${lead.attachment ? "<p><b>Artwork attached.</b></p>" : ""}`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? "Website <onboarding@resend.dev>",
      to: [to],
      reply_to: lead.email || undefined,
      subject: `[${lead.type}] ${lead.name}${lead.company ? ` (${lead.company})` : ""}`,
      html,
      ...(lead.attachment ? { attachments: [lead.attachment] } : {}),
    }),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text());
  return res.ok;
}

async function webhook(lead: Lead) {
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return false;
  try {
    const { attachment, ...rest } = lead;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...rest, hasAttachment: Boolean(attachment), at: new Date().toISOString() }),
    });
    return res.ok;
  } catch (err) {
    console.error("Lead webhook failed", err);
    return false;
  }
}

export function toWhatsAppNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

/** Sends an approved WhatsApp Business template to the customer acknowledging their enquiry. */
async function whatsappAck(lead: Lead) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const template = process.env.WHATSAPP_TEMPLATE;
  if (!token || !phoneId || !template) return false;
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(phoneId)}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: toWhatsAppNumber(lead.phone),
        type: "template",
        template: {
          name: template,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
          components: [{ type: "body", parameters: [{ type: "text", text: lead.name.slice(0, 60) }] }],
        },
      }),
    });
    if (!res.ok) console.error("WhatsApp API error", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("WhatsApp API failed", err);
    return false;
  }
}

/** Stores the lead in the CMS, emails sales, forwards to CRM and acknowledges on WhatsApp. */
export async function handleLead(lead: Lead) {
  const { attachment, ...stored } = lead;
  const results = await Promise.all([saveLead({ ...stored, status: "new" }), email(lead), webhook(lead)]);
  void whatsappAck(lead);
  const configured = Boolean(process.env.DATABASE_URI || process.env.RESEND_API_KEY || process.env.LEADS_WEBHOOK_URL);
  if (!configured) console.info("[lead]", JSON.stringify({ ...stored, hasAttachment: Boolean(attachment) }));
  return !configured || results.some(Boolean);
}
