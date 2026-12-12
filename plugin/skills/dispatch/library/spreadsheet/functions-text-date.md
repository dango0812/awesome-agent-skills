# Text, date and time functions

How Excel stores dates and times, the date functions that trip people up, and how to clean, split and join text.

Keywords: date, time, serial date, eomonth, edate, networkdays, workday, datedif, yearfrac, isoweeknum, time zone, text functions, trim, substitute, textjoin, textbefore, textsplit, numbervalue, regex, 날짜 함수, 시간 함수, 날짜 서식, 텍스트 함수, 문자열, 공백 제거, 텍스트 나누기, 근무일 계산, 월말

## How dates and times are stored

- A date is a number of days. 1 is 1900-01-01. 45658 is 2025-01-01. The number format only changes how it looks.
- A time is a fraction of a day. 0.5 is noon, 1/24 is one hour. A date with time is the sum.
- Excel treats 1900 as a leap year for compatibility with Lotus 1-2-3. Serial 60 is the fake 1900-02-29, so day counts that cross early March 1900 are off by one. Only matters for historic data.
- A workbook can use the 1904 date system (an old Mac default, in Options). The same serial is then 1462 days later. Copying dates between a 1900 and a 1904 workbook shifts them by four years. Check Workbook.Date1904 or the option before mixing.
- Time zones do not exist in Excel. A date has no zone and no daylight saving. NOW and `TODAY` use the computer's local clock. Store timestamps in one zone, name it in the header (Created (UTC)), and convert with +hours/24. Daylight saving changes must be handled by your own rule or before import.
- Durations over 24 hours need the format [h]:mm. With h:mm, 26 hours shows as 2:00.
- Negative times show as hash marks in the 1900 system. Calculate in hours as a number (*24) when a result may be negative.

## Real dates versus text that looks like a date

- Test with `ISNUMBER(A2)`. TRUE means a real date. Text dates left align by default, real ones right align.
- `DATEVALUE` and `VALUE` read text using the locale of the machine. "03/04/2025" is 4 March in the US and 3 April in Korea or the UK. ISO text yyyy-mm-dd is read the same everywhere. Checked. `DATEVALUE("2025-03-31")` returned 45747.
- Convert unambiguous parts explicitly. `DATE(LEFT(A2,4), MID(A2,6,2), RIGHT(A2,2))`.
- Excel turns CSV values such as 1-2 or MARCH1 into dates on open, and drops leading zeros. Import through Power Query or Data, From Text with column types set to text, see [power-query-and-macros.md](power-query-and-macros.md).

## Date functions

| Function | Returns | Gotcha |
| --- | --- | --- |
| DATE(y, m, d) | a date | Overflows roll forward. DATE(2025,13,1) is 2026-01-01, DATE(2025,3,0) is the last day of February. Useful, but check inputs |
| `EOMONTH(start, months)` | last day of a month | Returns a serial, apply a date format. `EOMONTH(d,-1)`+1 is the first day of d's month |
| `EDATE(start, months)` | same day n months later | Clamps to month end. Checked: `EDATE(2025-01-31, 1)` gave 2025-02-28 |
| `NETWORKDAYS(start, end, [holidays])` | working days, both ends included | Checked: January 2025 gave 23. Holidays must be a range of real dates |
| `NETWORKDAYS.INTL(start, end, weekend, holidays)` | same, custom weekend | weekend as a 7 character string from Monday, "0000011" is Saturday and Sunday off |
| `WORKDAY(start, days, [holidays])` | date n working days away | Checked: `WORKDAY(Friday 2025-01-31, 1)` gave Monday 2025-02-03 |
| `DATEDIF(start, end, unit)` | whole years, months or days | Undocumented and not in autocomplete. The "md" unit gives wrong results. Checked: from 2024-02-29 to 2025-02-28 it counts 0 years |
| `YEARFRAC(start, end, basis)` | fraction of a year | Basis 0, the default, is US 30/360. Use 1 for actual days. Checked: basis 1 gave 0.49589 for Jan 1 to Jul 1 2025 |
| `WEEKDAY(d, 2)` | 1 Monday to 7 Sunday | Without the 2, Sunday is 1 |
| `WEEKNUM(d, 2)` | week number, weeks start Monday | Not ISO. Week 1 is the week of January 1 |
| `ISOWEEKNUM(d)` | ISO 8601 week | Checked: 2025-12-29 is week 1. The ISO year then differs from YEAR(d). Use YEAR(d-`WEEKDAY(d,2)`+4) for it |
| DAYS(end, start) | days between | Same as end-start for real dates |
| `TODAY()`, NOW() | current date, date and time | Volatile, they change on every recalculation. Type Ctrl+; for a fixed date |

Patterns.
- Fiscal year starting in April. Named by the year it starts, `YEAR(EDATE(d,-3))`. Named by the year it ends, `YEAR(EDATE(d,9))`. Companies differ, so state which one you used.
- Quarter. `ROUNDUP(MONTH(d)/3, 0)`.
- Month key for grouping. `EOMONTH(d, -1)`+1, formatted yyyy-mm. Better than TEXT(d,"yyyy-mm"), which returns text that sorts but cannot be used as a date.
- Age at a date. `DATEDIF(birth, at, "y")`, with the leap day caveat above.

## Text cleaning

- TRIM removes leading and trailing spaces and collapses inner runs to one. Checked. TRIM("  a   b ") gave "a b". It does not remove the non breaking space CHAR(160) that web copies carry. Use `TRIM(SUBSTITUTE(A2, CHAR(160), " "))`.
- `CLEAN` removes control characters 0 to 31. Line breaks inside a cell are CHAR(10).
- `SUBSTITUTE(text, old, new, [instance])` replaces by content. `REPLACE(text, start, length, new)` replaces by position.
- `UPPER`, `LOWER`, `PROPER` change case. `PROPER` capitalizes after every non letter, so "o'neil" becomes "O'Neil" and "mcdonald" becomes "Mcdonald". Check names by eye.
- FIND is case sensitive and has no wildcards. `SEARCH` is case insensitive and accepts * and ?. Both return `#VALUE!` when not found, so test with `ISNUMBER(SEARCH(...))`.
- LEN counts characters. In Korean, Japanese or Chinese locales LENB counts bytes, two per full width character.
- `REGEXTEST`, `REGEXEXTRACT` and `REGEXREPLACE` (365 only) handle patterns in one step. Checked. `REGEXTEST("abc123","[0-9]+")` returned TRUE. Give a fallback for older apps or clean in Power Query.

## Splitting and joining

- LEFT, `RIGHT`, MID with FIND or `SEARCH` work in every version. MID(A2, FIND("@",A2)+1, 100) takes the domain of an email.
- `TEXTBEFORE` and `TEXTAFTER` (2024 and 365) take the part before or after a delimiter, with an instance number. Negative instances count from the end.
- `TEXTSPLIT` (2024 and 365) splits one cell into a row, a column, or a grid. Checked. `TEXTSPLIT("a,b;c,d", ",", ";")` gave 2 rows.
- For a whole column use Data, Text to Columns or Flash Fill for a one off, and Power Query for a repeatable step. See [data-tools.md](data-tools.md).
- Joining. The & operator, `CONCAT` (2019) and `TEXTJOIN(delimiter, ignore_empty, range)` (2019). `TEXTJOIN` with ignore_empty TRUE skips blanks. `CONCATENATE` is the old name and does not accept ranges.
- A cell holds at most 32,767 characters. `TEXTJOIN` over a long list returns `#VALUE!` past that.

## Numbers and text

- Excel keeps 15 significant digits. A 16 digit card number or a long ID typed as a number loses its last digits for good. Store IDs as text, format the column as Text (@) before typing or importing.
- Leading zeros. Keep codes as text, or use a format such as 00000 when the value is truly a number.
- `VALUE` reads text using the machine locale. `NUMBERVALUE(text, decimal_sep, group_sep)` reads it with the separators you name, so it is the safe choice for imported files. Checked. `VALUE("1,234")` returned 1234 on a Korean locale machine. On a German locale the same text means 1.234.
- TEXT(value, format) returns text for display. Never feed TEXT results into math or sorting. Prefer a number format on the cell, see [formatting.md](formatting.md).
- TEXT format codes follow the display language in some locales. A German Excel expects JJJJ for the year inside TEXT. A TEXT formula built for one locale can show the wrong result in another. Number formats on cells do not have this problem.
- Checked. TEXT(1234567.891,"#,##0.0,,") returned 1.2, the comma after the digits scales by a thousand each.

## Related

- [functions.md](functions.md): version compatibility, `#VALUE!`. Which versions have `TEXTSPLIT`, `TEXTBEFORE` and the `REGEX` functions.
- [formatting.md](formatting.md): date format, custom number format. Showing dates and numbers without converting them to text.
- [data-tools.md](data-tools.md): text to columns, flash fill, remove duplicates. One off cleaning tools.
- [power-query-and-macros.md](power-query-and-macros.md): import, data types, split column. Repeatable cleaning and safe CSV import.
- [pivot.md](pivot.md): grouping dates. Month and quarter grouping inside a pivot table.
