# Worst-case inputs

The hostile and edge values to try in screens, forms, `APIs` and files, how to feed them in safely, how to check every state at hard sizes, and how to report what broke.

Keywords: worst-case data, edge case values, boundary values, long names, unicode, emoji, rtl, right to left, plural forms, locale numbers, date edge cases, empty state, many items, overflow, truncation, text wrap, hostile input, malformed input, file upload edge cases, csv injection, fixture, 엣지 케이스, 경계값, 긴 텍스트, 유니코드, 이모지, 다국어, 빈 상태, 레이아웃 깨짐, 입력값 검증

## Where this applies

- A worst-case pass on one named screen or component, such as the member row or the invoice table. It fills the screen with the hardest plausible data, checks it at hard sizes and reports what broke.
- Input rules of a form or an `API`, where each documented rule gets one probe that breaks only it.
- Files a program reads or writes.

Every value here is something a real person could type or a real system could return. No lorem ipsum, no random noise. Stay within the real limit of each field; a value the data store cannot hold proves nothing about the screen. Use `example.test` for domains, since it never resolves.

## 1. Data safety first

- Worst-case data goes in only through in-memory or mock layers. The fixture file the demo data already comes from, a mocked or stubbed `API` handler, component props or a story, an in-memory store.
- Never write it to a database, local, shared or production, and that includes a seed file. Never send it to a remote `API`, staging included.
- If the screen only gets data from a live database or a remote `API`, stop before any write. Either add a small dev-only mock at the fetch boundary, with the owner's approval, or skip the pass and say why. A report-only run skips and says why.
- Never inject into a page backed by live data. Autosave, sync or an offline queue can send the values back to the server.
- Swap data at the same boundary the demo data uses. Never fake a state by editing markup, copy or styles. Component and style fixes wait for the fix loop, after the report.

## 2. Map every rendered value

Read the component and its data path. Write one row per value it shows.

| Value | Rendered at | Source | Type | Real limit | Mismatch |
| --- | --- | --- | --- | --- | --- |
| Member name | `MemberRow.tsx:42` | `GET /members` | string | 100 chars, `members.name` column | Input allows 120 |
| Seat count | `MemberRow.tsx:57` | same | integer | none found | No limit on either side |

The real limit comes from a schema or migration column, an `API` type or validator, or a form `maxLength`. Write no limit found when there is none. Mismatch names a disagreement between front end and back end, or no limit on either side.

## 3. Build the fixture and the states

Pick values that fit each row's type and stay within its limit. Build one worst-case fixture next to the demo data, in the same format and loaded the same way. Spread the hard values over the first visible rows, the hardest in row one and one hard field per row, so one screen shows them all, and keep some rows ordinary.

Add three more states.

- Empty. Zero items. There must be an empty state with words, not a blank area or a lone header.
- One. Singular copy, and no divider after the last row.
- Many. Enough to overflow the container and to pass the first page when there is paging.

A dev-only switch makes each state a `URL`, such as `?qa-data=demo`, `worst-case`, `empty`, `one` or `many`, read at the data boundary. It must work only in development builds, the production build must not contain the fixture, and an unknown value falls back to demo with a console warning that lists the valid values. Reuse a switch the app already has.

In a report-only run, keep the fixture in a scratch folder outside the repository. Record `git status --porcelain` and `git diff` before, compare after, and report any change to the tree as a breach of the run's limits, without trying to restore it yourself. If the tree could not be compared, say so; never report it as unchanged. Feed the fixture through the page's own data layer in the browser, such as the response it fetches or a store it exposes, then re-render. Replacing visible text in the page is the last resort, and those findings are labelled text-only injection, layout checked, plurals, initials and formatting not exercised.

## 4. Check every state at hard sizes

Check demo first, then worst-case, empty, one and many, at each of these.

- The real container width the component lives in.
- 320 pixels wide, the narrowest common phone layout.
- The widest layout, such as 1920 by 1080.
- 200 percent zoom. For a 1440 pixel window that is a 720 by 480 viewport at device scale 2.
- Dark mode, when the app supports it. Without an in-app toggle, emulate the `prefers-color-scheme` media feature; in Playwright, `page.emulateMedia({ colorScheme: 'dark' })`.
- Right to left, when the app supports it. Without a locale switch, set `document.documentElement.dir = 'rtl'` in the page.

Screenshot each one and look at every screenshot. Run the project's design or accessibility lint on each state you can reach by `URL`; states injected only in the browser cannot be linted by a tool that opens its own page, so say so.

## 5. Values for screens

### Person names

| Case | Value |
| --- | --- |
| Accents, several parts | José María Fernández de Córdoba |
| Accent, apostrophe, hyphen | Siobhán O'Sullivan-Ní Bhriain |
| Letters beyond Latin-1 | Zoë Łukasiewicz-Øvergård |
| Suffix and particle | Pieter van der Berg III |
| One name only | Kalani |
| Very short | Al Li, and the single letter O |
| Chinese, Japanese, Korean | 王小明, 佐藤 健太郎, 김민준 |
| Arabic and Hebrew, right to left | محمد عبد الرحمن, נועה כהן |
| Emoji in a display name | `Ana 🌻` |
| Family emoji, one visible symbol, eleven code units | `👩‍👩‍👧‍👦 Okafor` |
| Decomposed accent | Muñoz typed as n plus the combining tilde U+0303 |
| Long, inside a 100 character limit | Maximilian Alexander Featherstonehaugh-Wellington-Montgomery |

Initials built with `charAt(0)` or `[0]` break on emoji and decomposed accents. Checked with Node 24, `"👩‍👩‍👧‍👦".charAt(0)` returns half a surrogate pair, while `Intl.Segmenter` returns the whole family symbol. Two-letter initials make no sense for one-name and `CJK` names. The decomposed and composed forms of Muñoz are not equal until both are normalized with `normalize('NFC')`, which matters for search, sorting and duplicate checks.

### Emails and links

| Case | Value |
| --- | --- |
| Long local part, no break points | maximilian.alexander.featherstonehaugh@engineering-operations.example.test |
| Plus tag | priya.raman+billing-notifications@example.test |
| Long subdomain chain | ops@eu-west-1.mail.internal.example.test |
| Long link with a query | https://workspace.example.test/projects/2026/q4/customer-onboarding-redesign/files?view=grid&sort=modified |
| Internationalized domain | https://bücher.example.test/katalog |

Emails and links have no spaces, so they never wrap without `overflow-wrap: anywhere` or a break opportunity.

### Labels, titles and translations

| Case | Value |
| --- | --- |
| German compound | Datenschutzeinstellungen |
| German phrase, often a third longer than English | Benachrichtigungseinstellungen verwalten |
| Finnish compound | Käyttöoikeuksienhallinta |
| Long team name | Customer Experience and Platform Reliability Engineering |
| File name | `Q4 board deck FINAL revised v7 (2).pdf` |
| Mixed direction | تقرير Q4 Revenue النهائي |
| Spaces kept by a paste | "  Design Review " |

### Counts and numbers

| Case | Value |
| --- | --- |
| Zero and one | 0 and 1 |
| Plural forms beyond English | 2, 5, 11, 21, 22, 101 |
| Just past a round number | 1,000 and 10,000 |
| Very large | 1,234,567 and 2,147,483,647, the largest signed 32-bit integer |
| Negative balance | -1,250.75 |
| German currency | 1.234.567,89 € |
| French grouping, narrow no-break spaces | 1 234 567,89 € |
| Indian grouping | ₹12,34,567.00 |
| Arabic-Indic digits | ١٬٢٣٤٬٥٦٧ |
| Percent over 100 | 245% |

Checked with Node 24. `Intl.PluralRules('ru')` gives many for 0, 5 and 11, one for 1, 21 and 101, and few for 2 and 22, so a two-form plural is wrong for Russian. Arabic has six forms, zero, one, two, few, many and other. A count written as `${n} members` reads 1 members and 0 members; use plural rules. A raw number without `Intl.NumberFormat` shows 1234567 where readers expect grouping.

### Dates and times

| Case | Value |
| --- | --- |
| Long month and weekday | Wednesday, 29 September 2027 |
| Another language | 29 de septiembre de 2027 |
| Relative | 12 seconds ago, 6 years ago |
| Missing | Never signed in |
| Leap day | 29 February 2028, and 29 February in a year that has none |
| Clock change | 02:30 on a spring-forward night, which does not exist in many zones, and 01:30 on a fall-back night, which happens twice |
| Time zones | A user in `UTC`+14 and one in UTC-12 looking at the same event |

Checked with Node 24. `new Date('2025-02-29')` does not fail, it rolls over to 1 March. Validate dates explicitly.

### Lists and collections

| Case | Value |
| --- | --- |
| Empty | 0 items |
| One | 1 item |
| Many | 500 rows, 51 tags on one item, 12 assignees on one card |
| Duplicates | Two people both named Kalani |

### Missing optional fields

| Case | Value |
| --- | --- |
| No avatar | null, so initials or a placeholder render |
| Broken avatar link | https://cdn.example.test/avatars/missing.png, which returns 404 |
| No family name | Kalani with family name null |
| Empty versus null | bio "" and bio null |
| No role | role null in a row that expects one |

## 6. Values for forms and APIs

For each field, take each documented rule and break only that one, with every other field valid. Check the declared rejection, the right status or message, and that nothing was stored.

| Kind | Values to try |
| --- | --- |
| Presence | Missing key, null, empty string, only spaces, only a zero-width space |
| Length | Exactly the limit, the limit plus one, one character, very long with no spaces |
| Type | A number as a string, a string where a number goes, an array where an object goes, a boolean as "true" |
| Numbers | 0, -1, -0, 1.5 where an integer is expected, 1e309, which is Infinity, NaN as text, 9007199254740993 |
| Text | Quotes ' and ", a backslash, `<script>` and `<b>` to see that output is escaped, a line break, a tab, a null byte where the format allows it, emoji, right-to-left override U+202E |
| Identity | Missing token, an expired token, a token for another user's object, another tenant's id |
| Repetition | The same request twice, the same request at the same moment, an idempotency key reused with a different body |
| Structure | Extra unknown fields, duplicate keys, deep nesting, an empty body, malformed `JSON`, the wrong content type |
| Paging | Page 0, a negative page, past the last page, limit 0, a huge limit |
| Case and form | An email in mixed case, a trailing slash, leading or trailing spaces, composed and decomposed accents |

Checked with Node 24. `JSON.parse('{"id":9007199254740993}').id` gives 9007199254740992. Integers above 2 to the power 53 lose precision in JavaScript, so large ids should travel as strings.

## 7. Values for files

| Case | Why |
| --- | --- |
| A zero-byte file | Readers that assume a header crash |
| A huge file, and one just over the size limit | Memory use, timeouts, the error message |
| The wrong extension, or an extension that does not match the content | Type checks by name only |
| A byte order mark at the start | The first column name gets an invisible prefix |
| Windows line endings, and no final line break | Line splitting and the last row |
| A non-UTF-8 encoding, such as Windows-1252 | Accents turn into replacement marks |
| Names with spaces, accents, emoji, a leading dot, or a very long path | Quoting, sorting, Windows path limits |
| `../` in a name or archive entry | Path traversal out of the target folder |
| A cell starting with `=`, `+`, `-` or `@` in an exported `CSV` | Formula injection when opened in a spreadsheet |
| Quotes and commas inside a `CSV` field, a line break inside a quoted field | Naive split on commas |
| A compressed archive that expands far beyond its size | Limits on expansion |

Test destructive file cases only inside a scratch folder.

## 8. Report

Group the findings in three kinds. Each names the value, what the user sees, the cause, the fix, the file and line, and the state and width where it shows.

- Broken. Information is lost or wrong. Text cut off with no way to read it, overlap, content past the viewport, 1 members, a crash or a blank screen.
- Ugly. Readable but degraded. Awkward wraps, uneven rows, a squeezed avatar or button.
- Fragile. Holds today only by luck. A fixed width that fits today's longest value, a flex child without `min-width: 0`, no limit on either side.

Then list decisions for the owner, the judgment calls with more than one reasonable fix, such as truncate or wrap, paginate or virtualize. Give the list one short id, number the calls and letter the options, so a reply such as wc-7k2q 1b 2a is clear. Then list what held up, each field that handled every state, with the values used.

After the report, in a test and fix run, broken findings and ugly findings with one obvious fix go to the fix loop, each with a regression test that uses the fixture. Decisions stay listed, not decided. Recheck every affected state and width before and after the fixes, and keep the fixture and the switch as a regression fixture.

## Common causes behind worst-case breaks

- A flex or grid child holding text has no `min-width: 0`, so long text widens the row instead of wrapping or truncating.
- An avatar, icon or badge lacks `flex-shrink: 0` and gets squeezed when its neighbor grows.
- A fixed width fits only today's longest value.
- Plurals are hard coded.
- Initials come from the first code unit, not the first grapheme.
- Numbers, currency and dates skip `Intl` formatting.
- Long unbroken strings have no `overflow-wrap` rule.
- An empty list renders nothing, or only a header.
- Truncation hides the full value with no tooltip, title or detail view.
- Margins, padding and icon positions are physical, such as `margin-left`, rather than logical, such as `margin-inline-start`, so right to left mirrors badly.

## Related

- [qa-process.md](qa-process.md), test data, where a worst-case pass fits in a `QA` run.
- [api-cli-and-job-checks.md](api-cli-and-job-checks.md), malformed input, probing each input rule of an endpoint.
- [browser-checks.md](browser-checks.md), overflow, checking widths and states in a browser.
- [screenshots-and-visual-evidence.md](screenshots-and-visual-evidence.md), layout, screenshots of each state as evidence.
- [qa-fix-loop.md](qa-fix-loop.md), fixture, fixing what broke with a regression test.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), edge case values, the inputs a reviewer checks in code.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md), unicode, checking pages people read in other languages and at large text sizes.
- [../data-analysis/data-quality-audit-and-cleaning.md](../data-analysis/data-quality-audit-and-cleaning.md), malformed input, encodings, duplicates and bad values in data files.
