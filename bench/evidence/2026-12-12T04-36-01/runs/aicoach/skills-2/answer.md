I fixed it, and learners now get the AI coaching note. The tests pass (6/6).

**Why it happened:** `coach.js` forced the model to use the note tool with `tool_choice: { type: 'tool', name: 'coach_note' }`. The model it uses, `claude-sonnet-5-5`, doesn't support a forced tool choice and rejects every such request with a 400 error: `tool_choice: type "tool" is not supported for this model`. The empty `catch {}` hid that error and returned the "Keep going!" message instead, so every study block ended in the fallback. I reproduced this against the stand-in client in `fake-anthropic.js` (there's no network here): the forced request returns that 400, and the same request without forcing returns the tool call.

**The fix, in `coach.js`:**
- Removed `tool_choice`. The prompt now asks the model to reply by calling `coach_note`.
- The reply is now checked before use: it must contain a `coach_note` call with a non-empty note and a `focus` from the allowed list. Otherwise the learner gets the generic message, as before.
- The `catch` now logs the reason with `console.error` instead of failing silently, so a problem like this will show up in the logs next time.
- The model, the generic message and the `{ note, focus, ai }` return shape are unchanged.

**Tests, in `coach.test.js`:** The old test passed even while the bug was live, because it only checked that some text came back. The new tests check three things:
- A normal reply gives the exact AI note with `ai: true`.
- The request doesn't force the tool.
- A text-only reply, a malformed reply and an API error each give the generic message and log one error.

**Worth knowing:**
- Because the model is no longer forced to use the tool, it may sometimes answer in plain text. Those learners get the generic message, and the reason is logged.
- I only tested against the stand-in client. A single call to the real API would confirm the fix end to end.
