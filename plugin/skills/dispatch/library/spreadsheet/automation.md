# Building Excel files from an agent

How to choose between driving the installed Excel, LibreOffice and file libraries, what each route can and cannot build, and the checks that keep a delivered file honest.

Keywords: excel automation, openpyxl, xlsxwriter, exceljs, sheetjs, pandas to_excel, libreoffice headless, soffice, uno, xlwings, applescript, com, recalculation, cached values, data_only, _xlfn prefix, _xlws, _xlpm, keep_vba, file round trip, 엑셀 자동화, 엑셀 파일 생성, 파이썬 엑셀, 오픈파이엑셀, 리브레오피스, 재계산, 수식 계산, 맥 엑셀

## The rule that comes first

Never claim a feature the file does not hold. After building, open the file again and confirm each promised object exists: the pivot table (not a values table), the slicer, the chart type, the validation list, the formulas (not pasted numbers). If a route could not build something, say so plainly and give the user the clicks to add it, or the alternative you used.

## Choose the route

Check in this order and take the first that works. Do not install Excel or LibreOffice for a task, use what is there.

| Route | Use when | Can build |
| --- | --- | --- |
| 1. Installed Excel on Windows through COM | Excel is installed and the user's files are local | Everything, with Excel's own calculation |
| 2. Installed Excel on a Mac through xlwings or AppleScript | Mac with Excel | Most things, fewer tested recipes |
| 3. LibreOffice headless | No Excel, LibreOffice present | Recalculation, basic pivots, PDF |
| 4. File library (openpyxl, xlsxwriter, ExcelJS) | No office app, or a server | Values, formulas as text, styles, basic charts, conditional formatting, validation, tables |

How to detect.
- Windows Excel. Run Test-Path "C:\Program Files\Microsoft Office\root\Office16\EXCEL.EXE", or try New-Object -ComObject Excel.Application in a try block and quit it.
- Mac Excel. Run test -d "/Applications/Microsoft Excel.app".
- LibreOffice. Look for soffice or libreoffice on the PATH, or C:\Program Files\LibreOffice\program\soffice.exe, or /Applications/LibreOffice.app.
- Python libraries. Run python -c "import openpyxl". On the test machine openpyxl 3.1.5 was present, pywin32, xlwings and xlsxwriter were not.

Mixing routes is normal. Write data and styles with openpyxl, then open the result in Excel through COM to add the pivot, recalculate and export the PDF. Do the library step first, because a library save afterwards would delete what Excel added (see the round trip table below).

## Route 1, Windows Excel through COM

Verified in depth. Read [automation-windows-com.md](automation-windows-com.md) for the safe skeleton, the cleanup that really ends Excel, and recipes for pivots, slicers, charts, recalculation, read back, Power Query and PDF export.

## Route 2, Excel on a Mac (not verified here)

There was no Mac in the lab, so nothing in this section was run.
- xlwings drives Mac Excel through AppleScript. Values, formulas, recalculation, opening and saving work as on Windows. Its .api object is an appscript object, not COM, so the Windows recipes for pivots, slicers and charts do not carry over line by line. Expect gaps.
- AppleScript. Use tell application "Microsoft Excel" to open, calculate, save, close, and run VB macro "Book.xlsm!MacroName" to run a macro that already exists in the file.
- Mac Excel is sandboxed. The first time it touches a file outside its own folders it shows a Grant File Access dialog that blocks a headless run. Work in a folder Excel already has access to, or ask the user to grant it once.
- Power Pivot and data model editing do not exist on Mac. Power Query exists in 365 for common sources.
- Safety rules are the same. Work on a copy, never touch a workbook the user has open, quit what you started.

## Route 3, LibreOffice headless (not verified here)

LibreOffice was not installed on the test machine. These are the standard methods, check the result before you rely on them.
- Convert or export with soffice --headless --convert-to pdf --outdir out in.xlsx. Convert to xlsx the same way.
- Recalculation on load is a setting. A plain convert may keep old cached values. For a guaranteed recalculation, run a small Python UNO or Basic macro inside LibreOffice that loads the file, calls calculateAll() on the document, and stores it to a new file.
- Recalculate a copy, never the original. LibreOffice rewrites the whole file on save and can change styles, drop slicers, timelines, waterfall and histogram charts, the data model and Power Query, and convert features it does not know. Use the recalculated copy to read and check values, and deliver the file built on your main route.
- Pivot tables are called DataPilot in its API. See [pivot.md](pivot.md) for the outline.
- Function support differs from Excel. See [functions.md](functions.md). A function LibreOffice lacks keeps whatever value the file stored, or shows #NAME?, even though Excel would calculate it.
- A second soffice started while one is running hands the job to the first. Use a private profile (-env:UserInstallation=file:///tmp/lo_profile) for parallel or isolated runs, and do not leave soffice processes behind.

## Route 4, file libraries

### What each can do

| Feature | openpyxl | xlsxwriter | ExcelJS |
| --- | --- | --- | --- |
| Read existing files | yes | no, write only | yes |
| Edit an existing file | yes, with losses below | no | yes, with losses |
| Formulas | stored as text, never calculated | stored as text, optional cached result | stored as text, optional cached result |
| Dynamic array formulas that spill | no, they open with @ and one value | yes, write_dynamic_array_formula | not verified |
| Charts | common 2D and combo types | common types, combo, secondary axis | none |
| Waterfall, histogram, treemap, map | no | no | no |
| Sparklines | no | yes | no |
| Conditional formatting and validation | yes | yes | yes |
| Excel tables | yes | yes | yes |
| Pivot tables and slicers | cannot create, keeps an existing pivot, drops slicers | no | limited pivot in recent versions, not verified |
| Macros | keeps them with keep_vba=True | can add an existing vbaProject.bin | no |

Only openpyxl was run in the lab. xlsxwriter and ExcelJS rows come from their documentation.

### Formulas written by a library

- A library writes formula text and no value. Every reader that uses cached values (pandas, openpyxl data_only, previews, mail attachments) sees nothing until Excel or LibreOffice calculates. Verified. Data_only on an openpyxl file returned None.
- openpyxl marks the workbook for full calculation on load, so Excel calculates when it opens the file. Verified. Values were there without a calculate call, and after Excel saved, data_only read them, including the text #NAME? for a broken formula.
- Write function names in the file's internal form. Verified in Excel 16 with openpyxl files.
  - Functions added after Excel 2007 need _xlfn. in front, such as _xlfn.XLOOKUP, _xlfn.IFS, _xlfn.TEXTJOIN, _xlfn.MAXIFS, _xlfn.CONCAT, _xlfn.XMATCH. Bare XLOOKUP, IFS and TEXTJOIN showed #NAME?. The prefixed ones calculated.
  - FILTER and SORT need _xlfn._xlws.FILTER and _xlfn._xlws.SORT. UNIQUE, SORTBY, SEQUENCE and RANDARRAY need only _xlfn.
  - LET and LAMBDA parameter names need _xlpm., such as _xlfn.LET(_xlpm.x,5,_xlpm.x*2). This returned 10.
  - Older functions (SUMIFS, INDEX, MATCH, IFERROR, SUMPRODUCT) need no prefix.
- Even prefixed, a dynamic array formula from openpyxl opened as =@UNIQUE(...) with one value and no spill. openpyxl's ArrayFormula('D1:D4', ...) writes a legacy array that fills exactly that range. For real spills, write the formula through Excel (Formula2), use xlsxwriter's dynamic array method, or compute the list in code and write values with a note.
- openpyxl reads a spilled formula from an Excel file as an ArrayFormula object, not a string. Use its .text when you inspect formulas.
- Each new formula cell needs its own number format. Nothing infers dates or percents.
- Sheet names with spaces must be quoted in formulas, 'My Sheet'!A1.

### Reading values and formulas

- load_workbook(path) gives formulas, load_workbook(path, data_only=True) gives the values Excel last saved. Load twice to see both.
- Never save a workbook loaded with data_only=True over a real file. Verified. After such a save, the formula =SUM(Sales[Amount]) was replaced by the number 10812 for good.
- Cached values can be stale if someone changed inputs with a library and no app recalculated.

### What an openpyxl load and save keeps (verified)

Each line was tested by building the feature in Excel through COM, loading and saving with openpyxl 3.1.5, then opening the result in Excel 16 through COM.

| Feature | After openpyxl save |
| --- | --- |
| Values, formulas, Excel tables, a dynamic array formula's text | kept |
| Conditional formatting (data bars, color scales, icon sets, formula rules) | kept |
| Data validation lists, including a spill reference source | kept |
| Print titles and print area | kept |
| Column, combo with secondary axis, scatter charts | kept |
| Pivot table and pivot chart | kept, and RefreshAll worked |
| Slicers and timelines | deleted, with a warning that the extension is not supported |
| Sparklines | deleted |
| Waterfall and histogram charts | deleted silently |
| Data model and its connections | deleted silently |
| A table loaded by Power Query | the file no longer opened in Excel at all |

Not tested here, reported by openpyxl's documentation and other sources. Cell styles and defined names are kept. Shapes and text boxes are lost, images need Pillow and may be lost, comments are kept but resized, and macros are lost unless keep_vba=True.

Before editing a user's file with openpyxl, list what it holds (unzip and look for xl/slicers, xl/timelines, xl/pivotTables, xl/model, customXml with DataMashup, xl/charts/chartEx, x14:sparklineGroups, xl/drawings with shapes, xl/vbaProject.bin). If any are present, edit through Excel instead, or tell the user what would be lost and get a yes first.

### Template route for pivots (verified)

Build the pivot in Excel once on an Excel table. Later, write new data with openpyxl, extend the table's ref to the new last row, set the pivot cache's refreshOnLoad to True and save. Excel showed the new totals on open. Slicers are lost and other readers see stale numbers until Excel opens it. Details in [pivot.md](pivot.md).

### Other libraries

- xlsxwriter. New files only. write_formula accepts a value argument that becomes the cached result. The use_future_functions option adds _xlfn prefixes for you. Sparklines, combo charts, tables, validation and conditional formatting are supported. No pivots.
- ExcelJS (Node): reads and writes. Formulas as { formula, result }. No charts, and charts in a loaded file are lost on save. Pivot support is minimal. Not run in the lab.
- SheetJS community edition. Values and formulas, no styles. Fine for data exchange, not for formatted reports.
- pandas to_excel writes values only and replaces the file. With mode="a" and if_sheet_exists="replace" it uses openpyxl and inherits every loss above. read_excel reads cached values, so formula cells from an uncalculated file read as NaN.

## Delivery checks for every route

- Recalculate with an engine you have. Excel through COM is exact. LibreOffice is close but differs for new functions. Without an engine, read every formula back and check its ranges by hand.
- Search every sheet for error values after recalculating. See [automation-windows-com.md](automation-windows-com.md) for SpecialCells on Windows, or scan data_only values for strings starting with #.
- Check a few totals a second way, such as a SUMIFS against the pivot grand total or a sum in code.
- Change one input and confirm the outputs move.
- Reopen the saved file and count the objects you promised: sheets, tables, pivots, slicers, charts by type, validation rules, named ranges.
- Export a PDF or a chart image and look at it when layout matters.
- Leave the file with A1 selected on each sheet, the first sheet active, and calculation set to automatic.
- Report which route built which part and anything you could not build.

## Related

- [automation-windows-com.md](automation-windows-com.md): COM, PowerShell, Formula2, cleanup. The verified Windows route in full.
- [pivot.md](pivot.md): pivot routes, refreshOnLoad, DataPilot. Building pivots on each route.
- [charts.md](charts.md): chartex, waterfall, sparklines. Which charts each route can build.
- [functions.md](functions.md): version compatibility, _xlfn, LibreOffice support. Which functions survive which app.
- [functions-dynamic-arrays.md](functions-dynamic-arrays.md): spill, @ operator. Why library written arrays do not spill.
- [power-query-and-macros.md](power-query-and-macros.md): Power Query, data model, keep_vba. Features libraries break.
- [formatting.md](formatting.md): number formats, conditional formatting. Formatting that libraries keep.
