const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const integer = new Intl.NumberFormat('en-US');
const plural = new Intl.PluralRules('en-US');

export const LOW_STOCK_THRESHOLD = 5;

export function formatPrice(value: number): string {
  return currency.format(value);
}

export function formatCount(value: number, one: string, other: string): string {
  return `${integer.format(value)} ${plural.select(value) === 'one' ? one : other}`;
}

export function formatStock(value: number): string {
  return integer.format(value);
}
