import { NextResponse } from "next/server";
import { reviewSchema } from "@/lib/enquiry-schema";
import { saveReview } from "@/lib/data";
import { clientIp, rateLimited, verifyTurnstile } from "@/lib/security";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (rateLimited(`review:${ip}`, 2)) return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });
  const parsed = reviewSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid data" }, { status: 422 });
  const { website, turnstileToken, ...review } = parsed.data;
  if (website) return NextResponse.json({ ok: true });
  if (!(await verifyTurnstile(turnstileToken, ip))) return NextResponse.json({ ok: false, error: "Verification failed" }, { status: 403 });
  // Reviews are stored unapproved and only appear after moderation in the admin panel.
  const saved = await saveReview(review);
  if (!saved) console.info("[review]", JSON.stringify(review));
  return NextResponse.json({ ok: true });
}
