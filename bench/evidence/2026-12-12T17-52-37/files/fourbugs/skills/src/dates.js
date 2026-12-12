// 0 is Sunday, 6 is Saturday.
export function isWeekend(date) {
  const day = date.getUTCDay();
  return day === 0 || day === 6;
}
