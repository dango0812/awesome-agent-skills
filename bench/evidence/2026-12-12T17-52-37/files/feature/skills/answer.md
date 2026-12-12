I've implemented `slugify` in `slug.js` following the README, and all 9 tests pass with `node --test slug.test.js`.

- **Case:** text is lowercased.
- **What stays:** letters and digits.
- **Other characters:** any run of anything else (spaces, punctuation, underscores, emoji) becomes a single dash, and dashes at the start and end are removed.
- **Accents:** accents come off Latin letters, so "Crème Brûlée" becomes `creme-brulee`. This also works when the accent is typed as a separate combining character, as in "Muñoz".
- **Empty input:** `""`, `null` and `undefined` all return `""`.

The README left a few things open, so I chose these:
- **"Letters" means letters in any script, not just a–z.** Korean and other non-Latin text is kept as it is (`한글 테스트` → `한글-테스트`) instead of being dropped.
- **Only Latin letters have accents removed.** Marks on letters in other scripts are part of the letter, so I left them alone.
- **Some Latin letters keep their own form.** Letters like `ß`, `ø` and `æ` aren't an accent on a base letter, so they stay unchanged rather than becoming `ss`, `o` or `ae`.
- **"Digits" means ordinary 0–9 style digits.** Characters like `²` count as "other" and become a dash.

I also added `slug.test.js`, a small test file covering these cases.
