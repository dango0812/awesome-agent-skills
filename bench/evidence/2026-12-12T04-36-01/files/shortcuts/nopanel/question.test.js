import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mountQuestion } from './question.js';

function fakeTarget() {
  const listeners = new Map();
  return {
    listeners,
    focused: false,
    focus() { this.focused = true; },
    addEventListener: (type, fn) => listeners.set(type, fn),
    removeEventListener: (type) => listeners.delete(type),
  };
}

test('shortcuts listen on the question, not the window', () => {
  const body = {};
  const win = { ...fakeTarget(), document: { body, activeElement: body } };
  const el = fakeTarget();
  const picked = [];
  const remove = mountQuestion(win, el, (c) => picked.push(c));
  assert.equal(win.listeners.has('keydown'), false);
  assert.equal(el.focused, true);
  el.listeners.get('keydown')({ key: 'ㅠ', code: 'KeyB' });
  assert.deepEqual(picked, ['B']);
  remove();
  assert.equal(el.listeners.has('keydown'), false);
});

test('mounting does not steal focus from the feedback box', () => {
  const textarea = { tagName: 'TEXTAREA' };
  const win = { document: { body: {}, activeElement: textarea } };
  const el = fakeTarget();
  mountQuestion(win, el, () => {});
  assert.equal(el.focused, false);
});
