/** Canonical + hreflang alternates. Hindi is served on the same URL via ?lang=hi (sets the language cookie). */
export function langAlternates(path: string) {
  const sep = path.includes("?") ? "&" : "?";
  return { canonical: path, languages: { "en-IN": path, "hi-IN": `${path}${sep}lang=hi`, "x-default": path } };
}
