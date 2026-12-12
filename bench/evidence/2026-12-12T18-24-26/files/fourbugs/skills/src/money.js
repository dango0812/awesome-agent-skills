// Amounts come in as decimal strings such as "19.99".
// Sums in integer cents to avoid floating-point error and returns a string such as "20.09".
export function sum(amounts) {
  const cents = amounts.reduce((total, a) => total + toCents(a), 0n);
  const sign = cents < 0n ? "-" : "";
  const abs = cents < 0n ? -cents : cents;
  return `${sign}${abs / 100n}.${String(abs % 100n).padStart(2, "0")}`;
}

function toCents(amount) {
  const match = /^\s*(-?)(\d*)(?:\.(\d{0,2}))?\s*$/.exec(String(amount));
  if (!match || (match[2] === "" && !match[3])) throw new Error(`Invalid amount: ${amount}`);
  const [, sign, whole, frac = ""] = match;
  const cents = BigInt(whole || "0") * 100n + BigInt(frac.padEnd(2, "0"));
  return sign ? -cents : cents;
}
