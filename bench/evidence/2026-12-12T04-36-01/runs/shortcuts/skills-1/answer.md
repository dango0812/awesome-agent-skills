I fixed both shortcut bugs in `shortcuts.js`. The 7 tests in `node --test shortcuts.test.js` pass; before the fix they reproduced both bugs. I haven't tried it in a real browser with a Korean keyboard.

**Korean learners: A to D did nothing.** The code read the typed character, and with a Korean keyboard pressing A types `ㅁ`, not `a`. Now, when a key types a non-Latin character (or the input method reports it as `Process` or `Unidentified`), the code falls back to the physical key, so A to D work on the Korean layout. 1 to 4 already worked there, because those keys type digits.

**Answers picked while typing feedback.** The shortcuts listened to every keypress on the page, including ones in the feedback textarea. They now ignore keys typed into a textarea, a text input, a dropdown or editable content. They also ignore keys typed during IME composition and into a text field inside a web component. Keys pressed on radio buttons or checkboxes still pick an answer.

**Other changes from review:**
- Ctrl, Alt or Cmd combinations, such as Ctrl+C, no longer pick an answer.
- Holding a key down answers once. Before, it kept firing and could answer the next questions too.
- Shift+1 (`!`) on a US keyboard no longer counts as A. On a French (AZERTY) keyboard, typing a 1 there takes Shift anyway, so 1 to 4 still work.
- On Dvorak and similar layouts, the letter printed on the key is what counts, not the key's position.

**Decision for you:** I left the listener on the whole window, so `question.js` is unchanged. One alternative was to listen only on the question element, which its comment says can take focus. The accessibility rule for single-key shortcuts (WCAG 2.1.4) prefers that. But the shortcuts would stop working whenever focus leaves the question, which is the same "does nothing" complaint. Making it work would mean moving focus into the question each time one loads. Three of four reviewers flagged that risk, so I didn't do it. If you need strict 2.1.4 compliance, the other options are an off switch or a remap setting.

**Not covered:**
- The tests use fake key events, not a real browser.
- `mountQuestion` still ignores its `el` argument and has no test; that was already the case before.
