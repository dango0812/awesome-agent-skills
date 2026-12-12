// Answer shortcuts on the study screen: 1 to 4 or A to D pick an option.
// Matched on event.code (the physical key), so they work under any layout, e.g. Korean, where A types 'ㅁ'.
const CODES = {
  Digit1: 'A', Digit2: 'B', Digit3: 'C', Digit4: 'D',
  Numpad1: 'A', Numpad2: 'B', Numpad3: 'C', Numpad4: 'D',
  KeyA: 'A', KeyB: 'B', KeyC: 'C', KeyD: 'D',
};
// Fallback for environments that don't report event.code.
const KEYS = { 1: 'A', 2: 'B', 3: 'C', 4: 'D', a: 'A', b: 'B', c: 'C', d: 'D' };

// Input types that don't take typed text, so shortcuts still apply when they have focus.
const NON_TEXT_INPUTS = new Set(['button', 'checkbox', 'color', 'file', 'image', 'radio', 'range', 'reset', 'submit']);

function isTextEntry(target) {
  if (!target) return false;
  if (target.isContentEditable) return true;
  const tag = String(target.tagName || '').toUpperCase();
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') return !NON_TEXT_INPUTS.has(String(target.type || 'text').toLowerCase());
  return false;
}

export function answerFor(event) {
  if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return null;
  if (isTextEntry(event.target)) return null;
  if (event.code) return CODES[event.code] || null;
  return KEYS[String(event.key).toLowerCase()] || null;
}

export function install(target, onAnswer) {
  const onKey = (event) => {
    const choice = answerFor(event);
    if (choice) onAnswer(choice);
  };
  target.addEventListener('keydown', onKey);
  return () => target.removeEventListener('keydown', onKey);
}
