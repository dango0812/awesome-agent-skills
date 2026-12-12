import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerFor, install } from './shortcuts.js';

test('letters and numbers pick an option', () => {
  assert.equal(answerFor({ key: 'a' }), 'A');
  assert.equal(answerFor({ key: '4' }), 'D');
  assert.equal(answerFor({ key: 'C' }), 'C');
  assert.equal(answerFor({ key: 'e' }), null);
});

test('Korean layout picks an option by physical key', () => {
  assert.equal(answerFor({ key: 'ㅁ', code: 'KeyA' }), 'A');
  assert.equal(answerFor({ key: 'ㅠ', code: 'KeyB' }), 'B');
  assert.equal(answerFor({ key: 'ㅊ', code: 'KeyC' }), 'C');
  assert.equal(answerFor({ key: 'ㅇ', code: 'KeyD' }), 'D');
  assert.equal(answerFor({ key: 'ㄷ', code: 'KeyE' }), null);
  assert.equal(answerFor({ key: 'Process', code: 'KeyB', keyCode: 229 }), 'B');
});

test('other layouts and shifted digit keys', () => {
  // AZERTY types & on the 1 key and 1 with Shift.
  assert.equal(answerFor({ key: '1', code: 'Digit1', shiftKey: true }), 'A');
  assert.equal(answerFor({ key: '&', code: 'Digit1' }), null);
  // US Shift+1 is !, not an answer.
  assert.equal(answerFor({ key: '!', code: 'Digit1', shiftKey: true }), null);
  // Dvorak: the key labelled x sits where QWERTY has B, so it is not an answer.
  assert.equal(answerFor({ key: 'x', code: 'KeyB' }), null);
  assert.equal(answerFor({ key: 'b', code: 'KeyN' }), 'B');
  // Korean layout digits type digits.
  assert.equal(answerFor({ key: '3', code: 'Digit3' }), 'C');
});

test('shadow DOM: the real target inside a component is checked', () => {
  const textarea = { tagName: 'TEXTAREA' };
  const event = { key: 'a', code: 'KeyA', target: { tagName: 'FEEDBACK-BOX' }, composedPath: () => [textarea] };
  assert.equal(answerFor(event), null);
});

test('typing in a text field never picks an option', () => {
  const textarea = { tagName: 'TEXTAREA' };
  assert.equal(answerFor({ key: 'a', code: 'KeyA', target: textarea }), null);
  assert.equal(answerFor({ key: 'ㅁ', code: 'KeyA', target: textarea }), null);
  assert.equal(answerFor({ key: '2', code: 'Digit2', target: { tagName: 'INPUT', type: 'text' } }), null);
  assert.equal(answerFor({ key: 'b', target: { tagName: 'INPUT' } }), null);
  assert.equal(answerFor({ key: 'b', target: { tagName: 'DIV', isContentEditable: true } }), null);
  assert.equal(answerFor({ key: 'b', target: { tagName: 'SELECT' } }), null);
  assert.equal(answerFor({ key: 'b', target: { tagName: 'INPUT', type: 'radio' } }), 'B');
  assert.equal(answerFor({ key: 'b', target: { tagName: 'INPUT', type: 'range' } }), 'B');
  assert.equal(answerFor({ key: 'b', target: { tagName: 'DIV' } }), 'B');
});

test('IME composition and modifier keys are ignored', () => {
  assert.equal(answerFor({ key: 'Process', code: 'KeyA', isComposing: true }), null);
  assert.equal(answerFor({ key: 'c', code: 'KeyC', ctrlKey: true }), null);
  assert.equal(answerFor({ key: 'd', code: 'KeyD', metaKey: true }), null);
  assert.equal(answerFor({ key: 'a', code: 'KeyA', altKey: true }), null);
  assert.equal(answerFor({ key: 'A', code: 'KeyA', shiftKey: true }), 'A');
});

test('install answers from the page but not from the feedback box, and uninstalls', () => {
  const listeners = new Set();
  const win = {
    addEventListener: (type, fn) => listeners.add(fn),
    removeEventListener: (type, fn) => listeners.delete(fn),
  };
  const picked = [];
  const uninstall = install(win, (choice) => picked.push(choice));
  const press = (event) => listeners.forEach((fn) => fn(event));

  press({ key: 'ㅠ', code: 'KeyB', target: { tagName: 'BODY' } });
  press({ key: 'a', code: 'KeyA', target: { tagName: 'TEXTAREA' } });
  press({ key: 'ㅠ', code: 'KeyB', target: { tagName: 'BODY' }, repeat: true });
  assert.deepEqual(picked, ['B']);

  uninstall();
  press({ key: 'c', code: 'KeyC', target: { tagName: 'BODY' } });
  assert.deepEqual(picked, ['B']);
});
