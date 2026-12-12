// Prices in the product data carry no currency; USD is assumed here so it can
// be changed in one place.
const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const integerFormatter = new Intl.NumberFormat('en-US');

export function formatPrice(value: number) {
  return currencyFormatter.format(value);
}

export function formatCount(value: number) {
  return integerFormatter.format(value);
}
