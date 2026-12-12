I've implemented `slugify` in `slug.js` following each rule in the README, and 14 checks I ran against it all pass.

How it works:
1. A missing input (`null` or `undefined`) returns `""`.
2. Accents are removed, so `Crème` becomes `creme`, whether the accent is stored as one character or as a separate mark.
3. The text is lowercased.
4. Every run of characters that aren't letters or digits becomes a single `-`.
5. Dashes at the start and end are trimmed.

The checks covered spaces and punctuation, repeated separators, leading and trailing junk, accented letters, digits, input that is only punctuation, and empty, `null` or missing input. They're in a scratch script outside the project, because the project has no test setup and I didn't add one.

The README doesn't say whether "letters" means only Latin letters. I took it to mean letters in any script, so `한글 제목` becomes `한글-제목` instead of an empty string. If you want ASCII-only slugs, the change is to swap `\p{L}\p{N}` for `a-z0-9` in the separator pattern.
