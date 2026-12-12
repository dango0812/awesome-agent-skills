# Conditional aggregation, logic and error handling

Totals, counts and averages under conditions, IF style decisions, and catching errors without hiding real ones.

Keywords: sumifs, countifs, averageifs, maxifs, minifs, sumif, countif, sumproduct, subtotal, aggregate, conditional sum, criteria, if, ifs, switch, iferror, ifna, error handling, 조건부 합계, 조건 합계, 개수 세기, 조건문, 다중 조건, 오류 처리, 썸이프스, 카운트이프스

## Conditional totals

| Need | Use | Version |
| --- | --- | --- |
| Sum with one or more conditions | `SUMIFS` | all |
| Count with conditions | `COUNTIFS` | all |
| Average with conditions | `AVERAGEIFS` | all |
| Max or min with conditions | `MAXIFS`, `MINIFS` | 2019 and later |
| Conditions that `SUMIFS` cannot express (on a calculated value, OR across columns, a closed workbook) | `SUMPRODUCT` | all |
| Totals that ignore rows hidden by a filter | `SUBTOTAL(109, range)` or `AGGREGATE` | all, `AGGREGATE` 2010 |
| Totals that skip error cells | `AGGREGATE(9, 6, range)` | 2010 |

## `SUMIFS` family rules

- Argument order. `SUMIFS(sum_range, criteria_range1, criteria1, ...)` puts the sum range first. The old `SUMIF(range, criteria, sum_range)` puts it last. Mixing them up is the commonest bug.
- Every criteria range must be the same size as the sum range, or the result is `#VALUE!`.
- The ranges must be real ranges. Arrays and calculated arrays are not accepted. Checked. Excel refused to store `=COUNTIFS({"a";"b";"a"},"a")`. For conditions on calculated values, use `SUMPRODUCT` or `FILTER`.
- Criteria are text with an operator. ">="&G1, "<>"&G2, "<>" for not blank, "=" or "" for blank. Never write ">=G1", that compares with the letters G1.
- Dates. ">="&DATE(2025,1,1) or ">="&G1 where G1 holds a real date. A text date in the criteria cell matches only if Excel can read it in the current locale.
- Wildcards * and ? work in text criteria. Use ~* to match a literal asterisk.
- Criteria are not case sensitive.
- OR on one column. `SUM(SUMIFS(amount, region, {"North","South"}))`. OR across different columns needs `SUMPRODUCT` or two `SUMIFS` minus the overlap.
- Text that looks like a number matches the number. `COUNTIF` treats "1" and 1 the same. Long IDs with more than 15 digits are compared as numbers and collide. Count them with `SUMPRODUCT(--(range=id))`.
- `SUMIFS` and `COUNTIFS` return `#VALUE!` when they point into a closed workbook. `SUMPRODUCT` does not. Better, avoid links to other files, see [data-tools.md](data-tools.md).
- `AVERAGEIFS` with no matching row returns #DIV/0!. `MAXIFS` and `MINIFS` return 0, which looks like a real answer. Pair them with a `COUNTIFS` check when zero is possible.
- Whole columns (A:A) are fine in `SUMIFS`. It only scans the used range.

## `SUMPRODUCT`

- `SUMPRODUCT((region="North")*(month>=G1)*amount)` sums with any condition, including ones on calculated values such as `MONTH(date)=3`.
- Arrays must be the same size, or `#VALUE!`.
- Booleans multiply as 1 and 0. A single condition needs coercion: `SUMPRODUCT(--(region="North"), amount)`.
- Text in the amount column breaks the multiply form with `#VALUE!`. The comma form `SUMPRODUCT(--(cond), amount)` treats text as zero.
- It calculates every row it is given. Use bounded ranges or table columns, never A:A.
- In 365 plain SUM((cond)*amount) works the same way, `SUMPRODUCT` stays the version safe choice.

## Counting basics

- `COUNT` counts numbers. `COUNTA` counts anything not empty, including formulas that return "". `COUNTBLANK` counts empty cells and "" results.
- SUM ignores text and logical values inside ranges, so numbers stored as text are silently left out. Check with `COUNT(range)` against `COUNTA(range)`, or `ISNUMBER` on a sample.
- Typed directly, text numbers convert. Checked. ="10"+5 returned 15, while SUM over a range holding "10" ignores it.
- `SUBTOTAL(9, range)` skips rows hidden by a filter. `SUBTOTAL(109, range)` also skips rows hidden by hand. A total row in an Excel table uses `SUBTOTAL` 109 for this reason.

## Logical functions

- IF(test, then, else). Only the chosen branch is calculated, so IF(B2=0, "", A2/B2) is a safe division guard.
- Nested IFs beyond three levels are hard to read. Use IFS, `SWITCH`, or a lookup table. A lookup table is best when the bands may change.
- IFS(test1, value1, test2, value2, ..., TRUE, default). Without the final TRUE pair, no match returns #N/A. Checked. `IFS(FALSE,1)` returned #N/A.
- `SWITCH(expression, value1, result1, ..., default)` compares one value for equality. The last single argument is the default.
- AND, OR, XOR, NOT combine tests. Inside array formulas they collapse the whole array to one value. Use * for AND and + for OR on arrays.
- TRUE and `FALSE` are 1 and 0 in arithmetic. N(TRUE) is 1.
- Comparisons of text are not case sensitive. Use `EXACT` for case.

## Error handling

| Function | Catches | Use when |
| --- | --- | --- |
| IFNA(value, alt) | #N/A only | Around lookups. Missing match is expected, other errors are bugs and must stay visible |
| `IFERROR(value, alt)` | every error | Only where any error has one meaning, such as a division that may be by zero |
| ISNA, `ISERR`, `ISERROR` | test only | `ISERR` is every error except #N/A |
| `ERROR.TYPE` | returns a number per error | Branching on which error happened |

- Checked. IFNA(1/0,"x") still returned #DIV/0!, while `IFERROR(1/0,"x")` returned x.
- `IFERROR` around a whole formula hides #REF!, #NAME? and wrong ranges. A model wrapped in `IFERROR` shows zeros where it is broken. Catch the narrowest error at the narrowest point.
- `XLOOKUP`'s if_not_found and `FILTER`'s if_empty are the cleanest catch for their own misses.
- Return a value of the right type from the catch. 0 for amounts that get summed, "" or "n/a" only for display cells.
- Version note. `IFERROR` exists in 2007 and later, IFNA in 2013 and later.

## Related

- [functions.md](functions.md): error values, version compatibility. What each error means and which version has each function.
- [functions-dynamic-arrays.md](functions-dynamic-arrays.md): `FILTER`, SUM of arrays. Condition logic with array functions.
- [functions-lookup.md](functions-lookup.md): IFNA, `XLOOKUP`. Catching lookup misses.
- [pivot.md](pivot.md): summary, conditional totals. A pivot table replaces a grid of `SUMIFS` when the layout is exploratory.
- [data-tools.md](data-tools.md): table total row, `SUBTOTAL`, filter. Totals that respect filters.
- [../data-analysis/finance-variance-analysis.md](../data-analysis/finance-variance-analysis.md): variance, `SUMIFS` by driver. Splitting a total into drivers that add up.
