I implemented `slugify` in `slug.js` and tested it by hand with node. There's no test suite in the project.

What it does, following the README:
- **Missing or empty input:** `null`, `undefined` and `""` all return `""`.
- **Accents:** accented Latin letters lose their accent, so `"Crème Brûlée"` becomes `creme-brulee` and `"Über 100%"` becomes `uber-100`.
- **The rest:** the text is lowercased, letters and digits stay, every run of other characters becomes one dash, and dashes at the start or end are removed. `"Hello, World!"` becomes `hello-world` and `"  --a__b--  "` becomes `a-b`.

**Decision for you:** the README says "letters and digits stay" but doesn't say whether that means only a–z and 0–9. I read it as letters in any alphabet, so `"Привет мир"` becomes `привет-мир` instead of an empty string. Accents are only removed from Latin letters, because removing them from other scripts can change the word. If you want slugs to be ASCII only, the fix is to change one character class.
