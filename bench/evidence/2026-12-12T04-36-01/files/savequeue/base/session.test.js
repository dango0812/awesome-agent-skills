import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSession } from './session.js';

test('answers given offline are saved when the network is back', async () => {
  const store = { items: new Set(['q1', 'q2']), attempts: [] };
  const net = { down: true, busy: 0, lost: 0 };
  const s = createSession(store, net);
  await s.answer({ id: 'a1', itemId: 'q1', choice: 'B' });
  net.down = false;
  await s.answer({ id: 'a2', itemId: 'q2', choice: 'C' });
  assert.deepEqual(store.attempts.map((a) => a.id), ['a1', 'a2']);
  assert.equal(s.canGoNext(), true);
});

test('an answer to a question removed from the book does not block later answers', async () => {
  const store = { items: new Set(['q1', 'q2', 'q3']), attempts: [] };
  const net = { down: false, busy: 0, lost: 0 };
  const s = createSession(store, net);
  store.items.delete('q1');
  assert.equal(await s.answer({ id: 'a1', itemId: 'q1', choice: 'B' }), false);
  assert.equal(s.canGoNext(), true);
  assert.equal(await s.answer({ id: 'a2', itemId: 'q2', choice: 'C' }), true);
  net.down = true;
  await s.answer({ id: 'a3', itemId: 'q3', choice: 'A' });
  assert.equal(s.canGoNext(), false);
  net.down = false;
  store.items.delete('q3');
  await s.answer({ id: 'a4', itemId: 'q2', choice: 'D' });
  assert.deepEqual(store.attempts.map((a) => a.id), ['a2', 'a4']);
  assert.equal(s.canGoNext(), true);
});
