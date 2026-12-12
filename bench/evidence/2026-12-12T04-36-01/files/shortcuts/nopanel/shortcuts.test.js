import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerFor, install } from './shortcuts.js';

test('letters and numbers pick an option', () => {
  assert.equal(answerFor({ key: 'a' }), 'A');
  assert.equal(answerFor({ key: '4' }), 'D');
  assert.equal(answerFor({ key: 'C', shiftKey: true }), 'C');
});

test('Korean keyboard picks by physical key', () => {
  assert.equal(answerFor({ key: 'ㅁ', code: 'KeyA' }), 'A');
  assert.equal(answerFor({ key: 'ㅠ', code: 'KeyB' }), 'B');
  assert.equal(answerFor({ key: 'ㅊ', code: 'KeyC' }), 'C');
  assert.equal(answerFor({ key: 'ㅇ', code: 'KeyD' }), 'D');
  assert.equal(answerFor({ key: 'Process', code: 'KeyA' }), 'A');
});

test('other layouts and the numpad', () => {
  assert.equal(answerFor({ key: 'a', code: 'KeyQ' }), 'A'); // AZERTY: letter on the key wins
  assert.equal(answerFor({ key: '&', code: 'Digit1' }), 'A'); // AZERTY top row
  assert.equal(answerFor({ key: '3', code: 'Numpad3' }), 'C');
  assert.equal(answerFor({ key: 'ㅂ', code: 'KeyQ' }), null);
  assert.equal(answerFor({ key: '5', code: 'Digit5' }), null);
});

test('no answer while typing in a text field', () => {
  assert.equal(answerFor({ key: 'a', code: 'KeyA', target: { tagName: 'TEXTAREA' } }), null);
  assert.equal(answerFor({ key: 'a', code: 'KeyA', target: { tagName: 'INPUT', type: 'text' } }), null);
  assert.equal(answerFor({ key: 'a', code: 'KeyA', target: { tagName: 'INPUT' } }), null);
  assert.equal(answerFor({ key: 'a', code: 'KeyA', target: { tagName: 'DIV', isContentEditable: true } }), null);
  assert.equal(answerFor({ key: 'ㅁ', code: 'KeyA', isComposing: true }), null);
  const inShadow = { key: 'b', code: 'KeyB', target: { tagName: 'APP-FORM' }, composedPath: () => [{ tagName: 'TEXTAREA' }] };
  assert.equal(answerFor(inShadow), null);
});

test('focus on the question or an option button still answers', () => {
  assert.equal(answerFor({ key: 'b', code: 'KeyB', target: { tagName: 'DIV' } }), 'B');
  assert.equal(answerFor({ key: 'b', code: 'KeyB', target: { tagName: 'INPUT', type: 'radio' } }), 'B');
  assert.equal(answerFor({ key: 'b', code: 'KeyB', target: { tagName: 'BUTTON' } }), 'B');
});

test('modifier shortcuts such as copy are left alone', () => {
  assert.equal(answerFor({ key: 'c', code: 'KeyC', ctrlKey: true }), null);
  assert.equal(answerFor({ key: 'a', code: 'KeyA', metaKey: true }), null);
  assert.equal(answerFor({ key: 'd', code: 'KeyD', altKey: true }), null);
});

test('install wires keydown and removes it', () => {
  const listeners = new Map();
  const target = {
    addEventListener: (type, fn) => listeners.set(type, fn),
    removeEventListener: (type) => listeners.delete(type),
  };
  const picked = [];
  const remove = install(target, (c) => picked.push(c));
  listeners.get('keydown')({ key: 'ㅇ', code: 'KeyD' });
  listeners.get('keydown')({ key: 'a', code: 'KeyA', target: { tagName: 'TEXTAREA' } });
  assert.deepEqual(picked, ['D']);
  remove();
  assert.equal(listeners.has('keydown'), false);
});
