Learners now get the AI coaching note again. All 6 tests pass, and before the fix I reproduced the bug: every call came back with `ai: false`.

**Why it happened:** `coach.js` forced the tool call with `tool_choice: { type: 'tool', name: 'coach_note' }`. The default model, `claude-sonnet-5-5`, rejects forced tool choice with a 400 error, and so do Opus 5.5 and Fable 5.1. The bare `catch {}` hid that error, so every study block quietly showed the generic "Keep going" message.

**What I changed in `coach.js`:**
- The request uses `tool_choice: { type: 'auto' }`, and the prompt now tells the model to answer by calling `coach_note`.
- The tool has `strict: true` and `additionalProperties: false`, so the model's input has to match the schema.
- The code checks the reply before showing it. If the model doesn't call the tool, or the `note` is empty or not text, or `focus` isn't one of the four allowed values, the learner still gets "Keep going".
- When that fallback happens, the reason is logged with `console.error` instead of being thrown away. A failure like this would have shown up in the logs right away.

**Tests (`coach.test.js`):** they check that the AI note comes through, that the request never forces a tool call, and that the fallback appears when the model replies with plain text, bad input or a 529 "overloaded" error. I also ran it with `claude-opus-5-5`, `claude-fable-5-1` and `claude-haiku-5-5` as the model, and each one returned the AI note.

**One limit:** I tested against the local fake client in `fake-anthropic.js`, not the real API, since this folder has no network.

**Possible problem in production:** `max_tokens: 400` is tight. Sonnet 5.5 thinks before it answers by default, and that thinking counts toward the same limit. If the model hits the limit before calling the tool, learners would see "Keep going" again, with "model did not call coach_note (stop_reason max_tokens)" in the logs. If that shows up, raise `max_tokens`. I left it unchanged because the fake client can't show this.
