I've implemented `slugify` in `slug.js` to follow every rule in the README, and all 9 tests in the new test file pass (`node --test slug.test.js`).

- **Basic rules:** text is lowercased, letters and digits stay, and any run of other characters becomes one dash. Dashes are trimmed from the start and end. `null`, `undefined` and `""` return `""`.
- **Accents:** accented Latin letters lose their accent, so `Crème brûlée` becomes `creme-brulee`. This also works when the accent is typed as a separate combining character, as in `Muñoz` → `munoz`.

**Where the README was open, I chose:**
- **Other alphabets:** I read "letters stay" as any letter, not just a–z. Cyrillic, Korean and Hindi come through unchanged (`Привет мир` → `привет-мир`). Only accents on Latin letters are removed, because in scripts like Hindi the marks are part of the word and removing them would garble it.
- **Letters without a separate accent:** Latin letters like `ł`, `ø` and `ß` stay as they are (`Straße` → `straße`).
- **Emoji and apostrophes:** emoji and symbols count as separators (`I ❤️ JS 🚀` → `i-js`). Apostrophes become dashes, so `rock'n'roll` → `rock-n-roll`, since the README says any other character becomes a dash.
- **Digits:** only ordinary digits like 0–9 count. Symbols such as `½` or `²` become dashes.

If you want ASCII-only slugs (`ł` → `l`, `ß` → `ss`, other alphabets transliterated), that needs a lookup table or a library.

`package.json` has no `test` script, so I didn't add one; the tests run with the `node --test` command above.
