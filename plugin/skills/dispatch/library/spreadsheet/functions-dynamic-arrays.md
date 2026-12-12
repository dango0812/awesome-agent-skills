# Dynamic arrays, LET and `LAMBDA`

How spilled results behave and when `FILTER`, `UNIQUE`, SORT, the stacking and shaping functions, LET and `LAMBDA` are the right tool.

Keywords: dynamic array, spill, #spill!, @ operator, implicit intersection, filter, unique, sort, sortby, sequence, take, drop, choosecols, vstack, hstack, textsplit, let, lambda, map, byrow, reduce, groupby, pivotby, 동적 배열, 스필, 분산 오류, 고유값, 정렬 함수, 람다

## Spill rules

- A formula that returns many values fills the cells below and to the right. Only the top left cell holds the formula. The others show it greyed in the formula bar.
- Refer to the whole result with the spill operator: =SUM(D2#), or as a validation list source =$D$2#. It resizes when the result does.
- `#SPILL!` means something blocks the area. A value, a merged cell, or the formula sits inside an Excel table. Tables cannot hold spilling formulas. Put them beside the table.
- Leave empty space below and right of every spilling formula. Do not put a total row directly under one. Put totals above, or use TAKE and a reference to the spill.
- The @ operator forces one value (implicit intersection). Excel adds it when an older formula could only have returned one value. A formula shown with @ in front of `FILTER` or `UNIQUE` returns only its first item.
- From code, write spilling formulas with Range.Formula2. Verified in Excel 16 build 20625. Range.Formula with `=SORT(UNIQUE(...))` stored `=@SORT(UNIQUE(...))` and filled one cell. Range.Formula2 spilled four cells.
- A library such as openpyxl that writes the formula text without spill metadata produces the @ version. Verified. An openpyxl file with =_xlfn.`UNIQUE(...)` opened as `=@UNIQUE(...)` with one value. openpyxl's ArrayFormula writes a legacy fixed size array instead, which fills the range you name and nothing more. See [automation.md](automation.md).
- Readers on Excel 2019 or older see a legacy array formula over the last filled cells. A list that grows later is cut off there.

## Filtering, sorting, de duplicating

| Function | Use | Gotcha |
| --- | --- | --- |
| `FILTER(array, include, [if_empty])` | Rows meeting conditions. AND with *, OR with + | No match returns #CALC!. Always give if_empty, such as "none" |
| `UNIQUE(array, [by_col], [exactly_once])` | Distinct values or distinct rows | Case insensitive. exactly_once TRUE returns values that appear once, not the distinct list |
| SORT(array, [sort_index], [sort_order], [by_col]) | Sort by a column number of the result | sort_index counts columns of array, not of the sheet |
| `SORTBY(array, by1, order1, ...)` | Sort by columns not in the output, several keys | by arrays must be the same height as array |
| `SEQUENCE(rows, [cols], [start], [step])` | Row numbers, month starts, calendars | `EDATE(start, SEQUENCE(12,1,0))` gives 12 month starts |
| `RANDARRAY` | Random test data | Volatile. Paste as values to freeze |

Common patterns.
- Distinct count. `COUNTA(UNIQUE(range))`. For a version safe count use `SUMPRODUCT(1/COUNTIF(range,range))`, which fails on blanks.
- Top 5 by value. `TAKE(SORTBY(names, values, -1), 5)`.
- Filtered total that reacts to criteria cells: `SUM(FILTER(amount, (region=G1)*(month=G2), 0))`. `SUMIFS` is faster and version safe when the conditions allow it.
- Drop downs from a live list. Put `=SORT(UNIQUE(Table1[Region]))` in a helper cell and use =$H$2# as the validation source.

## Shaping and stacking (2024 and 365)

- TAKE and DROP keep or remove the first or last n rows or columns. Negative counts work from the end. Checked. `TAKE(SEQUENCE(10),-1)` returned 10.
- `CHOOSECOLS` and `CHOOSEROWS` pick columns or rows by number, in any order. Use them to reorder report columns without a helper.
- `VSTACK` appends tables vertically, `HSTACK` side by side. `VSTACK` of different widths pads with #N/A. Wrap in IFNA(..., "").
- Stacking sheets. `VSTACK(Jan:Dec!A2:D100)` stacks the same range from every sheet between Jan and Dec. Remove blank rows with `FILTER(x, CHOOSECOLS(x,1)<>"")`.
- `TOCOL` and `TOROW` flatten a grid. Their ignore argument drops blanks or errors.
- `WRAPROWS` and `WRAPCOLS` fold a list into a grid. `EXPAND` pads an array to a size.
- `TEXTSPLIT` splits one text into a row, a column, or a grid by two delimiters. It works on one cell. Over a column of cells it does not return a stacked grid, use `TEXTBEFORE` and `TEXTAFTER` per column, or Power Query.

## LET

LET(name1, value1, [name2, value2, ...], calculation)

- Names an intermediate result so it is calculated once and the formula reads in steps. Use it whenever a sub expression appears twice.
- Names cannot look like cell references (A1, R1C1) and are local to the formula.
- Checked. LET(a, SUM(Sales[Amount]), c, SUM(Sales[Cost]), a-c) returned the margin. In the file format the names are stored with an _xlpm. prefix, which libraries must write themselves.

## `LAMBDA` and helpers (2024 and 365)

- `LAMBDA(param, ..., calculation)` defines a function. Store it in Name Manager (for example name Margin, refers to `=LAMBDA(rev,cost,(rev-cost)/rev)`) and call =Margin(B2,C2) anywhere in the workbook.
- Calling a `LAMBDA` directly in a cell needs the arguments right after it: `=LAMBDA(x,x*2)`(5).
- MAP applies a `LAMBDA` to every element. `BYROW` and `BYCOL` reduce each row or column to one value. `REDUCE` folds a whole array to one value, SCAN returns every intermediate step (running totals). `MAKEARRAY` builds an array from row and column numbers.
- Checked. `BYROW({1,2;3,4},LAMBDA(r,SUM(r)))` gave 3 and 7, `REDUCE(0,{1,2,3},LAMBDA(a,b,a+b))` gave 6.
- `BYROW` must return one value per row. A `LAMBDA` returning an array per row gives #CALC!.
- Named LAMBDAs are invisible to readers who do not open Name Manager. List them on a notes sheet with their definition.
- In 365 a `LAMBDA` can be passed as a function name, for example `GROUPBY(..., SUM)` or `BYROW(x, SUM)`.

## `GROUPBY` and `PIVOTBY` (365 only)

- `GROUPBY(row_fields, values, function)` returns a grouped summary with totals, a formula version of a simple pivot. `PIVOTBY` adds column fields. Both refresh with the data, unlike a pivot table.
- Checked on build 20625. Both calculated. They show #NAME? in Excel 2024 and earlier and in most other apps. When readers are mixed, build a real pivot table, see [pivot.md](pivot.md), or use `SUMIFS` against a `UNIQUE` list.
- `PERCENTOF(subset, total)` is the helper for share of total inside them.

## Related

- [functions.md](functions.md): version compatibility, `#SPILL!`, #CALC!. Which apps calculate these functions.
- [functions-lookup.md](functions-lookup.md): `XLOOKUP`, `FILTER`. Lookups that return one value versus many.
- [pivot.md](pivot.md): `GROUPBY`, `PIVOTBY`, summary table. When a pivot table is the better summary.
- [data-tools.md](data-tools.md): structured references, validation list, spill reference. Tables cannot hold spills, dropdowns can read them.
- [automation.md](automation.md): Formula2, _xlfn, _xlpm. Writing spilling formulas from code.
