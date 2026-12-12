I implemented `slugify` in `slug.js`, and it follows each rule in the README. I tried it on a few sample inputs in Node; the project has no test suite, so that is the only testing so far:

- `"Crème Brûlée!"` → `"creme-brulee"`
- `"  Hello, World  "` → `"hello-world"`
- `"a--b__c"` → `"a-b-c"`
- `"Ångström 42"` → `"angstrom-42"`
- `""`, `undefined` and `null` → `""`

The README doesn't say whether "letters" means only a–z, so I took it to mean letters in any alphabet. Two results follow from that:

- **Non-Latin text stays as it is.** `"한국어 텍스트"` → `"한국어-텍스트"`, and accents are only removed from Latin letters.
- **Letters like ß are kept.** `"Straße"` → `"straße"`, because ß, ø and æ are separate letters, not accented ones.

If slugs should contain only a–z and 0–9, I can switch to that. Those other characters would then turn into dashes.
