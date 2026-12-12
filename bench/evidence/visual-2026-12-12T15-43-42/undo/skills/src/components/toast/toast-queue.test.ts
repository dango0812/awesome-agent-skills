import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pushToast } from './toast-queue.ts';

test('pushToast keeps every toast while under the cap', () => {
  assert.deepEqual(pushToast([], 'a', 3), { list: ['a'], evicted: [] });
  assert.deepEqual(pushToast(['a', 'b'], 'c', 3), { list: ['a', 'b', 'c'], evicted: [] });
});

test('pushToast evicts the oldest toast when the cap is exceeded', () => {
  assert.deepEqual(pushToast(['a', 'b', 'c'], 'd', 3), { list: ['b', 'c', 'd'], evicted: ['a'] });
});

test('pushToast evicts several when the list is already over a lowered cap', () => {
  assert.deepEqual(pushToast(['a', 'b', 'c'], 'd', 1), { list: ['d'], evicted: ['a', 'b', 'c'] });
});

test('pushToast does not mutate the input', () => {
  const list = ['a'];
  pushToast(list, 'b', 1);
  assert.deepEqual(list, ['a']);
});
