import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const secret = url.searchParams.get("secret");
  const path = url.searchParams.get("path") ?? "/";
  if (!process.env.PREVIEW_SECRET || secret !== process.env.PREVIEW_SECRET) return new Response("Invalid preview token", { status: 401 });
  // Only allow same-site relative paths to prevent open redirects.
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) return new Response("Invalid path", { status: 400 });
  (await draftMode()).enable();
  redirect(path);
}
