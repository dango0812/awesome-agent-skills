const LOCALE = 'en-US';

const priceFormat = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'USD' });
const countFormat = new Intl.NumberFormat(LOCALE);
const pluralRules = new Intl.PluralRules(LOCALE);

export function formatPrice(value: number) {
  return priceFormat.format(value);
}

export function formatCount(value: number) {
  return countFormat.format(value);
}

/** "1 product", "12 products" */
export function formatQuantity(value: number, forms: { one: string; other: string }) {
  const form = pluralRules.select(value) === 'one' ? forms.one : forms.other;
  return `${countFormat.format(value)} ${form}`;
}
