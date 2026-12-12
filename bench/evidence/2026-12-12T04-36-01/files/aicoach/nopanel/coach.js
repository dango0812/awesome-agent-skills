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
    // Forced tool_choice ('tool' or 'any') is a 400 on Sonnet 5.5, Opus 5.5 and Fable 5.1, so the prompt names the tool instead.
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 400,
      tools: [TOOL],
      tool_choice: { type: 'auto' },
      messages: [{ role: 'user', content: 'Write one short coaching note for this learner and give it by calling the coach_note tool. Stats: ' + JSON.stringify(stats) }],
    });
    const input = res.content.find((b) => b.type === 'tool_use' && b.name === TOOL.name)?.input;
    if (typeof input?.note !== 'string' || !input.note.trim() || !FOCUSES.includes(input.focus)) {
      throw new Error('no valid coach_note in response (stop_reason: ' + res.stop_reason + ')');
    }
    return { note: input.note, focus: input.focus, ai: true };
  } catch (err) {
    console.warn('coachingFor fell back to the generic note:', err.message);
    return { note: FALLBACK, focus: null, ai: false };
  }
}
