I fixed both problems, and all 9 tests pass with `node --test`. I checked them with simulated key events only, not in a real browser with a Korean keyboard.

**Why A to D did nothing for Korean learners.** The code only looked at the character each key types. With the Korean keyboard on, the A key types `ㅁ` (B is `ㅠ`, C is `ㅊ`, D is `ㅇ`), and on Windows the browser sometimes reports just `Process`. None of those matched. Now, if the character doesn't match, the code checks which key was physically pressed (A to D, 1 to 4 and numpad 1 to 4). It still checks the character first, so French (AZERTY) and Dvorak keyboards follow the letter printed on the key.

**Why typing feedback picked an answer.** The shortcuts listened to key presses on the whole page, including the feedback box. I fixed this in two ways:
- **Scoped to the question:** `question.js` now listens on the question element instead of the window. This also follows the accessibility guideline that single-key shortcuts should only work while their component has focus.
- **Ignored while typing:** `shortcuts.js` now ignores key presses in any text field (textarea, text input, select, editable text) and while a Korean syllable is still being composed.

Ctrl, Alt and Cmd combinations are also ignored now, so copying with Ctrl+C no longer picks C.

**One behavior change to know about.** Because the shortcuts now only work while the question has focus, `mountQuestion` puts focus on the question when it loads, unless focus is already somewhere else, such as the feedback box. If a learner clicks elsewhere on the page, they need to click or Tab back to the question before the keys work again.

The new tests are in `shortcuts.test.js` and `question.test.js`. The test for the Korean keys failed on the old code and passes now.
