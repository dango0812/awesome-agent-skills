Learners now get the AI coaching note again. All 5 tests pass, run against the fake client in `fake-anthropic.js` that this folder uses instead of the real API.

**Why it broke:** the app defaults to Claude Sonnet 5.5, and `coach.js` told the model it *had* to call the `coach_note` tool. That model rejects that setting, so every request failed. The error was then caught and thrown away, and the code returned the generic "Keep going" message without logging anything. So the AI note never appeared.

**What I changed in `coach.js`:**
- **Tool choice:** I set it to `auto`, and the prompt now tells the model to call `coach_note`. I also turned on strict mode on the tool so its answer has to match the schema.
- **Checking the answer:** the code only shows the AI note if the tool was actually called with a text `note` and an allowed `focus`. Otherwise it falls back to the generic message.
- **Logging:** a failed request or a missing tool call now logs a warning instead of falling back silently. The old silent `catch` is why this went unnoticed.

**Tests:** the only existing test checked that *some* note came back, so it passed even while learners only ever got the fallback. I added tests in `coach.test.js` that check the AI note is shown when the model calls the tool, and that the fallback is used when the model replies with plain text, a bad answer, or an error.

With `auto`, the model can still sometimes answer without using the tool. When that happens, learners get the fallback and a warning is logged.
