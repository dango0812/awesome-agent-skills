# spreadsheet

Workbooks that recalculate, read clearly, carry no errors and keep everything the original file had.

## Core

- Follow the spec to the letter. The tab names, headers and formulas the user named stay exactly as given.
- Calculate with live formulas that point at input cells. Never paste a computed result or type a number inside a formula.
- Keep inputs, calculations and outputs apart, and give every assumption its own labeled cell with its source.
- Ship zero error values, and check ranges and totals by a second method. A formula that evaluates is not yet a formula that is right.
- Editing an existing file? Work on a copy, keep its conventions, and never save a values only load over it.
- Use the lightest route that delivers the request. Drive Excel only for what file libraries cannot make, such as a pivot table, a slicer or a refresh, and never in a visible window. On a large workbook or a job with many required outputs, profile and validate the data first with one short script that also saves every sheet to a fast cache such as parquet, which every later script loads instead of parsing the workbook again, then split the independent outputs, such as sheets, statistics, charts and checks, across subagents launched in one message, each writing its own file, and merge them at the end. Save a complete workbook from file libraries first, then add the Excel only parts one at a time, each with a timeout, keeping the saved workbook when a step hangs.

## Topics

The full Excel reference is in the folder, verified on Excel 365 where marked. The list with keywords is in [spreadsheet/index.md](spreadsheet/index.md).

- [functions.md](spreadsheet/functions.md). Function families, which Excel version has which function, error values, formula hygiene.
- [functions-lookup.md](spreadsheet/functions-lookup.md). XLOOKUP, INDEX MATCH, XMATCH, the VLOOKUP traps, OFFSET and INDIRECT.
- [functions-dynamic-arrays.md](spreadsheet/functions-dynamic-arrays.md). Spill rules, FILTER, UNIQUE, SORT, SEQUENCE, LET, LAMBDA, GROUPBY.
- [functions-aggregation-logic.md](spreadsheet/functions-aggregation-logic.md). SUMIFS and its family, SUMPRODUCT, SUBTOTAL, IF, IFS, IFERROR against IFNA.
- [functions-text-date.md](spreadsheet/functions-text-date.md). How Excel stores dates and times, the date functions that trip people up, cleaning, splitting and joining text.
- [functions-math-finance-stats.md](spreadsheet/functions-math-finance-stats.md). Rounding that matches what people expect, loan and return formulas with the right signs, statistics choices, functions that test what a cell holds.
- [pivot.md](spreadsheet/pivot.md). Pivot tables from start to finish, grouping, show values as, calculated fields, slicers, timelines, refresh, GETPIVOTDATA, the data model.
- [charts.md](spreadsheet/charts.md). Picking and building charts, combo and secondary axis, waterfall, histogram, sparklines, charts that grow with the data, and the settings an openpyxl chart needs before Excel shows its axes or opens the file.
- [formatting.md](spreadsheet/formatting.md). Number formats, conditional formatting, validation, freeze panes, print setup and PDF.
- [data-tools.md](spreadsheet/data-tools.md). Tables, sort, filter, remove duplicates, text to columns, goal seek, data tables, protection, names.
- [power-query-and-macros.md](spreadsheet/power-query-and-macros.md). Power Query imports and refresh, Power Pivot and DAX measures, using VBA macros safely.
- [automation.md](spreadsheet/automation.md). Choosing the route, file libraries and what they lose, Mac, LibreOffice, recalculating and scanning every cell for errors, editing sheet XML, and the mistakes openpyxl saves that Excel will not open.
- [automation-windows-com.md](spreadsheet/automation-windows-com.md). The verified Windows COM skeleton and recipes.

## When to use

- Creating or editing an xlsx, xlsm, xltx, csv or tsv file. A budget, a model, a tracker, a dashboard, a cleaned data set.
- Converting tabular data between formats, or fixing a broken or messy workbook.
- Not when the deliverable is a report, a chart image or a script. Use `data-analysis` for the question and `document` or `slides` for the result. Not for a live Google Sheet.

## Procedure

1. Frame the job. Who uses the workbook (a reader, someone filling it in, a reviewer of a model), what question it answers, which outputs must exist, and every name the user spelled out. In a one shot run, infer the rest from the request and the files, note the guesses, and report them.
2. Take stock of an existing file before touching it. Load it twice, once for formulas and once with `data_only=True` for cached values. List the sheets and their used ranges, merged ranges, defined names, tables, data validation, conditional formats, charts, pivot tables, hidden sheets, rows and columns, and the input cell convention (a font color or fill). Check for macros (xlsm), and for shapes, text boxes or slicers under `xl/drawings` and `xl/slicers` in the zip, since openpyxl drops them on save.
3. Take stock of a csv. Encoding (utf-8, utf-8 with BOM, cp949 or similar for Korean exports), delimiter, decimal comma, date formats, the real header row, total or note rows mixed into the data, and IDs with leading zeros.
4. Design the workbook before writing. List the sheets in order (for example Read me, Inputs, Data, Calc, Summary), each block's columns with units and formats, which cells are inputs, the named ranges, the charts, and whether it will be printed.
5. Plan the tests. Expected row counts, control totals from the source, two or three outputs you compute by hand, and one input you will change to watch the outputs move.
6. Pick the route by what the request needs (see Pick the tool). Values, formulas, formats, charts and tables need only a file library, which is the default. A pivot table, slicer or refresh needs the real app, if it is installed. Write the build as a script file so it can be rerun.
7. Clean in code before writing. Fix types, parse dates, trim spaces, remove duplicates, and log every change. Keep the raw data untouched on its own sheet.
8. Write the data, then the formulas. Write two or three formulas first and check that they pull the cells you meant. Then fill the block with the same pattern.
9. Format (see Formatting). Number formats, widths, header style, frozen header, filter, input validation, print setup.
10. Add charts that point at cell ranges, not typed numbers.
11. Save and run the Check. Fix in the script and rebuild.
12. Report the file path, the sheets, which cells are inputs, the route you used, the assumptions, any feature you built a stand in for, and any formula whose value will only appear when the file opens in Excel.

## Pick the tool

What each route can really do.

- File libraries (openpyxl, xlsxwriter, ExcelJS, pandas through them) write any formula as text but never calculate it. Cached values stay empty until an app recalculates, so pandas and `data_only=True` read `None`.
- They handle values, formulas, number formats, styles, widths, charts, conditional formatting, data validation, Excel tables, freeze panes, filters, defined names, comments and print setup.
- They cannot make new pivot tables, slicers, Power Query or Power Pivot models, or new VBA. openpyxl keeps an existing pivot table only partly and can break it on save. It drops shapes, text boxes and slicers.
- Dynamic array and newer functions need their stored prefixes or Excel shows `#NAME?`. `_xlfn.XLOOKUP`, `_xlfn.UNIQUE`, `_xlfn.SEQUENCE`, `_xlfn.LET`, `_xlfn.LAMBDA` (its parameters as `_xlpm.x`), and `_xlfn._xlws.FILTER`, `_xlfn._xlws.SORT`. openpyxl also writes no spill metadata, so a spilling formula may show only its first cell or an `@`. xlsxwriter's `write_dynamic_array_formula` writes the spill metadata, and its `use_future_functions` option adds the prefixes.
- The real app (Excel, Word, PowerPoint) does everything the user can do by hand, and it is the only route that gives you calculated values you can trust.

The routes from strongest to weakest. Check what is there first, and never install a desktop app.

1. The real app driven by automation. On Windows, check that Excel is registered, for example `[type]::GetTypeFromProgID("Excel.Application")` in PowerShell returns something. Drive it with PowerShell `New-Object -ComObject Excel.Application`, which needs nothing extra, or Python with pywin32 (`win32com.client.DispatchEx`, a separate instance) or xlwings. On a Mac with Excel, use xlwings or AppleScript. This route makes pivot tables (`PivotCaches().Create(1, "Data!R1C1:R500C6")` then `CreatePivotTable`, then set each field's `Orientation` and call `AddDataField`), slicers (`SlicerCaches.Add2` then `Slicers.Add`), refreshes pivots and queries, recalculates with `Application.CalculateFull()`, runs macros, exports PDF with `ExportAsFixedFormat`, and reads calculated values back.
2. LibreOffice headless, when it is already installed. Recalculation, conversion, and pivot tables through its DataPilot API from a Python UNO script. Its pivots and newer functions do not always match Excel, so read the result back.
3. File libraries only. Build everything they support. For a pivot request, build a summary block with SUMIFS or COUNTIFS formulas over the data (or a pandas pivot written out as a formula backed table), and say plainly in the report that it is not a real pivot table and why. Same for slicers (offer a filter or a validation dropdown that drives the formulas) and for queries.

Rules for the app route.

- Work on a copy and never touch a workbook the user has open. Run the app invisible with alerts off, and always close the workbook and quit in a `finally` block so no Excel process is left behind.

```powershell
$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false; $xl.DisplayAlerts = $false
try {
    $wb = $xl.Workbooks.Open("C:\work\copy.xlsx")
    $xl.CalculateFull()
    # build or refresh here, then read values back with $wb.Worksheets("Summary").Range("B5").Value2
    $wb.Save()
} finally {
    if ($wb) { $wb.Close($false) }
    $xl.Quit()
    [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl)
}
```

- Use numeric constants in PowerShell, since the named ones are not defined there. Row field 1, column field 2, page field 3, data field 4, sum -4157, count -4112.
- After the run, check that no stray Excel process is left, and close only the one you started.

Never claim a feature the file does not hold. After saving, read the file back and confirm that the pivot table, slicer, chart or formula is really there (see Check).

## Structure

- One table per block. One header row, one row per record, one kind of value per column, no blank rows or merged cells inside the data.
- The unit goes in the header, Revenue (KRW million), not in every cell.
- Inputs on their own sheet or block, each in a labeled cell. Formulas point at them and never repeat the number.
- Name sheets by what they hold. At most 31 characters and none of these characters `: \ / ? * [ ]`.
- A workbook others will fill in gets a short read me with which cells to edit and one example row. Never add an example row to a file you were asked to edit.
- Separate tables stacked on one sheet by a few empty rows. A dashboard sheet shows results and pulls them by formula from the data sheets.

## Formulas

- Reference cells. `=B5*(1+$B$6)`, never `=B5*1.05`. Named ranges such as `GrowthRate` read better than `$B$6`.
- Use absolute references (`$B$6`) for anything fixed before filling down or across.
- One formula pattern per row or column across every period. A lone cell that differs is the most common silent error.
- Guard every division. `=IF(C2=0,0,B2/C2)` or `IFERROR` when an error is expected.
- Prefer functions every version has. SUMIFS, COUNTIFS, INDEX with MATCH, IFERROR, SUMPRODUCT.
- Newer functions written from code need their stored prefix or they show `#NAME?`. For example `_xlfn.IFS`, `_xlfn.MAXIFS`, `_xlfn.TEXTJOIN`, `_xlfn.CONCAT`, plus the dynamic array ones listed in Pick the tool.
- Use XLOOKUP, FILTER, SORT, UNIQUE, LET and LAMBDA when the user asks for them, their file already uses them, or you write through the app or xlsxwriter's dynamic array call. Otherwise prefer INDEX with MATCH and sort, filter and dedupe in code, since older Excel and other engines cannot compute them.
- Quote a sheet name with a space or a dash, `='Sales Data'!B2`.
- A cross workbook link is fragile. Avoid it, or mark it and tell the user.
- Text that begins with `=` is written as a formula by openpyxl. Data from users that starts with `=`, `+`, `-` or `@` must be stored as text.

## Formatting

- One professional font across the workbook, Arial or Calibri unless the file already uses another. Body 10 to 11 point, headers 11 to 12 bold, never below 9.
- Every number has an explicit format. General shows dates as serial numbers and 30 percent as 0.3.
  - Integers `#,##0`, money `#,##0` or `$#,##0.00`, negatives in parentheses `#,##0;(#,##0);"-"`.
  - Percent `0.0%`, stored as a fraction (0.15 shows 15.0 percent, 15 shows 1500 percent).
  - Dates as real dates with `yyyy-mm-dd` or the local form. Years as labels are text, so 2026 never shows as 2,026.
  - Multiples `0.0x`, millions `#,##0.0,,"M"`.
- Set column widths. Labels 20 to 25, numbers 12 to 15, dates 12, codes 8 to 10, notes 30 to 40. Korean and other wide characters need about twice the width per character. No cell may show `###`.
- Right align numbers, left align text, center short codes. Freeze the header row and add a filter on data tables.
- Color carries meaning or goes. For financial models the usual code is blue text for typed inputs, black for formulas, green for links to other sheets, red for links to other files, yellow fill for key assumptions. Say which code you used.
- Conditional formatting sparingly, on the cells that need attention, with one rule per range.
- Data validation on every input cell of a tracker or template. A list, a number range or a date.
- Print setup on any sheet that may be printed. Landscape past about eight columns, fit to one page wide and as many tall, header rows repeated, a print area set.

## Library notes

openpyxl, the calls that are easy to get wrong:

```python
from openpyxl import load_workbook
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.workbook.defined_name import DefinedName

wb = load_workbook("in.xlsx", keep_vba=False, rich_text=False)  # keep_vba=True for xlsm
ws = wb["Data"]
ws.freeze_panes = "A2"              # header row stays; "B2" also keeps column A
ws.auto_filter.ref = ws.dimensions
ws.column_dimensions["A"].width = 24
ws["C2"].number_format = "#,##0;(#,##0);\"-\""
ws["D2"].number_format = "0.0%"
dv = DataValidation(type="list", formula1='"Open,Closed,Blocked"', allow_blank=True)
ws.add_data_validation(dv); dv.add("E2:E500")
wb.defined_names["GrowthRate"] = DefinedName("GrowthRate", attr_text="Inputs!$B$3")  # openpyxl 3.1
ws.page_setup.orientation = "landscape"
ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
ws.sheet_properties.pageSetUpPr.fitToPage = True
ws.print_title_rows = "1:1"
wb.save("out.xlsx")
```

- `data_only=True` gives cached values and no formulas. Saving that workbook replaces every formula with a constant for good. Never save it.
- A file openpyxl just wrote has no cached values, so `data_only=True` and pandas read `None` until something recalculates it.
- In a merged range only the top left cell takes a value.
- Without `keep_vba=True` an xlsm loses its macros. Without `rich_text=True` partly bold text is flattened.
- Datetimes with a time zone are rejected. Convert to naive local time first.
- On a new chart set the legend and titles not to overlay the plot, and on charts with axes set `x_axis.delete = False` and `y_axis.delete = False`, or Excel may hide the axes.
- `pandas.DataFrame.to_excel` to an existing path replaces the whole file. Use `ExcelWriter(path, mode="a", if_sheet_exists="replace")` to swap one sheet, or write with pandas and format with openpyxl afterwards.
- For very large data use `Workbook(write_only=True)`. A sheet holds at most 1,048,576 rows and 16,384 columns.

## Cases to cover

- Merged cells inside data, or a header split over two rows.
- Dates stored as text, mixed date formats in one column, and two digit years.
- Numbers stored as text with thousand separators, currency signs or trailing spaces, so SUM skips them.
- IDs, phone numbers and postal codes that lose their leading zeros.
- A formula range that stops one row short after rows were added, or a total row counted inside its own range.
- A value only load saved over the original, wiping every formula.
- Macros, shapes, slicers, pivot tables or external links lost on save. Check first and tell the user.
- A formula the recalculation engine cannot compute, leaving an empty or stale value.
- Division by zero on an empty month, a lookup that finds nothing, a circular reference.
- Hidden rows, hidden sheets or an active filter that hide data from the reader or from SUBTOTAL.
- Percentages stored as whole numbers, a currency mix in one column, floating point noise such as 0.30000000000000004.
- Duplicate or empty header names, which break Excel tables and pandas.
- A csv in the wrong encoding, so Korean text turns to garbage, or a semicolon delimiter with decimal commas.
- Untrusted text starting with `=`, which becomes a live formula.
- A file open in Excel, which locks it on Windows.
- A data set past the row limit, which must be split or summarized.

## Red flags

- I will compute it in Python and write the number. Write the formula so the sheet stays live.
- I will just type 1.05 in the formula. Put the rate in a labeled input cell and point at it.
- The recalc shows no errors, so it is right. Check two or three results by hand and one total by a second method.
- I will load with data_only and save. That wipes the formulas. Load twice, save only the formula load.
- The default width is fine. It is not. Set widths and look for `###`.
- I will use XLOOKUP, it is nicer. Use INDEX with MATCH unless the user's file already relies on newer functions.
- I will call this summary a pivot table. A formula summary is not one. Build a real pivot through the app, or say plainly what you built instead.
- openpyxl will keep their pivot tables. It may not. Use the app route on an existing pivot, or check the pivot parts survived the save.
- I will tidy their layout while I am in there. Change only what was asked, and keep their colors and formats.
- I need to ask what format they want, and nobody is there. Infer from the file or the request, state it, go on.
- I will install LibreOffice to recalculate. Do not. Verify the formulas by reading them and say the values were not computed.

## Check

1. Reopen the saved file. List every sheet with its used range, the number of formula cells, merged ranges, defined names, charts and data validations. Compare with the plan and, for an edit, with the original's inventory, so nothing was lost.
2. On the app route, run `CalculateFull` on a copy, save, and read the values back with `data_only=True`. On the file library route, do not start an app only to recalculate. Steps 4 and 5 prove the formulas, and Excel calculates them when the file opens.
3. Scan every cell value for `#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`, `#N/A`, `#NUM!` and `#NULL!`. Zero is the only pass. If you think an error was already there, prove it by reading the original with `data_only=True`.
4. Without an engine, read each formula back. Check that every range covers the first and last data row (`ws.max_row`), that every row of a block uses the same pattern with only the row number changing, and that every named range points where its name says.
5. Recompute the key totals a second way, for example with pandas from the raw sheet, and compare to the workbook's results. Match the row count and the control totals from the source.
6. On the app route, change one input on a copy, recalculate, and confirm the outputs move by the amount you expect.
7. Spot check formats. One cell per numeric column shows the right format, dates are dates, percent columns are not all 0.0 percent, no column shows `###`.
8. Search chart titles, series names and cells for leftover tokens such as TODO, xxxx or an unreplaced brace.
9. Confirm every promised feature is in the file. Pivot tables under `xl/pivotTables` in the zip (or `ws._pivots` in openpyxl), slicers under `xl/slicers`, charts under `xl/charts`, tables, validations and defined names in the reload. Through the app, list `PivotTables().Count`, `SlicerCaches.Count` and the calculated values. If a feature is missing, fix it or say so. Never report it as done.
10. Report what passed, what could not be computed or checked, and the assumptions. Use `verify-work` for the final evidence.
