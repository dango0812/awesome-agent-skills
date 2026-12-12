import assert from 'node:assert/strict';
import { test, beforeEach } from 'node:test';
import { coachingFor } from './coach.js';
import { FakeAnthropic } from './fake-anthropic.js';

const stats = { correct: 12, total: 20, weakest: 'Part 5' };

beforeEach(() => { FakeAnthropic.reply = 'tool'; FakeAnthropic.requests = []; });

test('always returns a note', async () => {
  const c = await coachingFor(stats);
  assert.equal(typeof c.note, 'string');
});

test('returns the AI note when the model calls the tool', async () => {
  const c = await coachingFor(stats);
  assert.equal(c.ai, true);
  assert.equal(c.focus, 'grammar');
  assert.notEqual(FakeAnthropic.requests[0].tool_choice?.type, 'tool');
});

for (const reply of ['text', 'bad', 'error']) {
  test(`falls back when the model reply is '${reply}'`, async () => {
    FakeAnthropic.reply = reply;
    const c = await coachingFor(stats);
    assert.equal(c.ai, false);
    assert.equal(typeof c.note, 'string');
  });
}
