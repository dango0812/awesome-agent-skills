const UNIT_SECONDS = { h: 3600, m: 60, s: 1 };
const NUMBER = String.raw`(\d+(?:\.\d+)?|\.\d+)`;
const PLAIN = new RegExp(`^${NUMBER}$`);
const PART = new RegExp(`${NUMBER}\\s*([a-z])\\s*`, "y");

export function parseDuration(text) {
  if (typeof text !== "string") return null;
  const input = text.trim().toLowerCase();
  if (input === "") return null;

  const plain = PLAIN.exec(input);
  if (plain) return Math.round(Number(plain[1]));

  const seen = new Set();
  let total = 0;
  PART.lastIndex = 0;
  while (PART.lastIndex < input.length) {
    const match = PART.exec(input);
    if (!match) return null;
    const unit = match[2];
    if (!(unit in UNIT_SECONDS) || seen.has(unit)) return null;
    seen.add(unit);
    total += Number(match[1]) * UNIT_SECONDS[unit];
  }
  return Math.round(total);
}
