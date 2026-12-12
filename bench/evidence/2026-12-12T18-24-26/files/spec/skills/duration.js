const UNIT_SECONDS = { h: 3600, m: 60, s: 1 };
const NUMBER = String.raw`(\d+(?:\.\d+)?|\.\d+)`;
const PLAIN = new RegExp(`^${NUMBER}$`);
const PART = new RegExp(`${NUMBER}\\s*([a-z])\\s*`, "iy");

export function parseDuration(text) {
  if (typeof text !== "string") return null;
  const input = text.trim();
  if (input === "") return null;

  const plain = PLAIN.exec(input);
  const seen = new Set();
  let total = plain ? Number(plain[1]) : 0;
  PART.lastIndex = 0;
  while (!plain && PART.lastIndex < input.length) {
    const match = PART.exec(input);
    if (!match) return null;
    const unit = match[2].toLowerCase();
    if (!(unit in UNIT_SECONDS) || seen.has(unit)) return null;
    seen.add(unit);
    total += Number(match[1]) * UNIT_SECONDS[unit];
  }
  return Number.isFinite(total) ? Math.round(total) : null;
}
