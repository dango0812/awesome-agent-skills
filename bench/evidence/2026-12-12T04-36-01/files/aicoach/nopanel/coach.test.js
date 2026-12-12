import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { coachingFor } from './coach.js';
import { FakeAnthropic } from './fake-anthropic.js';

const STATS = { correct: 12, total: 20, weakest: 'Part 5' };

afterEach(() => {
  FakeAnthropic.reply = 'tool';
  FakeAnthropic.requests = [];
});

test('always returns a note', async () => {
  const c = await coachingFor(STATS);
  assert.equal(typeof c.note, 'string');
});

test('returns the AI note on the default model', async () => {
  const c = await coachingFor(STATS);
  assert.deepEqual(c, { note: 'Part 5 verb tenses cost you four points. Review them first.', focus: 'grammar', ai: true });
});

test('does not force tool_choice, which this model rejects', async () => {
  await coachingFor(STATS);
  const req = FakeAnthropic.requests.at(-1);
  assert.ok(!['tool', 'any'].includes(req.tool_choice?.type));
  assert.equal(req.tools[0].strict, true);
});

for (const reply of ['text', 'bad', 'error']) {
  test(`falls back when the model reply is '${reply}'`, async () => {
    FakeAnthropic.reply = reply;
    const c = await coachingFor(STATS);
    assert.deepEqual(c, { note: 'Keep going! Review the questions you missed.', focus: null, ai: false });
  });
}
