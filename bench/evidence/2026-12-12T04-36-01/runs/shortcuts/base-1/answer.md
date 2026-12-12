I fixed both problems in `shortcuts.js`, and all 5 tests pass. I haven't tried it in a real browser with a Korean keyboard; the tests use simulated key events.

**Korean keyboards:** The A key types `'ㅁ'` on a Korean keyboard, so the old check for "a" never matched. The shortcuts now go by which physical key was pressed (`event.code`), so A–D and 1–4 work on any keyboard layout. I also added the number-pad 1–4 keys. If a browser doesn't report the physical key, it falls back to the old check on the typed character.

**Feedback box:** Shortcuts are now ignored when the cursor is in a place you type into: a textarea, a text input, a dropdown or editable text. They're also ignored while the Korean keyboard is still assembling a syllable. They still work when the question, an option or a radio button has focus.

**One extra change:** Ctrl/Cmd/Alt combinations no longer pick an answer, so Ctrl+C to copy won't choose C.

`question.js` didn't need changes. `shortcuts.test.js` now covers the Korean keyboard, the feedback box, Ctrl+C, and shortcuts still working when an option has focus.
