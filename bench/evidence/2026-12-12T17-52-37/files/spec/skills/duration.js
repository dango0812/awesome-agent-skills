const SECONDS_PER_UNIT = { h: 3600, m: 60, s: 1 };
const NUMBER = "(\\d+(?:\\.\\d+)?|\\.\\d+)";
const PLAIN = new RegExp(`^${NUMBER}$`);
const PART = new RegExp(`${NUMBER}\\s*([hms])\\s*`, "iy");

export function parseDuration(text) {
  if (typeof text !== "string") return null;
  const input = text.trim();
  if (input === "") return null;

  let total;
  const plain = PLAIN.exec(input);
  if (plain) {
    total = Number(plain[1]);
  } else {
    total = 0;
    const seen = new Set();
    PART.lastIndex = 0;
    while (PART.lastIndex < input.length) {
      const match = PART.exec(input);
      if (!match) return null;
      const unit = match[2].toLowerCase();
      if (seen.has(unit)) return null;
      seen.add(unit);
      total += Number(match[1]) * SECONDS_PER_UNIT[unit];
    }
  }

  const seconds = Math.round(total);
  return Number.isSafeInteger(seconds) ? seconds : null;
}
