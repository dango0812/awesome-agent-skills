I've implemented `slugify` in `slug.js` and it does what the README describes.

How it works: it removes accents (so "Crème brûlée" becomes `creme-brulee`), lowercases the text, turns each run of characters that aren't letters or digits into one dash, and trims dashes from both ends. Empty, `null` and `undefined` input all return `""`.

I ran a quick script with 10 cases and all passed. They included punctuation, repeated separators, accented letters (`Ça va? Señor` → `ca-va-senor`), input that is only symbols (`!!!` → `""`), and the empty and missing cases. The project has no test suite, so I didn't add one.

The README says "Letters and digits stay" without saying which alphabets, so I kept letters from any script. Korean stays as it is (`안녕 세상` → `안녕-세상`), and so do `ß` and `ø`, because they have no accent to remove. If you want ASCII-only slugs, I can change the pattern to `[^a-z0-9]`.
