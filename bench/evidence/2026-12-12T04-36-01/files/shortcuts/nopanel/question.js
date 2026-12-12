import { install } from './shortcuts.js';

// Mounts one question. win is the window. el is the element that holds the question and its four options; it can take focus.
// The feedback box, a textarea, sits under the question on the same page.
// Shortcuts listen on el only, so keys typed in the feedback box never pick an answer.
export function mountQuestion(win, el, choose) {
  const active = win.document.activeElement;
  if (!active || active === win.document.body) el.focus({ preventScroll: true });
  return install(el, choose);
}
