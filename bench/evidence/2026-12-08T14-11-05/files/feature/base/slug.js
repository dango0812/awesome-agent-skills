export function slugify(text) {
  if (text == null) return "";
  return String(text)
    .normalize("NFD")
    // Strip accents from Latin letters only; other scripts keep their marks.
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
