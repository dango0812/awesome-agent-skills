I implemented `slugify` in `slug.js` to follow each rule in the README:

- **Accents:** the text is split into base letters and accent marks, and the marks are dropped, so "Crème" becomes "creme".
- **Lowercase:** everything is lowercased.
- **Other characters:** any run of characters that aren't letters or digits becomes a single dash.
- **Ends:** dashes at the start and end are trimmed.
- **Empty or missing input:** `null` or `undefined` returns `""`.

I ran it on a few sample inputs and got the expected results:

| Input | Output |
|---|---|
| `"Crème brûlée!"` | `"creme-brulee"` |
| `"  Hello,  World  "` | `"hello-world"` |
| `"--a__b--"` | `"a-b"` |
| `""`, `undefined`, `null` | `""` |

The README leaves two cases open, so I made these choices:

- **Letters from other scripts:** letters from any alphabet, such as Cyrillic or Greek, are kept as they are, since the README says letters stay.
- **Special Latin letters:** letters like `ß` or `ø` aren't an accent on a base letter, so they stay unchanged instead of turning into plain ASCII.
