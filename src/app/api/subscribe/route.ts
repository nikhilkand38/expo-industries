import { NextResponse } from "next/server";
import { subscribeSchema } from "@/lib/enquiry-schema";
import { saveSubscriber } from "@/lib/data";
import { clientIp, rateLimited } from "@/lib/security";

export async function POST(req: Request) {
  if (rateLimited(`subscribe:${clientIp(req)}`, 3)) return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });
  const parsed = subscribeSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid email" }, { status: 422 });
  if (parsed.data.website) return NextResponse.json({ ok: true });
  const saved = await saveSubscriber(parsed.data.email);
  if (!saved) console.info("[subscribe]", parsed.data.email);
  return NextResponse.json({ ok: true });
}
