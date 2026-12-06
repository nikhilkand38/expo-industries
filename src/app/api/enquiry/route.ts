import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";
import { handleLead } from "@/lib/leads";
import { clientIp, rateLimited, verifyTurnstile } from "@/lib/security";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (rateLimited(`enquiry:${ip}`)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  const parsed = enquirySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid data" }, { status: 422 });
  }
  const { website, turnstileToken, ...lead } = parsed.data;
  // Bots fill the hidden honeypot; pretend success.
  if (website) return NextResponse.json({ ok: true });
  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return NextResponse.json({ ok: false, error: "Verification failed. Please retry." }, { status: 403 });
  }

  const ok = await handleLead(lead);
  return ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ ok: false, error: "Could not send right now. Please use WhatsApp or call us." }, { status: 502 });
}
