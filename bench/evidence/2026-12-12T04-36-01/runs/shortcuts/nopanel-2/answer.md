I fixed both shortcut problems in `shortcuts.js`. All 7 tests pass (`node --test`), but I haven't tried it in a real browser with a Korean keyboard.

**A to D doing nothing with a Korean keyboard.** With the Korean input method on, the browser reports the key as a Hangul letter (`ㅁ`, `ㅠ`, `ㅊ`, `ㅇ`) or as `Process`, so it never matched `a` to `d`. Now, when the key isn't a Latin letter, the shortcut is chosen by the physical key position instead (A to D, 1 to 4, and numpad 1 to 4). Latin layouts still go by the letter they type. On a French (AZERTY) keyboard, for example, the key in the A position types `q` and still doesn't pick anything. The numpad with Num Lock off doesn't pick anything either.

**Answers picked while typing feedback.** Keys pressed in the feedback box are now ignored. The same applies to text inputs, dropdowns, editable regions and keys pressed while Korean text is still being composed. Shortcuts still work on the question itself, on option buttons and on radio buttons. I also made shortcuts ignore Ctrl, Cmd and Alt combinations. Before, Ctrl+C to copy would have picked C.

I added tests for each of these cases in `shortcuts.test.js`. `question.js` is unchanged.

**Decision for you:** the shortcuts still listen on the whole window, so they work even when nothing is focused. The stricter accessibility approach is to listen only on the question element, which you can focus. That would remove any chance of a stray key picking an answer, but learners would have to click or tab into the question first. I kept the current behaviour; it's a one-line change in `question.js` if you want the stricter version.
