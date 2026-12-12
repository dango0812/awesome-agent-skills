// Prices in products.ts carry no currency, so it is set in one place here.
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const countFormatter = new Intl.NumberFormat('en-US');
const pluralRules = new Intl.PluralRules('en-US');

export function formatPrice(price: number): string {
  return priceFormatter.format(price);
}

export function formatCount(count: number): string {
  return countFormatter.format(count);
}

export function formatProductCount(count: number): string {
  const noun = pluralRules.select(count) === 'one' ? 'product' : 'products';
  return `${formatCount(count)} ${noun}`;
}

export const LOW_STOCK_THRESHOLD = 5;

export type StockLevel = 'out' | 'low' | 'ok';

export function stockLevel(stock: number): StockLevel {
  if (stock <= 0) return 'out';
  if (stock <= LOW_STOCK_THRESHOLD) return 'low';
  return 'ok';
}
