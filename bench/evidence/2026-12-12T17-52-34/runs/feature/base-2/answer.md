I implemented `slugify` in `slug.js`. I tried it on sample inputs in Node and the results matched the README. The project has no tests.

- **Accents:** they're removed. `"Crème Brûlée!"` gives `creme-brulee` and `"Ünïcödé 123"` gives `unicode-123`.
- **Separators:** each run of other characters becomes one dash, and dashes at the start and end are trimmed. `"  Hello,   World  "` gives `hello-world` and `"--a--b--"` gives `a-b`.
- **Empty input:** `""`, `undefined` and `null` all return `""`. Any other non-string input is turned into a string first.

Decision for you: the README says "letters and digits stay" without limiting that to English letters, so I kept letters from every alphabet. `"日本 語"` therefore becomes `日本-語`. If you want plain ASCII-only slugs, change the character class to `[^a-z0-9]+`. Those characters would then be dropped, so `"日本 語"` would give an empty string.
