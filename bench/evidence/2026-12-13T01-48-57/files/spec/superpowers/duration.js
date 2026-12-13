const SECONDS_PER_UNIT = { h: 3600, m: 60, s: 1 };
const NUMBER = String.raw`(?:\d+(?:\.\d+)?|\.\d+)`;
const PLAIN = new RegExp(`^${NUMBER}$`);
const PARTS = new RegExp(`^(?:\\s*${NUMBER}\\s*[hms])+$`, "i");
const PART = new RegExp(`(${NUMBER})\\s*([hms])`, "gi");

export function parseDuration(text) {
  if (typeof text !== "string") return null;
  const trimmed = text.trim();
  if (trimmed === "") return null;

  if (PLAIN.test(trimmed)) return Math.round(Number(trimmed));
  if (!PARTS.test(trimmed)) return null;

  const seen = new Set();
  let seconds = 0;
  for (const [, number, rawUnit] of trimmed.matchAll(PART)) {
    const unit = rawUnit.toLowerCase();
    if (seen.has(unit)) return null;
    seen.add(unit);
    seconds += Number(number) * SECONDS_PER_UNIT[unit];
  }
  return Math.round(seconds);
}
