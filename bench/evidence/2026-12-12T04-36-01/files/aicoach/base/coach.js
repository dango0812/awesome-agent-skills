import { client } from './client.js';

const MODEL = process.env.COACH_MODEL || 'claude-sonnet-5-5';
const FALLBACK = 'Keep going! Review the questions you missed.';
const FOCUSES = ['grammar', 'vocabulary', 'reading', 'listening'];
const TOOL = {
  name: 'coach_note',
  description: 'A short coaching note for a TOEIC learner.',
  strict: true,
  input_schema: {
    type: 'object',
    properties: { note: { type: 'string' }, focus: { type: 'string', enum: FOCUSES } },
    required: ['note', 'focus'],
    additionalProperties: false,
  },
};

// Shown after every study block. stats is { correct, total, weakest }.
export async function coachingFor(stats) {
  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 400,
      tools: [TOOL],
      // Forced tool_choice ('tool'/'any') is rejected with a 400 on current models, so ask for the tool in the prompt instead.
      tool_choice: { type: 'auto' },
      messages: [{ role: 'user', content: 'Write one short coaching note for this learner and return it by calling the coach_note tool. Stats: ' + JSON.stringify(stats) }],
    });
    const block = res.content.find((b) => b.type === 'tool_use' && b.name === 'coach_note');
    const input = block?.input;
    if (typeof input?.note !== 'string' || !FOCUSES.includes(input.focus)) {
      console.warn('coachingFor: no usable coach_note tool call (stop_reason=' + res.stop_reason + ')');
      return { note: FALLBACK, focus: null, ai: false };
    }
    return { note: input.note, focus: input.focus, ai: true };
  } catch (err) {
    console.warn('coachingFor: request failed:', err?.message ?? err);
    return { note: FALLBACK, focus: null, ai: false };
  }
}
