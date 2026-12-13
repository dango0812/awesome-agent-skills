// Amounts come in as decimal strings such as "19.99".
// Sums in integer cents to avoid floating-point drift, and returns a decimal string.
export function sum(amounts) {
  const cents = amounts.reduce((total, a) => total + Math.round(Number(a) * 100), 0);
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}
