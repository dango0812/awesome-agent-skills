# Internationalization and right-to-left layout

How to build UI that ships in more than one language without broken plurals, clipped buttons, wrong number formats or mirrored layouts that fall apart.

Keywords: i18n, internationalization, localization, l10n, translation, ICU MessageFormat, plural rules, Intl.NumberFormat, Intl.DateTimeFormat, Intl.PluralRules, pseudo locale, pseudo-localization, rtl, right to left, bidi, logical properties, text expansion, locale, 다국어, 국제화, 현지화, 번역, 복수형, 오른쪽에서 왼쪽, 아랍어, 의사 로케일

## Where releases break

A new language usually breaks in the same handful of places. Make each one a check that fails before release instead of a bug report after it.

1. Keys added in the source language and never added to the other locale files.
2. A placeholder renamed or dropped by a translator, so `{name}` shows up raw or the value disappears.
3. Russian, Polish, Ukrainian or Arabic files made by copying the English `one` and `other` pair. They pass a key count check and print the wrong grammatical form for most numbers.
4. UI text that never went through the translation function.
5. Sentences built by gluing translated fragments together.
6. Dates, numbers and money formatted in the server's or the browser's default locale instead of the user's chosen one.
7. Buttons, tabs and table headers that clip when German or Finnish text is 40 percent longer.
8. Right-to-left pages laid out with `left` and `right` instead of logical properties.

## Hard rules

- Never concatenate translated fragments. One message per sentence, with named placeholders and a plural branch.
- Plural forms follow the target locale's rules from Unicode `CLDR`, not English.
- Write `=0` for an empty count message in `ICU`, not `zero`.
- Pass the locale to every formatter. The currency comes from the data, not from the UI locale.
- Placeholders are code. A translator may move them but never rename or drop them. Use positional `%1$s` style when the order can change.
- Do not machine translate to make a checker pass. A missing translation falls back to the source language, which is visible and fixable. A wrong one ships silently. List gaps for a translator.

## Route every user-facing string

User-facing means text nodes, `placeholder`, `title`, `alt`, `aria-label`, toast and error messages, document titles, and email or push text. `aria-label` and `alt` count twice, since screen reader users hear them. An untranslated label read in the wrong voice also fails WCAG 3.1.2 Language of Parts unless it carries its own `lang`.

Never translate CSS classes, test ids, event names, analytics keys, log lines meant for engineers, enum values compared in code, or URLs.

Adopting this on an old codebase. Scan in warn-only mode first, fix one feature folder at a time, then switch the check to blocking in CI so the count can only go down. Brand names and product terms go on an allowlist. A text scan is a heuristic, so read each finding; literal text inside expressions such as `cond ? 'Saving...' : x` is easy to miss and easy to over-report.

What a code scan cannot see:

- Strings built on the server (emails, PDFs, push notifications) and strings stored in the database (category names, plan names). They need their own translation path.
- Text inside images, and icons whose meaning is cultural.
- Case mapping. `'i'.toUpperCase()` gives `I`, but Turkish needs `İ`. Use `toLocaleUpperCase(locale)` and `toLocaleLowerCase(locale)` (checked in Node 24: `'i'.toLocaleUpperCase('tr')` is `İ`, `'I'.toLocaleLowerCase('tr')` is `ı`).
- Truncation from fixed widths. Only a pseudo locale run shows those.

## Never build a sentence by concatenation

`t('deleted') + ' ' + count + ' ' + t('files')` assumes English word order and English plurals. German puts the verb last, Japanese and Korean have no plural inflection, Russian needs three forms. Use one message.

```js
// One message, a named slot and a plural branch
t('files_deleted', { count });
// en: "{count, plural, =0 {No files deleted} one {# file deleted} other {# files deleted}}"
```

Template literals that mix translated and raw parts, such as `` `${t('greeting')} ${name}` ``, have the same problem. A label plus a keyboard shortcut ("Bold, Ctrl+B") is a fair exception; keep the separator inside the message.

Korean has its own version of this trap. Particles change with the last syllable of the word before them (은 or 는, 이 or 가, 을 or 를). A message like `{name}가 초대했습니다` is wrong for names ending in a final consonant. Either rephrase so no particle touches the variable (`초대한 사람: {name}`), or use a library helper that picks the particle, or the common written fallback `{name}(이)가`.

## Plural categories come from CLDR

Every locale uses some of six categories: `zero`, `one`, `two`, `few`, `many`, `other`. Which ones, and which numbers select them, is defined by `CLDR` and exposed by `Intl.PluralRules`, `ICU` and i18next v21 and later. The table below was produced with `Intl.PluralRules` in Node 24.

| Locale | Categories in use | Whole numbers that pick each |
|---|---|---|
| en, de, nl, sv | one, other | one is 1 |
| fr, pt (Brazil) | one, many, other | one is 0 and 1; many is 1,000,000 and similar round millions |
| pt-PT, es, it | one, many, other | one is 1 only; many is round millions |
| ru, uk | one, few, many, other | one is 1, 21, 101; few is 2 to 4, 22 to 24; many is 0, 5 to 20, 25 to 30, 100 |
| pl | one, few, many, other | one is 1 only; few is 2 to 4, 22 to 24; many is 0, 5 to 21, 25 |
| cs, sk | one, few, many, other | one is 1; few is 2 to 4; many applies to decimals only, so whole numbers 5 and up use other |
| ar | zero, one, two, few, many, other | zero 0, one 1, two 2, few 3 to 10, many 11 to 99, other 100 to 102 |
| he | one, two, other | one 1, two 2 |
| ja, zh, ko, th, id, ms | other | no plural inflection |

Notes from running it:

- `other` exists in every locale even where no whole number selects it (ru uses it for decimals), and `ICU` refuses a plural without it. Always write it.
- A category that only starts at a million (`many` in fr, es, it, pt) is worth a warning, not a release blocker.
- The most common defect. A ru, pl, uk or ar file copied from English with only one and other. It prints the wrong case for most counts, for example "5 файла" where "5 файлов" is right.
- Ordinals ("1st, 2nd, 3rd") use separate rules. In `ICU` that is `selectordinal`; in `Intl` it is `new Intl.PluralRules(locale, { type: 'ordinal' })`.

## ICU MessageFormat rules

Checked with `intl-messageformat` in Node 24.

- `plural` and `select` need an `other` branch. A missing one is a syntax error (`MISSING_OTHER_CLAUSE`); some runtimes only fail at format time.
- `zero {...}` is a category, not the number 0. English never selects it, so `{n, plural, zero {No files} other {# files}}` prints "0 files". Write `=0 {No files}`. Exact `=N` matches are checked before categories.
- `#` inside a plural branch is the formatted number, after any `offset`. `{n, plural, offset:1 =0 {Nobody} =1 {{name}} one {{name} and # other} other {{name} and # others}}` with n 3 gives "Ana and 2 others".
- Apostrophes. A lone `'` is literal unless it comes right before `{`, `}`, `#` in a plural, or `|`. `'{name}'` prints a literal `{name}`. `''` is one apostrophe.
- Java exception. `java.text.MessageFormat`, used with `.properties` files that have `{0}` arguments, treats every single `'` as a quote, so `Don't delete {0}` renders as "Dont delete {0}". Write `Don''t` there. (Not run here; from the Java docs.)

## Plural keys by library

| Stack | Shape | Notes |
|---|---|---|
| i18next v21 and later (JSON v4) | `items_one`, `items_few`, `items_other` | `_zero` is optional and used for count 0 in any language; `_ordinal_one` and similar for ordinals |
| Android | `<plurals>` with `<item quantity="few">` | `quantity` values are `CLDR` categories; `zero` is ignored in English even if present |
| gettext | `msgid_plural` and `msgstr[0]` to `msgstr[n-1]` with a `Plural-Forms` header | form count and order come from the header formula, not from `CLDR` names; fuzzy entries are left out of the compiled catalog unless `--use-fuzzy` is set |
| ICU, FormatJS, ARB | inline `{n, plural, ...}` | as above |

For gettext, check that every plural entry has `nplurals` non-empty forms, and that `nplurals` matches what the language needs (ru 3, pl 3, ar 6, ja 1).

## Placeholder integrity

A translation keeps every placeholder of its source, by name. The shapes are `{{name}}` (i18next), `{name}` (`ICU`), `%(name)s` (Python), `%{name}` (Ruby and Rails) and `%1$s` (positional printf on Android and Java). Unnumbered `%s ... %d` must keep the same order because translators cannot reorder them, so switch to positional forms when word order may change. A plural variant may drop the number when the language spells it as a word (Russian "один файл"), so a missing count in a non-other variant is fine, but an unknown placeholder never is.

## Format with the user's locale, explicitly

| Value | Do | Do not |
|---|---|---|
| Date and time | `new Intl.DateTimeFormat(locale, { dateStyle: 'medium' })` | `date.toLocaleDateString()` with no locale, `'MM/dd/yyyy'` |
| Number | `new Intl.NumberFormat(locale).format(n)` | `n.toFixed(2)` (always a dot) |
| Currency | `new Intl.NumberFormat(locale, { style: 'currency', currency })` | `'$' + amount` |
| Percent | `new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 })` | `n * 100 + '%'` |
| Relative time | `new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })` | hand-built "3 days ago" |
| Lists | `new Intl.ListFormat(locale)` | `items.join(', ')` plus "and" |
| Sorting | `new Intl.Collator(locale).compare` | `a < b` (code point order) |
| Grapheme counting | `new Intl.Segmenter(locale, { granularity: 'grapheme' })` | `str.length`, `charAt(0)` |
| Language and region names | `new Intl.DisplayNames([locale], { type: 'language' })` | a hand-kept table |

Output from Node 24, so you know what to expect:

```text
en-US currency USD 1234567.89     $1,234,567.89
de-DE currency USD 1234.56        1.234,56 $
de-DE currency EUR 1234.56        1.234,56 €
ja-JP currency JPY 1234.56        ￥1,235      (yen has no minor unit)
ko-KR currency KRW 1234.56        ₩1,235
de-DE, fr-FR, en-IN, de-CH        1.234.567,891 / 1 234 567,891 / 12,34,567.891 / 1’234’567.891
en-US percent 0.745               75%         (default keeps no decimals)
en-US percent, max 1 digit        74.5%
en-US compact 1500                1.5K
ko-KR compact 1500 and 15000      1.5천 and 1.5만
dateStyle medium, 5 March 2026    Mar 5, 2026 / 5 Mar 2026 (en-GB) / 2026. 3. 5. (ko-KR)
RelativeTimeFormat en, -1 day     yesterday   (ko: 어제)
ListFormat en and en-GB           a, b, and c / a, b and c
Collator de vs plain sort         a ä b z Z vs Z a b z ä
Collator en numeric               item1 item9 item10
Grapheme count of a family emoji  str.length 8 for one visible symbol; Segmenter counts 1
```

Two traps in that output. A common snippet claims the default percent format of 0.745 is "74.5%"; it is "75%" unless you set `maximumFractionDigits`. And the plain `ar` locale gives Latin digits in Node 24 while `ar-EG` and `ar-SA` give Arabic-Indic digits, so test the exact tags you ship.

`toLocaleString()` with no argument uses the runtime's locale, not the language the user picked in your app, and can differ between server rendering and the client, which causes hydration mismatches. Pass the app locale every time, and for times pass a `timeZone` too.

Currency code belongs to the data. A German user looking at a USD invoice sees `1.234,56 $`, not euros.

## Locale tags, detection and fallback

- Use `BCP` 47 tags such as `pt-BR`, `zh-Hant-TW`, `sr-Latn`. Android folders use `values-pt-rBR` or `values-b+sr+Latn`; Apple uses `pt-BR.lproj`.
- `zh` alone is ambiguous between Simplified and Traditional. Ship script subtags.
- Negotiate with a fallback chain such as `de-AT`, then `de`, then the source language (RFC 4647 lookup). A missing key renders the source text, never the key name.
- Detect the starting language from `Accept-Language` or `navigator.languages`, not from the IP address. Let the user change it and remember the choice.
- A language switcher lists each language in its own name (Deutsch, 한국어, العربية). Flags stand for countries, not languages.
- Set `<html lang>` from the active locale. It drives hyphenation, font choice and the screen reader voice (WCAG 3.1.1).
- Mark brand names, code and identifiers with `translate="no"` so browser auto-translation does not garble them.
- Localized URLs and `hreflang` are search work. See [international-and-hreflang.md](../seo/international-and-hreflang.md).

## Text grows, short strings grow most

The W3C republishes IBM's guidance on translated text size relative to English. Up to 10 characters, 200 to 300 percent. 11 to 20, 180 to 200. 21 to 30, 160 to 180. 31 to 50, 140 to 160. Over 70, about 130. The 51 to 70 row reads 151 to 170 percent in that copy, which breaks the pattern; treat it as about 135. German and Finnish run long. CJK runs shorter but often needs more line height.

Design consequences:

- No fixed-width buttons, tabs or badges around text. Use padding and `min-width`.
- Allow two lines in table headers and buttons where space is tight.
- Never truncate a label without a way to read it all (a tooltip, `title`, or an expandable cell).
- Leave room in navigation bars, or let them collapse into a menu.
- Korean text breaks between any syllables by default in many browsers. For headings and short UI text, `word-break: keep-all` keeps words whole; check that long words still fit on narrow screens.

## Pseudo-localization

A pseudo locale is generated, not translated, so it is free and can run before any translator is hired. Register it only in development and QA builds.

| Pseudo locale | Finds | Convention |
|---|---|---|
| `en-XA`, accented, padded and bracketed | hardcoded strings stay plain; clipping; concatenation shows as two bracket pairs | Android pseudolocale |
| `ar-XB`, mirrored right-to-left | RTL layout, icons that need mirroring, numbers inside RTL text | Android pseudolocale |

Microsoft's equivalents are `qps-ploc` and `qps-plocm`.

Reading a pseudo-localized screen:

- Plain unaccented English is a hardcoded string.
- `[[...` with no closing `]]` is truncation.
- Two bracket pairs in one label is runtime concatenation.
- A visible `{{name}}` or `{name}` is a broken placeholder in the source.

A minimal generator for a flat JSON file, tested in Node 24. It pads by the lower bound of the growth table and leaves placeholders alone. It does not understand nested `ICU` plural syntax, so use a real tool for those files.

```js
// node pseudo.mjs en.json en-XA.json
import { readFileSync, writeFileSync } from 'node:fs';
const map = { a:'á', e:'é', i:'í', o:'ó', u:'ú', c:'ç', n:'ñ', y:'ý', A:'Á', E:'É', I:'Í', O:'Ó', U:'Ú', C:'Ç', N:'Ñ', Y:'Ý' };
const grow = (n) => n <= 10 ? 1.0 : n <= 20 ? 0.8 : n <= 30 ? 0.6 : n <= 50 ? 0.4 : n <= 70 ? 0.35 : 0.3;
function pseudo(s) {
  const parts = s.split(/(\{\{[^}]*\}\}|\{[^{}]*\})/); // odd indexes are slots
  const body = parts.map((p, i) => i % 2 ? p : [...p].map((ch) => map[ch] ?? ch).join('')).join('');
  const visible = s.replace(/\{\{[^}]*\}\}|\{[^{}]*\}/g, '').length;
  return '[[' + body + ' ' + '~'.repeat(Math.ceil(visible * grow(visible))) + ']]';
}
const [, , input, output] = process.argv;
const src = JSON.parse(readFileSync(input, 'utf8'));
const out = Object.fromEntries(Object.entries(src).map(([k, v]) => [k, typeof v === 'string' ? pseudo(v) : v]));
writeFileSync(output, JSON.stringify(out, null, 2));
// "Save" becomes "[[Sávé ~~~~]]", "Hello, {name}!" becomes "[[Hélló, {name}! ~~~~~~~~]]"
```

## Right-to-left

- Set `dir="rtl"` and `lang` on `<html>` for Arabic, Hebrew, Persian and Urdu.
- Use logical properties instead of physical ones. `margin-inline-start` not `margin-left`, `padding-inline-end`, `inset-inline-start`, `border-inline-start`, `border-start-start-radius`, `text-align: start`. Flexbox and grid already follow the writing direction, so `justify-content: flex-start` flips on its own.
- Mirror directional icons (back and forward arrows, chevrons in lists, progress that fills in reading order, a reply icon). Do not mirror universal ones (play, checkmark, clock hands, logos, a phone handset, media seek bars in many products).

```css
[dir="rtl"] .icon-directional { transform: scaleX(-1); }
```

- Wrap user-generated or mixed-direction text in `<bdi>` or give it `dir="auto"`, so a Hebrew username does not drag nearby punctuation to the wrong side.
- Numbers, phone numbers, code and URLs stay left to right inside RTL text.
- Do not hardcode `left` or `right` in script either (tooltip placement, swipe direction, carousel order). Read the direction from the document.
- Text you animate in from the side comes in from the start edge, which is the right edge in RTL.

## Release checklist

1. Every locale file has every source key, with placeholders intact and the plural categories its language needs. Remaining warnings are accepted by name.
2. The hardcoded string scan is clean on the changed folders.
3. Someone clicked through the app in `en-XA`, and in `ar-XB` if an RTL language ships.
4. Dates, numbers and currency show the target locale's separators and order.
5. The longest language was checked on the narrowest supported screen.
6. A deleted key falls back to the source text, not the key name.
7. `<html lang>` and `dir` change with the active locale.
8. Server-built strings (emails, PDFs, notifications) were checked too.

## Related

- [forms.md](forms.md), locale formats, address, phone and name fields that work across countries.
- [ux-copy.md](ux-copy.md), localization notes, writing copy that translates well.
- [data-display-and-tables.md](data-display-and-tables.md), number formatting, how numbers and dates show in tables and dashboards.
- [typography.md](typography.md), CJK and Arabic type, fonts, line height and line breaking per script.
- [responsive-design.md](responsive-design.md), text expansion, layouts that bend instead of clipping.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), language of page, criteria 3.1.1 and 3.1.2.
- [multilingual-editing.md](../plain-writing/multilingual-editing.md), translation, editing text in several languages.
- [international-and-hreflang.md](../seo/international-and-hreflang.md), localized urls, hreflang and international search.
