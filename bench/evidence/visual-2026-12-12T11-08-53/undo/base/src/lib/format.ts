const krw = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' });
const count = new Intl.NumberFormat('ko-KR');

export const formatPrice = (value: number) => krw.format(value);
export const formatCount = (value: number) => count.format(value);
