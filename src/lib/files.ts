import net from "node:net";

export const MAX_ARTWORK_BYTES = 10 * 1024 * 1024;

const signatures: { type: string; ext: string; test: (b: Uint8Array) => boolean }[] = [
  { type: "image/png", ext: "png", test: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  { type: "image/jpeg", ext: "jpg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { type: "application/pdf", ext: "pdf", test: (b) => b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46 },
  {
    type: "image/webp",
    ext: "webp",
    test: (b) => String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP",
  },
];

/** Detects the real file type from magic bytes (never trust the browser-supplied MIME type). AI files are PDF-compatible. */
export function detectFileType(bytes: Uint8Array) {
  return signatures.find((s) => s.test(bytes)) ?? null;
}

export function safeFileName(name: string, ext: string) {
  const base =
    name
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "artwork";
  return `${base}-${Date.now()}.${ext}`;
}

/** Scans a buffer with ClamAV (clamd INSTREAM). Returns true when clean or when no scanner is configured. */
export async function virusScan(data: Uint8Array): Promise<{ clean: boolean; detail: string }> {
  const host = process.env.CLAMAV_HOST;
  if (!host) return { clean: true, detail: "scanner not configured" };
  const port = Number(process.env.CLAMAV_PORT || 3310);

  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port });
    let reply = "";
    const done = (clean: boolean, detail: string) => {
      socket.destroy();
      resolve({ clean, detail });
    };
    socket.setTimeout(20_000, () => done(false, "scan timeout"));
    socket.on("error", (err) => done(false, `scan error: ${err.message}`));
    socket.on("data", (chunk) => (reply += chunk.toString()));
    socket.on("end", () => done(/stream: OK/.test(reply), reply.trim()));
    socket.on("connect", () => {
      socket.write("zINSTREAM\0");
      for (let i = 0; i < data.length; i += 64 * 1024) {
        const part = data.subarray(i, i + 64 * 1024);
        const len = Buffer.alloc(4);
        len.writeUInt32BE(part.length);
        socket.write(len);
        socket.write(part);
      }
      socket.write(Buffer.alloc(4));
    });
  });
}
