export const MAX_VISIBLE_TOASTS = 3;

// Adds a toast at the end. When the stack is full, the oldest ones are pushed out and returned,
// so the caller can settle them (an evicted undo toast must commit, since its undo button is gone).
export function pushToast<T>(list: readonly T[], toast: T, max = MAX_VISIBLE_TOASTS) {
  const next = [...list, toast];
  const overflow = Math.max(0, next.length - max);
  return { list: next.slice(overflow), evicted: next.slice(0, overflow) };
}
