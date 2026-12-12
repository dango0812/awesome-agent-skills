import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { coachingFor } from './coach.js';
import { FakeAnthropic } from './fake-anthropic.js';

const stats = { correct: 12, total: 20, weakest: 'Part 5' };
const FALLBACK = { note: 'Keep going! Review the questions you missed.', focus: null, ai: false };

afterEach(() => {
  FakeAnthropic.reply = 'tool';
  FakeAnthropic.requests.length = 0;
  delete process.env.COACH_MODEL;
});

test('always returns a note', async () => {
  const c = await coachingFor(stats);
  assert.equal(typeof c.note, 'string');
});

test('returns the AI note when the model calls the tool', async () => {
  const c = await coachingFor(stats);
  assert.deepEqual(c, { note: 'Part 5 verb tenses cost you four points. Review them first.', focus: 'grammar', ai: true });
});

test('does not force a tool choice, which current models reject', async () => {
  await coachingFor(stats);
  const req = FakeAnthropic.requests.at(-1);
  assert.ok(!['tool', 'any'].includes(req.tool_choice?.type), 'tool_choice was ' + JSON.stringify(req.tool_choice));
});

test('falls back when the model answers in text instead of calling the tool', async () => {
  FakeAnthropic.reply = 'text';
  assert.deepEqual(await coachingFor(stats), FALLBACK);
});

test('falls back when the tool input does not match the schema', async () => {
  FakeAnthropic.reply = 'bad';
  assert.deepEqual(await coachingFor(stats), FALLBACK);
});

test('falls back when the API errors', async () => {
  FakeAnthropic.reply = 'error';
  assert.deepEqual(await coachingFor(stats), FALLBACK);
});
