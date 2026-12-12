// Amounts come in as decimal strings such as "19.99".
// Sums in whole cents to avoid floating-point drift, and returns a string with two decimals.
export function sum(amounts) {
  const cents = amounts.reduce((total, a) => total + toCents(a), 0);
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}

// Reads the decimal string digit by digit, so "1.005" is not first turned into 1.00499...
// More than two decimals round half away from zero.
function toCents(amount) {
  const match = /^\s*([+-]?)(\d*)(?:\.(\d*))?\s*$/.exec(String(amount));
  if (!match || (match[2] === "" && !match[3])) throw new TypeError(`Not a decimal amount: ${amount}`);
  const [, sign, whole, fraction = ""] = match;
  let cents = Number(whole || "0") * 100 + Number(fraction.slice(0, 2).padEnd(2, "0"));
  if (fraction[2] >= "5") cents += 1;
  return sign === "-" ? -cents : cents;
}
