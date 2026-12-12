const UNIT_SECONDS = { h: 3600, m: 60, s: 1 };
const NUMBER = String.raw`(\d+(?:\.\d+)?|\.\d+)`;
const PLAIN = new RegExp(String.raw`^\s*${NUMBER}\s*$`);
const PART = new RegExp(String.raw`\s*${NUMBER}\s*([a-z])\s*`, "iy");

export function parseDuration(text) {
  if (typeof text !== "string") return null;

  const plain = PLAIN.exec(text);
  if (plain) return toWholeSeconds(Number(plain[1]));

  const seen = new Set();
  let total = 0;
  PART.lastIndex = 0;
  while (PART.lastIndex < text.length) {
    const match = PART.exec(text);
    if (!match) return null;
    const unit = match[2].toLowerCase();
    if (!(unit in UNIT_SECONDS) || seen.has(unit)) return null;
    seen.add(unit);
    total += Number(match[1]) * UNIT_SECONDS[unit];
  }
  if (seen.size === 0) return null;
  return toWholeSeconds(total);
}

function toWholeSeconds(seconds) {
  return Number.isFinite(seconds) ? Math.round(seconds) : null;
}
