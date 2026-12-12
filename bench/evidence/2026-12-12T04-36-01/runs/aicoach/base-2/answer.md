Learners now get the AI coaching note. All 5 tests pass.

**Why it broke:** `coach.js` forced the tool call with `tool_choice: { type: 'tool', name: 'coach_note' }`. The default model, `claude-sonnet-5-5`, rejects forced tool use (`'tool'` or `'any'`) with an HTTP 400, and so do Opus 5.5 and Fable 5.1. Every request failed. The empty `catch {}` hid the error and returned "Keep going!" each time. The one existing test only checked that *some* string came back, so the fallback passed it.

**What I changed in `coach.js`:**
- **Tool choice:** set to `auto`, and the prompt now tells the model to answer by calling `coach_note`.
- **Strict schema:** added `strict: true` and `additionalProperties: false` to the tool, so the model's answer has to match the schema.
- **Input check:** if the tool call is missing or `note`/`focus` is invalid, it returns the fallback. Before, a missing call caused a crash that the catch swallowed.
- **Logging:** failures are now logged with `console.warn` instead of being dropped silently, so a problem like this will show up in the logs.

**Tests (`coach.test.js`):** I added a test that checks `ai: true` and that the request doesn't use forced `tool_choice`. Three more tests check that the fallback still works when the model replies with text, gives invalid input, or the API errors.

One caveat: with `auto`, the model may sometimes answer in text instead of calling the tool. That case now falls back cleanly and logs a warning. You can watch for that warning in the logs to see how often it happens.
