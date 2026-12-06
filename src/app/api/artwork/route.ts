import { NextResponse } from "next/server";
import { z } from "zod";
import { handleLead } from "@/lib/leads";
import { saveArtwork } from "@/lib/data";
import { detectFileType, MAX_ARTWORK_BYTES, safeFileName, virusScan } from "@/lib/files";
import { clientIp, rateLimited, verifyTurnstile } from "@/lib/security";

export const runtime = "nodejs";

const fields = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{10,16}$/, "Enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email().max(120)]).default(""),
  message: z.string().trim().max(1000).default(""),
  turnstileToken: z.string().max(4000).optional(),
  website: z.string().max(200).optional(),
});

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (rateLimited(`artwork:${ip}`, 3)) return NextResponse.json({ ok: false, error: "Too many uploads. Please wait a minute." }, { status: 429 });

  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ ok: false, error: "Invalid upload" }, { status: 400 });
  const parsed = fields.safeParse(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Invalid data" }, { status: 422 });
  if (parsed.data.website) return NextResponse.json({ ok: true });
  if (!(await verifyTurnstile(parsed.data.turnstileToken, ip))) return NextResponse.json({ ok: false, error: "Verification failed" }, { status: 403 });

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ ok: false, error: "Please attach a file" }, { status: 422 });
  if (file.size > MAX_ARTWORK_BYTES) return NextResponse.json({ ok: false, error: "File must be under 10 MB" }, { status: 413 });

  const bytes = Buffer.from(await file.arrayBuffer());
  const kind = detectFileType(bytes);
  if (!kind) return NextResponse.json({ ok: false, error: "Only PDF, AI (PDF-compatible), PNG, JPG or WEBP files are accepted" }, { status: 415 });

  const scan = await virusScan(bytes);
  if (!scan.clean) {
    console.warn("[artwork] rejected by virus scan:", scan.detail);
    return NextResponse.json({ ok: false, error: "The file could not be accepted. Please send it on WhatsApp or email." }, { status: 422 });
  }

  const filename = safeFileName(file.name, kind.ext);
  const { name, phone, email, message } = parsed.data;
  const artwork = await saveArtwork(bytes, filename, kind.type, `Artwork from ${name}`);

  const ok = await handleLead({
    type: "quote",
    name,
    phone,
    email,
    message: `[Artwork upload] ${message}`,
    source: "/custom-printing",
    ...(artwork ? { artwork } : { attachment: { filename, content: bytes.toString("base64") } }),
  });

  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ ok: false, error: "Could not send right now. Please use WhatsApp." }, { status: 502 });
}
