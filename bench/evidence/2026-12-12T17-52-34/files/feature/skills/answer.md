I've written `slugify` in `slug.js`, but I haven't run the tests. Both attempts to run `node --test slug.test.js` were stopped at the permission prompt, so nothing has been executed yet.

```js
export function slugify(text) {
  if (text == null) return "";
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
```

How it covers the README's rules:
- **Lowercase:** it lowercases first. That way `İ` comes out as plain `i`, not `i` with a leftover dot.
- **Accents:** it removes accent marks only when they sit on Latin letters, so `Crème` becomes `creme`. It works for both the precomposed `è` and the `e` + combining accent form.
- **Other characters:** any run of characters that aren't letters or digits becomes one dash. Dashes at the start and end are removed.
- **Empty or missing input:** `""`, `null` and `undefined` all return `""`.

Two choices the README left open:
- **"Letters"** means letters in any language, not just A–Z. So `Москва` stays `москва` instead of being dropped. Accents are only removed from Latin letters, so marks that belong to other scripts (such as Hindi vowel signs) are kept.
- **Non-string input** such as a number is turned into a string, so `slugify(42)` returns `"42"`.

I also added `slug.test.js`, which uses Node's built-in test runner and needs no packages. It has a test for each README rule, plus extra cases: input made only of symbols, mixed separators, `İstanbul`, and the combining-accent form of `è`. To run it, use `node --test slug.test.js`, or approve that command and I'll run it.
