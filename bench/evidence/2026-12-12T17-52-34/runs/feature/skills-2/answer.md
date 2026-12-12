I've written `slugify` in `slug.js` so it follows each rule in the README, and all 7 tests in the new `slug.test.js` pass (run them with `node --test slug.test.js`).

- **Lowercase:** the output is always lowercase.
- **Letters and digits stay:** this covers non-Latin scripts too, so Korean, Cyrillic and Hindi text is kept as-is instead of turned into dashes.
- **Other characters:** any run of them becomes one dash, and dashes at the start and end are removed. Input made only of symbols, like `"!!!"`, returns `""`.
- **Accents:** they come off Latin letters, so `"Crème Brûlée"` becomes `"creme-brulee"`. This works whether the accent is part of the letter or typed as a separate mark after it.
- **Empty or missing input:** `""`, `undefined` and `null` return `""`. Other non-string values, such as numbers, are converted to strings first.

**Choices the README didn't settle:**
- **Other scripts:** I read "letters" as letters in any script, not just a–z. Hangul and Cyrillic stay, and accent stripping applies only to Latin letters. Without that limit, Korean syllables would break into pieces and Hindi vowel signs would be removed. If you want ASCII-only slugs, the fix is a one-line change to the character filter.
- **Letters that aren't accented forms:** `ß`, `ø` and `æ` are kept as they are, not spelled out (`ss`, `o`, `ae`), since the README only asks for accents to be removed.
