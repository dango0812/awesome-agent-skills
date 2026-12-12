I've implemented `slugify` in `slug.js` to follow each rule in the README, and the 6 tests I added in `slug.test.js` all pass (`node --test slug.test.js`).

It turns text into a lowercase slug where every run of characters that aren't letters or digits becomes one dash, with no dash at either end. Accents come off Latin letters, so `"Crème Brûlée"` becomes `creme-brulee`, and an empty, `null` or missing input returns `""`.

Where the README was open to interpretation, I chose:
- **Letters from any alphabet:** I took "letters" to mean letters in any script, so Korean or Cyrillic text stays as it is (`"안녕 세계"` → `안녕-세계`). Accents only come off when they're added marks, so letters like `ß`, `ø` and `æ` are kept unchanged.
- **Non-text input:** a value like a number is turned into text first rather than raising an error.
