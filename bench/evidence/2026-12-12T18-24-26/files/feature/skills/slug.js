export function slugify(text) {
  if (text == null) return "";
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // drop Latin accents
    .normalize("NFC")
    // \p{M} keeps the marks that are part of letters in scripts like Devanagari
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
