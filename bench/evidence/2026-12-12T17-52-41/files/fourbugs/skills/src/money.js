// Amounts come in as decimal strings such as "19.99".
// Sums in integer cents to avoid float error, returns a string with two decimals.
export function sum(amounts) {
  const cents = amounts.reduce((total, a) => total + toCents(a), 0n);
  const sign = cents < 0n ? "-" : "";
  const abs = cents < 0n ? -cents : cents;
  return `${sign}${abs / 100n}.${String(abs % 100n).padStart(2, "0")}`;
}

function toCents(amount) {
  const match = /^\s*([+-]?)(\d*)(?:\.(\d{0,2}))?\s*$/.exec(String(amount));
  if (!match || (match[2] === "" && !match[3])) throw new Error(`Invalid amount: ${amount}`);
  const cents = BigInt(match[2] || "0") * 100n + BigInt((match[3] || "").padEnd(2, "0"));
  return match[1] === "-" ? -cents : cents;
}
