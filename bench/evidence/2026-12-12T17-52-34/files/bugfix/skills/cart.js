// Prices are in cents.
export function total(items, discount) {
  let sum = 0;
  for (const item of items) sum += item.price * item.qty;
  if (discount) sum -= (discount.percent / 100) * sum;
  return Math.round(sum);
}
