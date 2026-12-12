// Amounts come in as decimal strings such as "19.99".
// Sums in whole cents to avoid floating-point error and returns a string such as "20.09".
export function sum(amounts) {
  const cents = amounts.reduce((total, a) => total + Math.round(Number(a) * 100), 0);
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}
