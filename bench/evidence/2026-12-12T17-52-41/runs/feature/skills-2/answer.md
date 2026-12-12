I've written `slugify` in `slug.js` and it follows every rule in the README. I tested it with 11 example inputs and all of them gave the expected slug.

How it works:
1. If the input is missing (`null` or `undefined`), it returns `""`.
2. It lowercases the text.
3. It removes accents, so "Crème Brûlée" becomes `creme-brulee`.
4. It turns every run of other characters into a single dash, then removes dashes from the start and end. For example, `"  --Foo__Bar!!  "` becomes `foo-bar`.

The README didn't settle a few cases, so I chose:
- **Other alphabets are kept:** Korean, Cyrillic and similar count as letters, so "한글 테스트" becomes `한글-테스트`. If you want plain ASCII slugs only, it's a one-line change.
- **Only ordinary 0–9-style digits count as digits:** characters like `½` or `²` become dashes.
- **Accent removal only touches Latin accents:** combining marks that other scripts need, like Devanagari vowel signs, are left alone.
- **Other input types are converted to text:** a number like `42` becomes `"42"`.

There's no test file or test script in the project, so I ran the checks as a one-off script and didn't add one.
