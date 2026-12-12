# Lookup and reference functions

Which lookup to use, the traps that return a wrong value without an error, and what to do instead of `OFFSET` and `INDIRECT`.

Keywords: lookup, xlookup, vlookup, hlookup, index match, xmatch, match, offset, indirect, choose, approximate match, exact match, two way lookup, multiple criteria lookup, reference, 조회, 찾기, 브이룩업, 엑스룩업, 인덱스 매치, 참조 함수, 값 찾기, 근사 일치, 정확히 일치

## Pick one

| Situation | Use |
| --- | --- |
| Microsoft 365 or 2021 and later, any direction | `XLOOKUP` |
| Must open in 2019 or older, or in older LibreOffice | `INDEX` with `MATCH` |
| Need the position, not the value | `XMATCH`, or `MATCH` in older files |
| Two way lookup, a row label and a column label | `INDEX(grid, MATCH(row), MATCH(col))`, or nested `XLOOKUP` |
| Several conditions | `XLOOKUP(1, (A=x)*(B=y), result)` in 365, otherwise a helper key column joined with a separator |
| Return many matching rows | `FILTER`, see [functions-dynamic-arrays.md](functions-dynamic-arrays.md) |
| Grade bands, tax brackets, price tiers | `XLOOKUP` with match_mode -1, or `VLOOKUP` TRUE on a sorted table |
| Lookup into a pivot table | `GETPIVOTDATA`, see [pivot.md](pivot.md) |

## `XLOOKUP`

`XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])`

- Exact match is the default, unlike `VLOOKUP`. Good.
- if_not_found replaces IFNA around it. Give a clear value such as "not found" or 0, never an empty string that later math reads as text.
- match_mode 0 exact, -1 exact or next smaller, 1 exact or next larger, 2 wildcard. Wildcards * ? and ~ only work with match_mode 2. Checked. `XLOOKUP(2.5,{1;2;3},{"a";"b";"c"},"none",-1)` returned b.
- search_mode -1 searches from the bottom, which gives the last match, for example the latest price of an item.
- search_mode 2 and -2 are binary search. Fast but only correct on sorted data. Wrong results with no error on unsorted data.
- The return array can be several columns. `XLOOKUP(id, ids, B:D)` returns three cells that spill.
- lookup_array and return_array must have the same height. A mismatch returns `#VALUE!`.
- Case insensitive. For a case sensitive match use `XMATCH(TRUE, EXACT(range, value))`.

## `INDEX` with `MATCH`

`INDEX(return_range, MATCH(value, lookup_range, 0))`

- Always write the 0 in `MATCH`. Leaving it out means 1, approximate on sorted data, and returns a wrong row silently on unsorted data.
- Inserting columns does not break it, unlike a `VLOOKUP` column number.
- Two way. `INDEX(B2:M50, MATCH(name, A2:A50, 0), MATCH(month, B1:M1, 0))`.
- `MATCH` supports wildcards with match type 0. Checked. `MATCH("b*",{"abc";"bcd"},0)` returned 2.
- Several conditions without dynamic arrays: `INDEX(C:C, MATCH(1, INDEX((A:A=x)*(B:B=y),0), 0))`. The inner `INDEX` avoids needing Ctrl+Shift+Enter in old versions. Use bounded ranges here, not whole columns, it calculates row by row.
- `XMATCH` is `MATCH` with exact match by default, reverse search and binary search.

## `VLOOKUP` and its traps

`VLOOKUP(value, table, col_index, FALSE)`. Keep it only when the file must match an existing pattern or the user asked for it.

- The fourth argument defaults to TRUE, approximate. Checked. `VLOOKUP(2.5, {1,"a";2,"b";3,"c"}, 2)` returned b with no error, while the `FALSE` version returned #N/A. Always write `FALSE` for exact lookups.
- It only looks to the right. The key must be the first column of the table.
- The column number is hard coded. Insert a column in the table and it returns the wrong field. `MATCH` the header for the column number, or switch to `XLOOKUP`.
- It returns the first match only. Duplicate keys hide data. Check uniqueness with `COUNTIF(keys, key)`>1.
- Approximate mode requires the first column sorted ascending.
- `HLOOKUP` has the same traps, across rows.

## Why a lookup fails when the value is clearly there

- Numbers stored as text on one side. "1001" does not match 1001. Fix the source with `VALUE` or Text to Columns, or match with lookup_value&"" against text keys.
- Trailing or non breaking spaces from exports. TRIM does not remove CHAR(160). Use `SUBSTITUTE(x, CHAR(160), " ")` then TRIM.
- Dates stored as text. A real date is a number. See [functions-text-date.md](functions-text-date.md).
- Floating point. 0.1+0.2 looked up in a list holding 0.3 may miss. Round both sides.
- The lookup range is not absolute and shifted when the formula was filled down. Anchor it, or use a table reference.

## `OFFSET` and `INDIRECT`, and why to avoid them

- Both are volatile. Every edit anywhere recalculates them and everything that depends on them. Large models slow to a crawl.
- `INDIRECT` builds a reference from text. Renaming a sheet or inserting rows does not update the text, so it breaks silently. It cannot point into a closed workbook.
- `OFFSET` hides what range it covers. Auditing tools and readers cannot trace it.
- Replace dynamic ranges with an Excel table or with `INDEX`: `SUM(A2:INDEX(A:A, COUNTA(A:A)))` is a non volatile dynamic range.
- Replace sheet pickers with `CHOOSE(n, Sheet1!A1, Sheet2!A1)` or with one long table that has a sheet name column.
- Keep `INDIRECT` only for dependent dropdowns in older Excel, see [data-tools.md](data-tools.md), and say so in a note.

## Other reference helpers

- `CHOOSE(index, v1, v2, ...)` picks from a short fixed list, such as a scenario switch.
- ROW, `COLUMN`, ROWS, `COLUMNS` for counters and sizes.
- `ADDRESS` and CELL("address") produce text, not references. Pair them with `INDIRECT` only when you accept the volatility.
- `HYPERLINK("#'Sheet 2'!A1", "Go")` makes an in workbook link.
- `FORMULATEXT` shows the formula of another cell, handy in a documentation column.

## Related

- [functions.md](functions.md): #N/A, version compatibility. Which version each lookup needs.
- [functions-dynamic-arrays.md](functions-dynamic-arrays.md): `FILTER`, `XLOOKUP` spill. Returning many matches or many columns.
- [data-tools.md](data-tools.md): `INDIRECT`, dependent dropdown, structured references. Where lookups meet tables and validation lists.
- [pivot.md](pivot.md): `GETPIVOTDATA`. Looking up values inside a pivot table.
