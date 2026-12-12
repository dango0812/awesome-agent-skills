I found the cause and fixed it. With the fix, learners get the AI coaching note on the default model.

**Why it happened:** In `coach.js`, the call forced the tool with `tool_choice: { type: 'tool', name: 'coach_note' }`. The default model, `claude-sonnet-5-5`, doesn't allow forced tool choice and rejects the request with a 400 error. Opus 5.5 and Fable 5.1 reject it the same way. The empty `catch {}` hid that error and returned the "Keep going" fallback every time, so nobody saw the error. I reproduced the 400 before changing anything.

**Fix (`coach.js`):**
- **Tool choice:** the call now uses `tool_choice: { type: 'auto' }`, and the prompt tells the model to answer by calling `coach_note`.
- **Strict tool:** the tool is now marked `strict: true` with `additionalProperties: false`, so the model's answer has to match the schema.
- **Checking the reply:** the code now checks for a `coach_note` call with a non-empty `note` and a valid `focus`. Before, a malformed reply would have crashed with a `TypeError` (no tool call) or been shown with `ai: true` (e.g. `note: 42`). Now both fall back to the generic note.
- **Logging:** the catch still returns the fallback, but it now logs why with `console.warn`, so a failure like this won't be hidden again.

**Tests (`coach.test.js`):** I added regression tests for:
- the real AI note coming back on the default model;
- the request not forcing a tool;
- falling back when the model replies with plain text, a malformed tool call, or an overloaded (529) error.

The first two failed on the old code and passed after the fix. All 6 tests pass. I also ran it with `COACH_MODEL` set to Opus 5.5, Fable 5.1 and Haiku 5.5, and each returned the AI note.

**What I couldn't check:** these runs use the project's stand-in client in `fake-anthropic.js`, not the real API. With `auto`, the real model could still occasionally reply in plain text instead of calling the tool. That case is tested and shows the generic note. If production logs show it happening often, the fix is to switch to structured outputs (`output_config.format`).
