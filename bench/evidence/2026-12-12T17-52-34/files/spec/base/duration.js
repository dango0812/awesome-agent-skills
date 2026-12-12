const UNIT_SECONDS = { h: 3600, m: 60, s: 1 };
const NUMBER = String.raw`(?:\d+(?:\.\d+)?|\.\d+)`;
const PLAIN = new RegExp(`^${NUMBER}$`);
const PART = new RegExp(`(${NUMBER})\\s*([hms])\\s*`, "iy");

export function parseDuration(text) {
  if (typeof text !== "string") return null;
  const input = text.trim();
  if (input === "") return null;

  if (PLAIN.test(input)) return Math.round(Number(input));

  const seen = new Set();
  let total = 0;
  PART.lastIndex = 0;
  while (PART.lastIndex < input.length) {
    const match = PART.exec(input);
    if (!match) return null;
    const unit = match[2].toLowerCase();
    if (seen.has(unit)) return null;
    seen.add(unit);
    total += Number(match[1]) * UNIT_SECONDS[unit];
  }
  return Math.round(total);
}
