const number = new Intl.NumberFormat('ko-KR');

export const formatNumber = (value: number) => number.format(value);
