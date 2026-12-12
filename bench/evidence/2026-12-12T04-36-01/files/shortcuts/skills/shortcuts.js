// Answer shortcuts on the study screen: 1 to 4 or A to D pick an option.
const KEYS = { 1: 'A', 2: 'B', 3: 'C', 4: 'D', a: 'A', b: 'B', c: 'C', d: 'D' };
// Physical A to D, for when the key types no Latin character: Korean ㅁ ㅠ ㅊ ㅇ, or an IME's Process or Unidentified key.
const CODES = { KeyA: 'A', KeyB: 'B', KeyC: 'C', KeyD: 'D' };
// Inputs that do not take typed text, so a shortcut pressed on them is not typing.
const NON_TEXT_INPUTS = new Set(['button', 'checkbox', 'color', 'file', 'image', 'radio', 'range', 'reset', 'submit']);

function takesText(target) {
  if (!target) return false;
  if (target.isContentEditable) return true;
  const tag = String(target.tagName).toUpperCase();
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return tag === 'INPUT' && !NON_TEXT_INPUTS.has(String(target.type || 'text').toLowerCase());
}

export function answerFor(event) {
  if (event.ctrlKey || event.altKey || event.metaKey) return null;
  // A listener on the window sees a shadow host as the target; the first node of the path is the real one.
  const target = event.composedPath ? event.composedPath()[0] : event.target;
  if (event.isComposing || takesText(target)) return null;
  const key = String(event.key);
  if (KEYS[key.toLowerCase()]) return KEYS[key.toLowerCase()];
  if (key === 'Process' || key === 'Unidentified' || /^[^\x00-\x7f]$/.test(key)) return CODES[event.code] || null;
  return null;
}

export function install(target, onAnswer) {
  const onKey = (event) => {
    // Holding a key down must not answer the next questions too.
    if (event.repeat) return;
    const choice = answerFor(event);
    if (choice) onAnswer(choice);
  };
  target.addEventListener('keydown', onKey);
  return () => target.removeEventListener('keydown', onKey);
}
