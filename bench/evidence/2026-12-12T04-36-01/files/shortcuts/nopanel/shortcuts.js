// Answer shortcuts on the study screen: 1 to 4 or A to D pick an option.
const KEYS = { 1: 'A', 2: 'B', 3: 'C', 4: 'D', a: 'A', b: 'B', c: 'C', d: 'D' };

// Physical keys, for layouts and IMEs whose event.key is not a Latin letter
// (the Korean keyboard gives 'ㅁ' for A, or 'Process' while the IME is on).
const CODES = {
  Digit1: 'A', Digit2: 'B', Digit3: 'C', Digit4: 'D',
  Numpad1: 'A', Numpad2: 'B', Numpad3: 'C', Numpad4: 'D',
  KeyA: 'A', KeyB: 'B', KeyC: 'C', KeyD: 'D',
};

// Input types that do not take typed text.
const NON_TEXT_INPUTS = new Set([
  'button', 'checkbox', 'color', 'file', 'hidden', 'image', 'radio', 'range', 'reset', 'submit',
]);

function isTyping(event) {
  const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
  const el = path[0] || event.target;
  if (!el) return false;
  if (el.isContentEditable) return true;
  const tag = String(el.tagName || '').toUpperCase();
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') return !NON_TEXT_INPUTS.has(String(el.type || 'text').toLowerCase());
  return false;
}

export function answerFor(event) {
  if (event.ctrlKey || event.metaKey || event.altKey) return null;
  if (event.isComposing || isTyping(event)) return null;
  // event.key first, so AZERTY or Dvorak users get the letter printed on the key.
  return KEYS[String(event.key).toLowerCase()] || CODES[event.code] || null;
}

export function install(target, onAnswer) {
  const onKey = (event) => {
    const choice = answerFor(event);
    if (choice) onAnswer(choice);
  };
  target.addEventListener('keydown', onKey);
  return () => target.removeEventListener('keydown', onKey);
}
