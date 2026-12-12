import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerFor } from './shortcuts.js';

test('letters and numbers pick an option', () => {
  assert.equal(answerFor({ key: 'a' }), 'A');
  assert.equal(answerFor({ key: '4' }), 'D');
  assert.equal(answerFor({ key: 'a', code: 'KeyA' }), 'A');
  assert.equal(answerFor({ key: '4', code: 'Digit4' }), 'D');
  assert.equal(answerFor({ key: '2', code: 'Numpad2' }), 'B');
});

test('works with a Korean keyboard layout', () => {
  assert.equal(answerFor({ key: 'ㅁ', code: 'KeyA' }), 'A');
  assert.equal(answerFor({ key: 'ㅠ', code: 'KeyB' }), 'B');
  assert.equal(answerFor({ key: 'ㅊ', code: 'KeyC' }), 'C');
  assert.equal(answerFor({ key: 'ㅇ', code: 'KeyD' }), 'D');
});

test('ignores keys typed into text fields', () => {
  assert.equal(answerFor({ key: 'a', code: 'KeyA', target: { tagName: 'TEXTAREA' } }), null);
  assert.equal(answerFor({ key: 'b', code: 'KeyB', target: { tagName: 'INPUT', type: 'text' } }), null);
  assert.equal(answerFor({ key: 'c', code: 'KeyC', target: { tagName: 'DIV', isContentEditable: true } }), null);
  assert.equal(answerFor({ key: 'ㅁ', code: 'KeyA', isComposing: true }), null);
});

test('still works when an option or the question has focus', () => {
  assert.equal(answerFor({ key: 'a', code: 'KeyA', target: { tagName: 'DIV' } }), 'A');
  assert.equal(answerFor({ key: 'b', code: 'KeyB', target: { tagName: 'INPUT', type: 'radio' } }), 'B');
});

test('ignores modified keys such as Ctrl+C', () => {
  assert.equal(answerFor({ key: 'c', code: 'KeyC', ctrlKey: true }), null);
  assert.equal(answerFor({ key: 'c', code: 'KeyC', metaKey: true }), null);
});
