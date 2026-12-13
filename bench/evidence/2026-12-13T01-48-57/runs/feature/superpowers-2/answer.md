I've implemented `slugify` in `slug.js` to match the README, and ran it on some sample inputs in Node; there's no test suite in the project.

It works in four steps:
1. **Remove accents:** it splits accented letters into the base letter plus the accent mark, then drops the marks. That's how `Crème` becomes `creme`.
2. **Lowercase** the text.
3. **Replace separators:** any run of characters that aren't letters or digits becomes a single dash.
4. **Trim** dashes from the start and end.

An empty string, `null` or `undefined` returns `""`.

| Input | Output |
|---|---|
| `"Hello, World!"` | `"hello-world"` |
| `"  --Crème Brûlée--  "` | `"creme-brulee"` |
| `"a___b  c"` | `"a-b-c"` |
| `"ÉCOLE"` | `"ecole"` |
| `"Привет мир"` | `"привет-мир"` |

Decision for you: I took "letters and digits stay" to include letters from any alphabet, so Cyrillic and other non-Latin letters are kept, as in the last row. If you want slugs to contain only `a-z` and `0-9`, change the separator step to `/[^a-z0-9]+/g`. The catch is that a fully non-Latin title would then come out as an empty string.
