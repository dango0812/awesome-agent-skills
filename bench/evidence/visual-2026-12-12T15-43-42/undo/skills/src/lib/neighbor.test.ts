import { test } from 'node:test';
import assert from 'node:assert/strict';
import { neighborAfterRemoval } from './neighbor.ts';

test('neighborAfterRemoval prefers the next item', () => {
  assert.equal(neighborAfterRemoval(['a', 'b', 'c'], 'a'), 'b');
  assert.equal(neighborAfterRemoval(['a', 'b', 'c'], 'b'), 'c');
});

test('neighborAfterRemoval falls back to the previous item for the last one', () => {
  assert.equal(neighborAfterRemoval(['a', 'b', 'c'], 'c'), 'b');
});

test('neighborAfterRemoval returns null for the only item or an unknown id', () => {
  assert.equal(neighborAfterRemoval(['a'], 'a'), null);
  assert.equal(neighborAfterRemoval([], 'a'), null);
  assert.equal(neighborAfterRemoval(['a', 'b'], 'z'), null);
});
