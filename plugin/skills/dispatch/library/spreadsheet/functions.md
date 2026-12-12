# Excel functions

How to pick a function family, which Excel versions and other apps can calculate it, and the error values you will meet.

Keywords: excel functions, formula, function compatibility, excel version, excel 365, excel 2021, excel 2019, libreoffice, google sheets, #name?, #n/a, #value!, #ref!, #div/0!, #spill!, #calc!, _xlfn, error values, 엑셀 함수, 함수, 수식, 수식 오류, 버전 호환, 엑셀 버전, 이름 오류

## Which file to open

| You need | Open |
| --- | --- |
| Find a value in a table, return a matching value, look across sheets | [functions-lookup.md](functions-lookup.md) |
| Lists that grow or shrink by themselves, `FILTER`, `UNIQUE`, SORT, LET, `LAMBDA`, spill | [functions-dynamic-arrays.md](functions-dynamic-arrays.md) |
| Totals and counts under conditions, IF chains, error handling | [functions-aggregation-logic.md](functions-aggregation-logic.md) |
| Cleaning text, splitting and joining, dates, months, workdays, times | [functions-text-date.md](functions-text-date.md) |
| Rounding, loans and returns, averages and spread, checking a cell's type | [functions-math-finance-stats.md](functions-math-finance-stats.md) |

## Version compatibility

A function newer than the app that opens the file shows #NAME? there. The file still holds the last value Excel calculated until something recalculates it, so an old app can look fine until the user edits a cell. Ask which Excel the readers use. With no answer, default to functions every row below 2021 has, and use newer ones only when the user is on Microsoft 365 or asked for them.

| First in | Functions |
| --- | --- |
| 2007 and older | `VLOOKUP`, `HLOOKUP`, `INDEX`, `MATCH`, `OFFSET`, `INDIRECT`, `SUMIFS`, `COUNTIFS`, `AVERAGEIFS`, `SUMPRODUCT`, `IFERROR`, IF, AND, OR, `ROUND` family, TEXT, DATE, `EOMONTH`, `EDATE`, `NETWORKDAYS`, `WORKDAY`, PMT, NPV, IRR, XNPV, XIRR, `MEDIAN`, `PERCENTILE`, `FORECAST` |
| 2010 | `AGGREGATE`, `NETWORKDAYS.INTL`, `WORKDAY.INTL`, `STDEV.S`, `STDEV.P`, `PERCENTILE.INC`, `PERCENTILE.EXC`, `QUARTILE.INC`, RANK.EQ, MODE.SNGL |
| 2013 | IFNA, XOR, DAYS, `ISOWEEKNUM`, `CEILING.MATH`, `FLOOR.MATH`, `NUMBERVALUE`, `FORMULATEXT`, `ISFORMULA`, `SHEET`, `SHEETS` |
| 2016 | `FORECAST.LINEAR`, `FORECAST.ETS` and its `CONFINT`, `SEASONALITY` and STAT helpers |
| 2019 | IFS, `SWITCH`, `MAXIFS`, `MINIFS`, `CONCAT`, `TEXTJOIN` |
| 2021 | `XLOOKUP`, `XMATCH`, `FILTER`, SORT, `SORTBY`, `UNIQUE`, `SEQUENCE`, `RANDARRAY`, LET |
| 2024 | `LAMBDA`, MAP, `REDUCE`, SCAN, `BYROW`, `BYCOL`, `MAKEARRAY`, `ISOMITTED`, `TEXTSPLIT`, `TEXTBEFORE`, `TEXTAFTER`, `VSTACK`, `HSTACK`, TAKE, DROP, `CHOOSECOLS`, `CHOOSEROWS`, `EXPAND`, `TOCOL`, `TOROW`, `WRAPROWS`, `WRAPCOLS`, `VALUETOTEXT`, `ARRAYTOTEXT`, `IMAGE` |
| Microsoft 365 only | `GROUPBY`, `PIVOTBY`, `PERCENTOF`, `REGEXTEST`, `REGEXEXTRACT`, `REGEXREPLACE`, `TRIMRANGE` and trim references such as A:.A, `TRANSLATE`, `DETECTLANGUAGE`, `COPILOT` |

Checked on this kind of setup. Microsoft 365 Excel build 16.0.20625 calculated `GROUPBY`, `PIVOTBY`, `PERCENTOF`, `REGEXTEST`, `TRIMRANGE` and `TRANSLATE`. `COPILOT` returned #NAME? because it needs a Copilot license, so a 365 function can still fail per user.

Other apps.
- Excel 2016 and 2019 do not spill. A dynamic array formula opened there turns into a legacy array formula over the cells it last filled, and a new function inside it shows #NAME? on recalculation.
- Google Sheets calculates almost all of the list above, including `XLOOKUP`, `FILTER`, LET and `LAMBDA`. Its `FILTER` and SORT take slightly different arguments, so test before you rely on a formula moving between the two.
- LibreOffice 24.8 and later calculates `XLOOKUP`, `XMATCH`, `FILTER`, SORT, `SORTBY`, `UNIQUE`, `SEQUENCE`, `RANDARRAY` and LET. Support for the 2024 and 365 rows depends on the exact release. Treat them as unsupported in LibreOffice unless you tested that version. Not verified here, LibreOffice is not installed on the test machine.
- Excel for the web and Excel for Mac (365) match Windows 365 for functions. Power Query, the data model and VBA differ, see [power-query-and-macros.md](power-query-and-macros.md).

## Error values and what they mean

| Error | Usual cause | Fix |
| --- | --- | --- |
| #N/A | A lookup found no match, or NA() was called | Check for trailing spaces and numbers stored as text. Catch it with IFNA or the if_not_found argument of `XLOOKUP` |
| `#VALUE!` | Wrong type, such as text in arithmetic, or an array where one value is expected | Clean the input with `VALUE` or `NUMBERVALUE`, check ranges have the same size |
| #REF! | A reference points to deleted cells, or `INDEX` went past the range | Rebuild the reference. Never delete rows that formulas point to without checking |
| #DIV/0! | Division by zero or by an empty cell | Guard with IF(denominator=0,"",numerator/denominator) or show a dash by format |
| #NAME? | Misspelled function or name, a function the app does not know, or text without quotes | Check spelling and version. In files written by a library, check the _xlfn prefix |
| #NUM! | Impossible math, IRR that cannot converge, `MROUND` with mixed signs | Give IRR a guess, fix the signs |
| #NULL! | A space between two ranges that do not intersect | Use a comma or a colon |
| `#SPILL!` | A dynamic array result has no room, or sits inside a table | Clear the cells below or to the right, move the formula out of the table |
| #CALC! | An array function returned an empty array, such as `FILTER` with no match | Give `FILTER` its if_empty argument |
| #GETTING_DATA | A cube or data model formula is still loading | Wait for the refresh, then read again |

Error labels are translated in other display languages. A Korean Excel shows `#SPILL!` as #분산!. Test for errors with `ISERROR`, ISNA or `ERROR.TYPE`, never by comparing the displayed text. When you read values through COM, an error cell comes back as a negative integer code, for example -2146826281 for #DIV/0!, -2146826246 for #N/A and -2146826259 for #NAME?. See [automation-windows-com.md](automation-windows-com.md).

## Formula hygiene that applies to every family

- Reference input cells. Never type a rate or a count inside a formula.
- Use absolute references ($A$1) for anything a filled formula must keep pointing at, mixed ($A1 or A$1) for grids.
- Inside an Excel table, use structured references such as Sales[Amount]. They grow with the table and read like words.
- One formula pattern per column. A row that differs is a bug or needs a visible note.
- Quote sheet names with spaces or non letters: 'Sales 2025'!A1.
- Whole column references (A:A) are fine in `SUMIFS`, `COUNTIFS` and `XLOOKUP`. Avoid them in `SUMPRODUCT` and array math, which then crunch a million rows.
- Volatile functions recalculate on every change: NOW, `TODAY`, RAND, `RANDBETWEEN`, `RANDARRAY`, `OFFSET`, `INDIRECT`, CELL, INFO. Keep them few. Paste a value when a date or random number must stay fixed.
- Argument separators and decimal marks follow the locale in the user interface. A German or French Excel shows semicolons. Files always store commas and the dot, and COM's Range.Formula always takes English names with commas.

## Writing formulas from code

- COM and xlwings take formulas in English. Use Range.Formula2 for any formula that may return more than one value. Range.Formula adds the @ operator and returns only the first value. This was verified, see [automation-windows-com.md](automation-windows-com.md).
- File libraries store the formula text as is. Functions added after Excel 2007 need the _xlfn. prefix in the file, `FILTER` and SORT need _xlfn._xlws., and LET and `LAMBDA` parameter names need _xlpm. Without the prefix Excel shows #NAME?. Details and the verified test are in [automation.md](automation.md).

## Related

- [functions-lookup.md](functions-lookup.md): `XLOOKUP`, `INDEX` `MATCH`. The lookup family in depth.
- [functions-dynamic-arrays.md](functions-dynamic-arrays.md): spill, `FILTER`, LET. Newer array functions and their limits.
- [functions-aggregation-logic.md](functions-aggregation-logic.md): `SUMIFS`, `IFERROR`. Conditional totals and error handling.
- [functions-text-date.md](functions-text-date.md): dates, text cleaning. Text and date functions.
- [functions-math-finance-stats.md](functions-math-finance-stats.md): `ROUND`, PMT, `STDEV`. Math, finance and statistics.
- [automation.md](automation.md): _xlfn prefix, recalculation. How formulas survive being written by a library.
- [../data-analysis/finance-forecasting.md](../data-analysis/finance-forecasting.md): `FORECAST`. Forecast method choice beyond the worksheet function.
