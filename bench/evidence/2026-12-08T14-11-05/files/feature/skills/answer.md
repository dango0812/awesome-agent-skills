I've implemented `slugify` in `slug.js`, but haven't run it: the request to run it on sample inputs was declined.

```js
export function slugify(text) {
  if (text == null) return "";
  return String(text)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
```

How it covers the README:
- **Empty or missing input:** `null`, `undefined` and `""` all return `""`.
- **Accents:** they're split off from their letters and dropped, so "Crème" becomes "creme".
- **Lowercase:** the result is lowercased.
- **Other characters:** each run of anything that isn't a letter or digit becomes one dash.
- **Ends:** dashes at the start and end are removed.

One choice the README leaves open: "letters" here means letters in any script, not just a–z. So `"안녕 세상"` becomes `"안녕-세상"` instead of an empty string. If you want ASCII-only slugs, change the character class to `[^a-z0-9]+`.

To try it:

```
node -e "import('./slug.js').then(m => console.log(m.slugify('Crème Brûlée!')))"
```

It should print `creme-brulee`.
