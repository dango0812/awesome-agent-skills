# Tables, names, validation and data tools

Excel tables and structured references, defined names, dropdown lists, sorting and filtering, cleaning tools, what-if analysis, external links and protection, with the traps that silently damage data.

Keywords: excel table, structured reference, defined name, named range, data validation, dropdown list, dependent dropdown, sort, filter, advanced filter, remove duplicates, text to columns, flash fill, goal seek, data table, solver, external links, protect sheet, 엑셀 표, 구조적 참조, 이름 정의, 데이터 유효성 검사, 드롭다운 목록, 고급 필터, 중복 제거, 텍스트 나누기, 목표값 찾기, 해 찾기, 시트 보호, 통합 문서 보호

## Excel tables

Turn every block of records into a table (Ctrl+T, or Insert, Table). It is the single best habit for a workbook that will grow.

- The table grows with new rows typed or pasted directly below it. Formulas, charts, pivots, validation and conditional formatting that point at it follow. Verified. After ListRows.Add, =SUM(Sales[Amount]) included the new row at once.
- Name every table (Table Design, Table Name) with a plain word, no spaces: Sales, Customers. Table1 tells nobody anything.
- A formula typed in one cell of a column fills the whole column (calculated column). Keep one formula per column. A cell that differs gets a green triangle.
- The Total Row uses `SUBTOTAL`, so it respects filters.
- Tables cannot hold merged cells or spilling formulas. Put dynamic array formulas next to the table.
- A protected sheet stops a table from growing. Unlock or leave room before protecting.
- Convert to Range keeps the look but turns structured references into normal references.

### Structured references

| Reference | Means |
| --- | --- |
| Sales[Amount] | the data cells of the column |
| Sales[@Amount] | the same row as the formula (this row) |
| Sales[#Headers] | the header row |
| Sales[#Totals] | the total row |
| Sales[#All] | headers, data and totals |
| Sales[[Units]:[Amount]] | a block of adjacent columns |
| Sales[[Amount]:[Amount]] | Amount, locked when the formula is filled sideways |

- Dragging a formula with Sales[Amount] to the right shifts it to the next column. Use the [[Amount]:[Amount]] form to lock it, or copy and paste instead of dragging.
- Column names with special characters such as #, %, brackets or quotes need an extra pair of brackets or an escape. Click the cells while typing the formula and let Excel write the reference.
- Data validation and conditional formatting do not accept structured references directly. Point them at a defined name that refers to the column, or at a spill reference.
- Another workbook can refer to a table only while that workbook is open. Another reason to avoid external links.

## Defined names

- Formulas, Name Manager, or Define Name. A name can refer to a cell, a range, a constant (=0.05) or a formula, including `LAMBDA`. Verified by COM with Names.Add.
- Use names for key inputs (TaxRate, StartDate) so formulas read as sentences. Do not name every cell, a reader then cannot find anything.
- Scope is workbook or one sheet. Sheet scoped names allow the same name on each monthly sheet, but confuse readers. Default to workbook scope.
- Create from Selection names a range by its header label.
- Names that show #REF! point to deleted cells. Names carried in from old files and add ins may be hidden. Clean them in Name Manager before handing over a file.
- Print_Area and Print_Titles are names Excel creates for page setup. Leave them.
- A name that refers to a spill (=Calc!$H$2#) resizes with it. Use this for validation lists and chart series.

## Data validation and dropdown lists

- Data, Data Validation, Allow List. Source can be typed (North,South,East,West), a range ($H$2:$H$10), a name, or a spill reference ($H$2#). All verified by COM.
- A typed list uses the list separator of the user's locale in the dialog. Code and files use commas.
- For a list that grows, use a table column through a defined name, or a spill such as `=SORT(UNIQUE(Sales[Region]))` in a helper area.
- Dependent dropdowns, such as Product after Category.
  - 365. Put `=FILTER(Products[Name], Products[Category]=$B2)` in a helper area per row or for the active selection, and point the second list at its spill.
  - Any version. One defined name per category holding its products, named exactly like the category (no spaces), and a list source of `=INDIRECT($B2)`. `INDIRECT` is volatile, see [functions-lookup.md](functions-lookup.md). Note it in the instructions sheet.
  - Clear the second cell when the first changes, or flag mismatches with conditional formatting. Validation does not recheck existing values.
- Other rules. Whole number, decimal, date between, text length, and Custom with a formula such as `=COUNTIF($A:$A,A2)=1` for unique IDs.
- Input Message tells the user what to enter. Error Alert Stop blocks, Warning and Information only warn.
- Validation does not stop paste. Pasting a value over a validated cell removes the rule or the check. Use Data, Data Validation, Circle Invalid Data to find bad values after the fact.

## Sort and filter

- Sort the whole table, never one column. Sorting a range that misses a column scrambles every record. With a table, any sort keeps rows together.
- Sort by several levels in the Sort dialog. Custom lists (Jan, Feb ...) sort months by calendar.
- Formulas that refer to cells in other rows of the same range get scrambled by sorting. Keep row formulas self contained or sort the source, not the report.
- AutoFilter. Ctrl+Shift+L. Filters by value, text rules, number rules, date periods and color. Verified by COM. A Region filter left 12 of 48 rows visible.
- Copying a filtered range copies only visible rows. Pasting into a filtered range also writes into hidden rows. Never paste into a filtered range, clear the filter first or paste with Go To Special, Visible cells only into a contiguous range.
- SUM over a filtered column still counts hidden rows. Use `SUBTOTAL(109, range)` or the table Total Row.
- Advanced Filter (Data, Advanced): a criteria range with the same headers. Conditions on one row are AND, on separate rows are OR. It can copy the result elsewhere and keep unique records only. Not run in the lab. In 365, `FILTER` is easier to audit.

## Cleaning tools

- Remove Duplicates (Data tab) deletes rows for good and keeps the first occurrence. Verified by COM. 48 rows reduced to 12 Region and Product pairs plus the header. Run it on a copy. It is case insensitive, but trailing spaces make values differ, so TRIM first. `UNIQUE` in 365 gives the same list without deleting.
- Text to Columns splits by a delimiter or fixed widths. Verified by COM. Set ID and code columns to Text in step 3 or their leading zeros vanish. Set date columns to the source order (DMY or MDY). It overwrites columns to the right without asking when run from code with alerts off.
- Flash Fill (Ctrl+E) copies a pattern from one or two typed examples. The results are static values and may be wrong on odd rows. Check them, and use formulas or Power Query when the data will change. Not run in the lab.
- Find and Replace with Match entire cell contents, and with wildcards (~* for a literal star).
- Go To Special (F5, Special) selects blanks, constants, formulas, errors or visible cells. Selecting blanks then typing =above cell and Ctrl+Enter fills down group labels.
- Consolidate (Data tab) sums ranges from several sheets by matching labels. It is static unless you tick links. For anything repeated, append the sheets in Power Query and summarize with a pivot instead. Not run in the lab.

## What-if analysis

- Goal Seek (Data, What-If Analysis) changes one input until one formula hits a target. It overwrites the input cell with the answer. Verified by COM. It set the loan amount to 279,422.43 for a 1,500 monthly payment. Record the original value first.
- Data Table runs a formula over a list of input values. One variable: inputs down a column, the formula one row above and one column right, then Data Table with that column input cell. Two variables: inputs across the top and down the side, formula in the corner. Verified by COM. Excel filled the body with {`=TABLE(,B1)`}.
- Data tables recalculate on every change and slow big models. Set calculation to Automatic except for data tables and press F9 when needed.
- The input cell of a data table must be on the same sheet as the table.
- Scenario Manager stores named sets of input values and builds a summary sheet. The summary is static, rebuild it after changes. A scenario table with `CHOOSE` or `INDEX` on a selector cell is easier to audit. Not run in the lab.
- Solver (an add in, File, Options, Add-ins, Excel Add-ins, Solver) finds inputs that maximize, minimize or hit a value under constraints. Simplex LP for linear problems, GRG Nonlinear for smooth ones, Evolutionary for the rest. Keep a copy of the inputs, Solver overwrites them. Driving Solver from code needs the add in loaded and its own functions (SolverOk, SolverAdd, SolverSolve through Application.Run). Not run in the lab.

## External links

- A formula like ='[Budget.xlsx]Sheet1'!$A$1 links to another file. It breaks when that file moves or is renamed, and `SUMIFS` through it shows `#VALUE!` while the file is closed.
- Data, Edit Links (Workbook Links in 365) lists them. Break Link replaces them with values. Change Source repoints them.
- Links also hide in defined names, charts, conditional formatting, validation and pivot sources. Workbook.LinkSources(1) lists them from code.
- When automating, open with links not updated (UpdateLinks 0) and AskToUpdateLinks off, so no prompt blocks a hidden Excel. Used in the lab scripts.
- Prefer copying the needed data in (or a Power Query that imports it) over live links.

## Protection

- Sheet protection locks cells whose Locked property is on, which is every cell by default. Unlock input cells first (Format Cells, Protection), then Review, Protect Sheet. Verified by COM. Writing to a locked cell was refused and writing to an unlocked input cell worked.
- In the Protect Sheet dialog allow what users need: select cells, format, sort, use AutoFilter, use PivotTable. Allowing Sort is not enough when the range holds locked cells, Excel still refuses. Test what you allowed.
- Hidden plus protection hides formulas from the formula bar.
- Allow Edit Ranges grants ranges to specific users or a password.
- Workbook structure protection stops adding, deleting, renaming or unhiding sheets.
- None of these are security. Sheet and structure passwords are easy to remove. Only File, Info, Protect Workbook, Encrypt with Password encrypts the file. Tell the user this when they ask for protection of sensitive data.
- Write the password where the user can find it, or they lose access to their own file. Do not set a password unless asked.
- From code, Protect with UserInterfaceOnly lets code edit a protected sheet, but that flag is not saved and must be set after every open.

## Related

- [functions-lookup.md](functions-lookup.md): `INDIRECT`, structured references in lookups. Dependent dropdown trade offs.
- [functions-dynamic-arrays.md](functions-dynamic-arrays.md): spill, `UNIQUE`, `FILTER`. Growing lists for validation.
- [pivot.md](pivot.md): source table, slicer on a table. Tables are the right pivot source.
- [formatting.md](formatting.md): conditional formatting, table style. Formats that follow a table.
- [power-query-and-macros.md](power-query-and-macros.md): append, merge, cleaning, consolidate. Repeatable versions of these one off tools.
- [functions-math-finance-stats.md](functions-math-finance-stats.md): PMT, goal seek targets. The formulas what-if tools solve.
- [automation-windows-com.md](automation-windows-com.md): RemoveDuplicates, GoalSeek, Protect, lock check. These tools from code.
- [../data-analysis/finance-forecasting.md](../data-analysis/finance-forecasting.md): scenario, sensitivity. When a data table or scenario set fits a forecast.
- [../data-analysis/valuation-dcf.md](../data-analysis/valuation-dcf.md): sensitivity table. Two variable data tables for valuation.
