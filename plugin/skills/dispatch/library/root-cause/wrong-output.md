# Wrong output with no error

How to debug a result that is silently wrong, from pinning down what right means, to finding the step where the value turns, to the usual suspects in numbers, dates, text, data joins and caches.

Keywords: wrong output, wrong result, incorrect result, silent bug, data bug, off by one, rounding error, floating point, precision, time zone bug, daylight saving, unicode, encoding, duplicate rows, join fan out, null handling, stale cache, differential testing, oracle, 잘못된 결과, 결과가 틀림, 계산 오류, 반올림 오류, 부동소수점, 시간대 버그, 인코딩 문제, 중복 행, 데이터 버그

## Start by pinning down right

A wrong result is only wrong against an expectation. Write the expected value down, with its source, before debugging.

- The spec, a ticket, a documented formula, a contract.
- An independent calculation by hand or in a spreadsheet for one small case.
- A known good version of the code (an older commit, the previous service, a reference implementation).
- A second method that computes the same thing differently (a property that must hold).

If you cannot say what the right value is, the bug may be in the requirement, not the code. Say so and ask, or in a headless run state the reading you chose.

Then check that the reporter's "wrong" is not right. A total that looks off may include tax, a date that looks wrong may be shown in the viewer's time zone, a missing row may be filtered by permission. Confirm with the spec before changing code.

## Build the loop

The loop compares actual with expected on one fixed input and fails on the specific wrong value, not on "did not crash". Good shapes for this kind of bug.

- A test with the exact input and the exact expected output.
- A `CLI` run on a fixture file, diffed against a known good snapshot.
- A differential run of the same input through the old and the new version, or two configs, diffing the outputs.
- A property loop over many random inputs when only some inputs go wrong, checking an invariant (the sum of parts equals the total, sorting twice changes nothing, encode then decode gives back the input).

Details in `feedback-loops.md`.

## Find the step where it turns

The value starts right and ends wrong. Find the step in between.

1. List the steps the value goes through. Input parsing, conversion, each calculation, storage, the query that reads it back, formatting for display.
2. Log or inspect the value at each step for one failing input, with tagged logs (`logging-and-probes.md`) or a debugger.
3. The first step whose output is wrong while its input was right is where the cause lives. Read that step closely.
4. If the wrong value came in from outside (a file, an `API`, a database), keep tracing backward into that system. See `tracing-backward.md`.

Bisect when you can. If the output was right at a known commit, data version or config, `git bisect run` with a check that compares the output finds the change. See `bisecting.md`.

## Usual suspects

Each row was checked when this was written in Node 24, Python 3.12 or SQLite unless marked.

### Numbers

| Trap | Example | Fix direction |
|---|---|---|
| Binary floating point | `0.1 + 0.2` is `0.30000000000000004` | Integer minor units (cents), or a decimal type |
| Rounding rule | Python `round(2.5)` is `2` (round half to even). JavaScript `Math.round(2.5)` is `3`, `Math.round(-0.5)` is `-0` | Name the rule the business needs and use it explicitly |
| Fixed decimals | `(1.005).toFixed(2)` is `"1.00"` | Round on integer units, or use a decimal library |
| Round per line versus on the total | Sums differ by a cent | Decide from the spec which one is required |
| Integer precision | `2**53 + 1` gives `9007199254740992`. `JSON.parse` of a larger id loses digits | Big ids as strings, or `BigInt` |
| String versus number | `'10' < '9'` is `true`. `[10, 9, 1].sort()` gives `[1, 10, 9]` | Convert at the boundary. Pass a compare function to sort |
| Off by one | Loop bounds, inclusive versus exclusive ranges, page offsets | Test the first, last and empty cases |
| Integer division and overflow | Truncation in some languages, wraparound in fixed width types | Check the types at the boundary (not run here) |

### Dates and times

| Trap | Example | Fix direction |
|---|---|---|
| Date only strings parse as `UTC` in JavaScript | `new Date('2026-01-01')` is midnight `UTC`, while `new Date('2026-01-01T00:00')` is local midnight (the day before in `UTC` when run in Seoul) | Keep dates as dates, not instants. Be explicit about the zone |
| Month arithmetic | Setting February on January 31 gives March 3 | Clamp to the end of the month |
| Daylight saving | A day with 23 or 25 hours. Jobs at 02:30 run twice or never | Store `UTC`, schedule in the user's zone with a tz-aware library |
| Server and user zones differ | "Today" on the server is not today for the user | Pass the user's zone, test in several zones |
| Month end, year end, leap day | Reports that break on the 29th, 30th, 31st | Tests on those dates with a pinned clock |

To test another zone, set the `TZ` variable. From PowerShell, `$env:TZ='America/New_York'` worked for Node here. From Git Bash, `TZ` is not passed on to Windows programs (Node still saw Seoul time), so set it inside the program (`process.env.TZ` before the first date call in Node) or use PowerShell. See `environment-and-build.md`.

### Text

| Trap | Example | Fix direction |
|---|---|---|
| Unicode normalization | A precomposed `é` and `e` plus a combining accent look the same, compare unequal and have lengths 1 and 2 | Normalize (`NFC`) at the boundary before comparing or storing |
| Case rules | `'Straße'.upper()` is `'STRASSE'`. Some letters change length when lowercased | Use case folding for comparisons, not upper or lower |
| Sorting | The default sort puts `B` before `a`. `localeCompare` sorts by language | Choose the collation the user expects |
| Encoding | Text read with the wrong encoding. On this Korean Windows machine Python's `open()` defaulted to `cp949` | Name `encoding='utf-8'` explicitly |
| Trailing spaces, line endings | `CRLF` versus `LF` in comparisons and hashes | Normalize before comparing |

### Data and queries

| Trap | Example | Fix direction |
|---|---|---|
| Join fan out | Joining an order to its two payments makes two rows, so sums double | Aggregate before the join, or join on a unique key |
| `NULL` logic | `NULL = NULL` is `NULL`, not true. `1 NOT IN (NULL, 2)` is `NULL`, so the row is dropped | `IS NULL`, `NOT EXISTS`, explicit handling |
| Duplicates hidden downstream | The list shows duplicates and someone dedupes in the `UI` | Fix the query or the data model that produces them |
| Filters at the wrong level | `WHERE` versus `HAVING`, filters on the outer side of a left join turning it into an inner join | Check the row count after each step |
| Default ordering | Rows come back in a different order without `ORDER BY` | Always order when order matters |

Checking a data pipeline step by step, with row counts and reconciliations, is covered in `../data-analysis/validating-an-analysis.md`.

### State and caching

- A stale cache, a memoized value, an old build, a `CDN` copy. Clear or bypass each one and recheck before reading code.
- Shared mutable state. A function changes an object it received, and another caller sees the change.
- Python mutable default arguments. `def add(x, acc=[])` keeps one list across calls, so the second call returns `[1, 2]`.
- Shallow copies. A copy of an object still shares its nested arrays.
- Config precedence. The value that wins is not the one you edited. Print the final merged config.

## After the fix

- Keep the failing input as a regression test with the exact expected value.
- Search for the same pattern in sibling code (other reports using the same join, other money sums, other date parsing).
- If wrong values were stored, the fix does not repair them. Say how much data is affected and propose a repair, run separately and with permission.

## Related

- [tracing-backward.md](tracing-backward.md): data flow, following the wrong value to its origin.
- [feedback-loops.md](feedback-loops.md): differential testing, loops that compare outputs.
- [environment-and-build.md](environment-and-build.md): time zone, locale and encoding differences between machines.
- [../data-analysis/validating-an-analysis.md](../data-analysis/validating-an-analysis.md): wrong result, checking an analysis step by step.
- [../data-analysis/data-quality-audit-and-cleaning.md](../data-analysis/data-quality-audit-and-cleaning.md): duplicates, finding bad rows in the data itself.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md): off by one, edge values to check in review.
