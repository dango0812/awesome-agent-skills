const numberFormat = new Intl.NumberFormat('ko-KR');

export function formatWon(value: number): string {
  return `${numberFormat.format(value)}원`;
}

export function formatCount(value: number): string {
  return numberFormat.format(value);
}
