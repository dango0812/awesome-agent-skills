# Building Excel files from an agent

How to choose between driving the installed Excel, LibreOffice and file libraries, what each route can and cannot build, and the checks that keep a delivered file honest.

Keywords: excel automation, openpyxl, xlsxwriter, exceljs, sheetjs, pandas to_excel, libreoffice headless, soffice, uno, xlwings, applescript, com, recalculation, cached values, data_only, _xlfn prefix, _xlws, _xlpm, keep_vba, file round trip, formula errors, 수식 오류 검사, 엑셀 자동화, 엑셀 파일 생성, 파이썬 엑셀, 오픈파이엑셀, 리브레오피스, 재계산, 수식 계산, 맥 엑셀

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
- Windows Excel. Run `Test-Path "C:\Program Files\Microsoft Office\root\Office16\EXCEL.EXE"`, or try New-Object -ComObject Excel.Application in a try block and quit it.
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
  - Functions added after Excel 2007 need _xlfn. in front, such as `_xlfn.XLOOKUP`, `_xlfn.IFS`, `_xlfn.TEXTJOIN`, `_xlfn.MAXIFS`, `_xlfn.CONCAT`, `_xlfn.XMATCH`. Bare `XLOOKUP`, `IFS` and `TEXTJOIN` showed #NAME?. The prefixed ones calculated.
  - `FILTER` and `SORT` need `_xlfn._xlws.FILTER` and `_xlfn._xlws.SORT`. `UNIQUE`, `SORTBY`, `SEQUENCE` and `RANDARRAY` need only _xlfn.
  - `LET` and `LAMBDA` parameter names need _xlpm., such as `_xlfn.LET(_xlpm.x,5,_xlpm.x*2)`. This returned 10.
  - Older functions (`SUMIFS`, `INDEX`, `MATCH`, `IFERROR`, `SUMPRODUCT`) need no prefix. When the file must also calculate in LibreOffice or an older Excel, prefer them, and sort, filter or remove duplicates in code before writing the cells. See [functions.md](functions.md) for which LibreOffice release has which function.
- Even prefixed, a dynamic array formula from openpyxl opened as `=@UNIQUE(...)` with one value and no spill. openpyxl's ArrayFormula('D1:D4', ...) writes a legacy array that fills exactly that range. For real spills, write the formula through Excel (Formula2), use xlsxwriter's dynamic array method, or compute the list in code and write values with a note.
- openpyxl reads a spilled formula from an Excel file as an ArrayFormula object, not a string. Use its .text when you inspect formulas.
- Each new formula cell needs its own number format. Nothing infers dates or percents, so a date shows as 45337 and 30% as 0.3.
- Sheet names with spaces must be quoted in formulas, 'My Sheet'!A1.
- openpyxl does not check formula text. An unbalanced parenthesis such as `=SUM(A1` and too few arguments such as `=ROUND(A1)` were saved as written, and Excel then would not open the file. Verified, see the list of such traps below.
- A formula whose result is an empty string reads back as None, even after an engine calculated it. Verified. Excel stored `=IF(A1>0,"","x")` with an empty cached value, and data_only gave None. When you read results, treat None and "" alike for formula cells.

### Reading values and formulas

- load_workbook(path) gives formulas, load_workbook(path, data_only=True) gives the values Excel last saved. Load twice to see both.
- Never save a workbook loaded with data_only=True over a real file. Verified. After such a save, the formula =SUM(Sales[Amount]) was replaced by the number 10812 for good.
- Cached values can be stale if someone changed inputs with a library and no app recalculated.
- Merged cells take a value only in their top-left cell. Verified. Writing to another cell of the range raised AttributeError, because openpyxl makes those cells read-only MergedCell objects.
- Text that is partly bold or italic inside one cell is flattened to plain text by a normal load, and the save writes it back plain. Verified. load_workbook(path, rich_text=True) kept the runs, and the cell value was then a CellRichText object, not a str, so code that expects strings must convert it.

### Recalculate, then scan every cell for errors

A library writes formulas with no results, so nothing you or anyone else reads from the file is checked until an engine calculates it. Do this on every workbook that holds formulas, small ones included.

1. Write two or three of the formulas first, calculate, and confirm they pull the cells you meant. Then fill the rest of the grid. The scan below only catches formulas that fail. A `SUM` that stops one row early calculates without complaint and is still wrong, so check the first few by hand.
2. Calculate a copy with the engine you have. Excel through COM is exact (code below). LibreOffice works on a copy too, through a small macro that calls calculateAll and stores the file (not verified here, LibreOffice was not installed).
3. Scan every cell on every sheet of the calculated copy for an error value. Fix the cause, recalculate and scan again until the count is zero.
4. Before you blame an error on the file you were given, check that file. Load the untouched original with data_only=True and read the same cell. The error value carries no sign of who made it, so only the original can show it was there first.
5. Report how many errors the scan found and what you changed.

```python
import os, shutil, win32com.client as win32
from openpyxl import load_workbook

def recalc_copy(src, dst):
    """Calculate a copy in a private Excel so cached values exist for every reader."""
    shutil.copyfile(src, dst)
    xl = win32.DispatchEx('Excel.Application')    # a new Excel, never the user's
    xl.Visible = False; xl.DisplayAlerts = False
    try:
        wb = xl.Workbooks.Open(os.path.abspath(dst))
        xl.CalculateFullRebuild()
        wb.Save(); wb.Close(False)
    finally:
        xl.Quit()

def formula_errors(path):
    """Every cell on every sheet whose calculated value is an error."""
    wb = load_workbook(path, data_only=True)
    return [(ws.title, c.coordinate, c.value)
            for ws in wb.worksheets for row in ws.iter_rows() for c in row
            if c.data_type == 'e']
```

Verified with openpyxl 3.1.5, pywin32 and Excel 16. On a sheet with a division by zero, a bare `XLOOKUP`, a prefixed `_xlfn.XLOOKUP` and a `SUM`, the scan returned exactly the #DIV/0! and the #NAME? cells. Testing data_type for 'e' catches every error the file stores, and a text cell such as "#hashtag" stays type 's'. Excel saves the newer errors as `#VALUE!` in the cell and keeps the real kind in xl/metadata.xml. Verified. A `#SPILL!` and a `#CALC!` made in Excel both read back as `#VALUE!`. So a `#VALUE!` from the scan may be one of those, and the cell itself in Excel tells you which. For the cleanup that makes sure Excel really ends, see [automation-windows-com.md](automation-windows-com.md).

When the engine cannot calculate a formula, the scan can mislead. This happens when LibreOffice lacks a function the file uses, or a formula links to another workbook that is not there. The engine leaves such a cell alone, so it holds its old cached value, or no value at all if openpyxl saved the file last. Formulas further down the chain then fail even though they are written correctly, and a formula wrapped in `IFERROR` hides the problem by showing its fallback. Do not rewrite a correct formula to please the scan. List those cells and tell the user that only Excel will calculate them. This paragraph comes from LibreOffice behavior that was not run here.

### Editing the sheet XML by hand

Some fixes are easier in the XML than through a library, for example to keep slicers or shapes that an openpyxl save would delete.

- When you change a formula in xl/worksheets/sheetN.xml, delete that cell's `<v>` element as well. Verified. In a file saved by Excel, the formula `SUM(A1:A2)` was changed to `A1*5` and its `<v>10</v>` kept. Excel opened it still showing 10, and data_only read 10. With the `<v>` removed, Excel showed the right 50 on open.
- The other way is to add fullCalcOnLoad="1" to the `<calcPr>` element in xl/workbook.xml, which makes Excel calculate everything on open. Verified, Excel then showed 50 even with the stale value left in. Files saved by Excel do not have it. Files written by openpyxl do.
- A stale value is worse than a missing one. Every tool that reads cached values, and every recalculation check that keeps old values for formulas it cannot compute, will report the old number as if it were right.
- Unpack and repack with Python's zipfile, and do not reformat the XML. The safe unpack and the package checks are the same as for Word files, see [../document/xml-editing.md](../document/xml-editing.md).

### Mistakes openpyxl saves and Excel will not open

openpyxl writes what you give it without checking. Each mistake below was saved by openpyxl 3.1.5, then Workbooks.Open through COM with alerts off raised an error, while the same workbook with the fix in the last column opened. Opening in repair mode (CorruptLoad 1) through COM failed too for the ones tried. On screen Excel is reported to offer a repair, which may drop the broken part.

| Mistake | Example | Write instead |
| --- | --- | --- |
| Unclosed quote in a number format | `'0.00 "USD'` | `'0.00 "USD"'` |
| Defined name whose text starts with an equals sign | `DefinedName('Rate', attr_text='=Sheet!$A$1')` | `attr_text='Sheet!$A$1'` |
| Two table columns with the same header, or an empty header | headers Amount and Amount in one table, or a blank header cell (openpyxl only warns that headings must be strings) | Unique, non-empty text headers |
| A table name that reads as a cell address | `Table(displayName='T1', ref='A1:B2')` | A name like `Sales` or `tblSales` |
| Unbalanced parenthesis | `=SUM(A1` | `=SUM(A1)` |
| Too few arguments | `=ROUND(A1)` | `=ROUND(A1,0)` |
| Date axis chart without the value axis pointing at it | `LineChart` with a `DateAxis` | `chart.y_axis.crossAx = 500`, see [charts.md](charts.md) |

Make the Excel open a gate. When Excel is installed, open the saved file through COM with DisplayAlerts off before you deliver it. An error on open means Excel wants to repair the file. Find the cause, because the user will see a repair prompt.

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

Shapes and text boxes are deleted too. Verified. A text box made in Excel lived in xl/drawings/drawing1.xml as an `<xdr:sp ` element, and after an openpyxl load and save the drawing part was gone. Not tested here, reported by openpyxl's documentation and other sources. Cell styles and defined names are kept, images need Pillow and may be lost, comments are kept but resized, and macros are lost unless keep_vba=True.

Before editing a user's file with openpyxl, list what it holds (unzip and look for xl/slicers, xl/timelines, xl/pivotTables, xl/model, customXml with DataMashup, xl/charts/chartEx, x14:sparklineGroups, `<xdr:sp ` with its trailing space inside xl/drawings for shapes and text boxes, xl/vbaProject.bin). If any are present, edit through Excel or the sheet XML instead, or tell the user what would be lost and get a yes first.

When the workbook belongs to someone else, its house style beats the defaults in this library. Look for how the owner marks the cells people type into, usually a font color or a fill, sometimes a key on the sheet. Put new numbers only in those cells and keep every formula they built. When the user names tabs, headers or a formula, use those names and that formula as given, even where you would design it differently. Instruction notes and a sample row of data are for workbooks you build from scratch, not for one you were asked to change.

### Template route for pivots (verified)

Build the pivot in Excel once on an Excel table. Later, write new data with openpyxl, extend the table's ref to the new last row, set the pivot cache's refreshOnLoad to True and save. Excel showed the new totals on open. Slicers are lost and other readers see stale numbers until Excel opens it. Details in [pivot.md](pivot.md).

### Other libraries

- xlsxwriter. New files only. write_formula accepts a value argument that becomes the cached result. The use_future_functions option adds _xlfn prefixes for you. Sparklines, combo charts, tables, validation and conditional formatting are supported. No pivots.
- ExcelJS (Node): reads and writes. Formulas as { formula, result }. No charts, and charts in a loaded file are lost on save. Pivot support is minimal. Not run in the lab.
- SheetJS community edition. Values and formulas, no styles. Fine for data exchange, not for formatted reports.
- markitdown turns a workbook into Markdown, a heading and a table for each sheet, which is a fast first look at the contents. The output loses the cell addresses, so read the file with openpyxl before you decide which cells to change. Not run here.
- pandas to_excel writes values only and replaces the file. With mode="a" and if_sheet_exists="replace" it uses openpyxl and inherits every loss above. read_excel reads cached values, so formula cells from an uncalculated file read as NaN.

## Delivery checks for every route

- Recalculate with an engine you have. Excel through COM is exact. LibreOffice is close but differs for new functions. Without an engine, read every formula back and check its ranges by hand.
- Search every cell of every sheet for error values after recalculating, with the scan in "Recalculate, then scan every cell for errors" above, or SpecialCells in [automation-windows-com.md](automation-windows-com.md). Zero errors before delivery, unless a cell is one only Excel can calculate and you say so.
- Open the saved file in Excel through COM with alerts off when Excel is installed. An error on open means the user would get a repair prompt.
- Check a few totals a second way, such as a `SUMIFS` against the pivot grand total or a sum in code.
- Change one input and confirm the outputs move.
- Reopen the saved file and count the objects you promised: sheets, tables, pivots, slicers, charts by type, validation rules, named ranges.
- Export a PDF or a chart image and look at it when layout matters.
- Leave the file with A1 selected on each sheet, the first sheet active, and calculation set to automatic.
- Report which route built which part and anything you could not build.

## Related

- [automation-windows-com.md](automation-windows-com.md): COM, PowerShell, Formula2, cleanup. The verified Windows route in full.
- [pivot.md](pivot.md): pivot routes, refreshOnLoad, DataPilot. Building pivots on each route.
- [charts.md](charts.md): chartex, waterfall, sparklines, openpyxl charts. Which charts each route can build, and the chart settings Excel needs from openpyxl.
- [../document/xml-editing.md](../document/xml-editing.md): unzip, zipfile, package checks. Editing Office XML by hand without breaking the file.
- [functions.md](functions.md): version compatibility, _xlfn, LibreOffice support. Which functions survive which app.
- [functions-dynamic-arrays.md](functions-dynamic-arrays.md): spill, @ operator. Why library written arrays do not spill.
- [power-query-and-macros.md](power-query-and-macros.md): Power Query, data model, keep_vba. Features libraries break.
- [formatting.md](formatting.md): number formats, conditional formatting. Formatting that libraries keep.
