// Amounts come in as decimal strings such as "19.99".
// Summed in integer cents to avoid floating-point drift; returns a string such as "0.30".
export function sum(amounts) {
  const cents = amounts.reduce((total, a) => total + Math.round(Number(a) * 100), 0);
  return (cents / 100).toFixed(2);
}
