export function slugify(text) {
  if (text == null) return "";
  return String(text)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // drop accents split off by NFD
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
