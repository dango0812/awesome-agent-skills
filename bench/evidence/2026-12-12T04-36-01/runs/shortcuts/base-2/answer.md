I fixed both problems in `shortcuts.js`, and all 5 tests pass. I haven't tried it with a real Korean keyboard in a browser; the tests use simulated key presses.

**Korean learners:** with the Hangul layout on, the browser reports the letter typed (`'ㅁ'`, `'ㅠ'`, …) or `'Process'` instead of `a`–`d`, so nothing matched. Now, when the key doesn't type a plain English character, the code checks which physical key was pressed instead (A–D, the 1–4 number row, or the 1–4 number pad). When it does type one, the code still goes by that character. That keeps French (AZERTY) and Dvorak keyboards working: the key that types "a" still picks A, wherever it sits.

**Typing in the feedback box:** shortcuts are now ignored while the cursor is in any text field, including the feedback box and any editable area. They're also ignored while Korean text is still being composed. I also stopped shortcuts firing when Ctrl, Cmd or Alt is held, so copying text with Ctrl+C no longer picks option C.

I added tests for each case to `shortcuts.test.js`. `question.js` didn't need any changes.
