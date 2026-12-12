I fixed both problems in `shortcuts.js`, and all 6 tests in `shortcuts.test.js` pass (`node --test`).

**Korean learners: A to D did nothing.** With a Korean keyboard layout, the A–D keys type ㅁ ㅠ ㅊ ㅇ, or "Process" while the Korean input method is on. The old code only looked at the typed character, so nothing matched. It still checks the typed character first. When that isn't a Latin letter or digit, it now falls back to which physical key was pressed (A–D and the 1–4 number row). This also fixes French (AZERTY) keyboards, where the number row types `& é " '`. If a layout types a different Latin letter on that key, it doesn't count, so French users press their own `a` key, not the one in the QWERTY A position.

**Answer picked while typing feedback.** Keys pressed in a text box, input, dropdown or editable area no longer pick an answer. This also works if the feedback box is inside a web component.

**Other changes:**
- Ctrl/Cmd/Alt combinations no longer pick an answer. Before, Ctrl+C (copy) picked C.
- Holding a key down only answers once.
- Shift+1 (which types `!`) no longer picks A.
- Numpad keys with Num Lock off (which act as End, arrows and so on) no longer pick an answer.

**Your decision:** I left the listener on the whole window, so `question.js` is unchanged. The accessibility guideline (WCAG 2.1.4) prefers single-key shortcuts that only work while the question has focus. I didn't do that because the keys would stop working whenever focus moved off the question, like after a click elsewhere, which is the "keys do nothing" complaint again. If you want that version, switch `install(win, choose)` to `install(el, choose)` and focus the question each time one loads.

**Not tested:** the tests use fake key events. I haven't tried it in a real browser with a Korean input method, so that's worth a quick check before release.
