# Power Query, the data model and VBA macros

Repeatable import and cleaning with Power Query, multi table models with Power Pivot and DAX measures, and when and how to use VBA macros safely.

Keywords: power query, get and transform, get data, m language, merge queries, append queries, unpivot, refresh, data model, power pivot, relationships, dax, measure, vba, macro, xlsm, macro security, macro recorder, office scripts, 파워 쿼리, 데이터 가져오기, 쿼리 병합, 열 피벗 해제, 데이터 모델, 파워 피벗, 측정값, 매크로, 매크로 보안, 매크로 기록

## Power Query

### When to use it

- The same import and cleaning will happen again next week or next month. Power Query records each step and replays it on Refresh.
- Combining files. Every CSV in a folder, every sheet of a workbook, several tables joined by a key.
- Messy exports. Header rows to skip, wide months to unpivot, text numbers, mixed date styles.
- Use formulas instead when the logic must react live to a typed input, or the reader's app has no Power Query (Excel 2010 and 2013 need a free add in, Excel for the web can refresh only some sources).

### Workflow

1. Data, Get Data, choose the source. From Table/Range for data already in the workbook, From Text/CSV, From Folder, From Workbook, From Web, databases.
2. In the editor, each action becomes an Applied Step. Rename steps so the list reads as a recipe.
3. Close and Load To: a table on a sheet, a pivot table, Only Create Connection, or Add this data to the Data Model.
4. Refresh with Data, Refresh All. Verified by COM. After three rows were added to the source CSV, RefreshAll grew the loaded table from 9 to 12 rows.

### Transformations that matter

- Use First Row as Headers, then set every column's type on purpose. The automatic Changed Type step names every column, so it breaks when a source header changes. Delete it and type columns yourself.
- Using Locale on Change Type reads dates and decimals in the source's country format. This fixes 03/04 ambiguity and comma decimals.
- Unpivot Other Columns turns wide data (one column per month) into long data (Month, Value). Select the ID columns and unpivot the others, so new month columns are picked up next time. Verified in the lab with Table.UnpivotOtherColumns.
- Merge Queries is a join. Left Outer keeps every row of the first table, Inner keeps matches only, Left Anti finds rows with no match (great for checks). Duplicate keys in the second table multiply rows. Check row counts before and after.
- Power Query compares text case sensitively, unlike Excel formulas. "Seoul" and "`SEOUL`" do not merge. Lowercase and trim both keys first, or use fuzzy matching on purpose.
- Key columns must have the same type on both sides. A number key will not match a text key.
- Append Queries stacks tables and matches columns by name. A column missing on one side fills with null. Fix differing header spellings first.
- From Folder combines every file with the same layout. Filter out temporary files (~$ names) and non data files before combining.
- Group By summarizes, Pivot Column makes wide again, Split Column by delimiter splits into columns or rows, Fill Down repeats group labels, Remove Top Rows skips export banners.
- Number.Round rounds half to even by default, unlike Excel's `ROUND`. Use Number.Round(x, 2, RoundingMode.AwayFromZero) when totals must match Excel.

### Refresh rules and traps

- Credentials and privacy levels are stored per user and machine, not in the file. Another user refreshing a database or web query must sign in again.
- Absolute file paths break on another computer. Put the folder path in a parameter or a named cell and say where to change it.
- A Formula.Firewall error means sources with different privacy levels are combined in one step. Set privacy levels in Data Source Settings, or stage each source in its own query.
- Do not type values in a table loaded by a query. A refresh rewrites it. Add calculated columns in the query, or formula columns in the loaded table, which Excel keeps aligned.
- Refresh on open, background refresh and refresh every n minutes are in Query Properties. Turn off background refresh when code must wait for the result.
- Verified in the lab. Right after a refresh the source CSV was briefly locked by Excel, and writing to it failed with "being used by another process". Change source files before refreshing, or retry after a short wait.
- A query loaded to a sheet creates a connection whose default name is translated in other display languages. On a Korean Excel it was 연결. Rename it, for example Query - LongUnits.
- Mac Excel 365 runs Power Query for common sources, some connectors are Windows only. Test there before promising refresh on a Mac.

### M from code (verified by COM)

```powershell
$m = @"
let
    Source = Csv.Document(File.Contents("$csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Promoted = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Unpivoted = Table.UnpivotOtherColumns(Promoted, {"Region"}, "Month", "Units"),
    Typed = Table.TransformColumnTypes(Unpivoted, {{"Units", Int64.Type}})
in
    Typed
"@
[void]$wb.Queries.Add('LongUnits', $m)
$conn = 'OLEDB;Provider=Microsoft.Mashup.OleDb.1;Data Source=$Workbook$;Location=LongUnits;Extended Properties=""'
$qlo = $qs.ListObjects.Add(0, $conn, [Type]::Missing, 1, $qs.Range('A1'))   # 0 = xlSrcExternal
$qlo.QueryTable.CommandType = 2                                             # xlCmdSql
$qlo.QueryTable.CommandText = 'SELECT * FROM [LongUnits]'
[void]$qlo.QueryTable.Refresh($false)                                       # wait for it
$qlo.QueryTable.WorkbookConnection.Name = 'Query - LongUnits'
$wb.RefreshAll(); $xl.CalculateUntilAsyncQueriesDone()
```

A source inside the same workbook reads as Excel.CurrentWorkbook(){[Name="Steps"]}[Content]. Verified.

Files with queries must be edited only by Excel. An openpyxl load and save of a workbook with a loaded query produced a file Excel refused to open. Verified, see [automation.md](automation.md).

## The data model and Power Pivot

- The data model is a compressed column store inside the workbook. It holds millions of rows, relates several tables and powers distinct count.
- Add tables with Add this data to the Data Model when creating a pivot or loading a query, or from the Power Pivot tab. Verified by COM with Connections.Add2 and its create model connection flag.
- Relationships link a key column in a lookup table (one row per key, such as Customers) to a fact table (many rows, such as Sales). One column per key. Data, Relationships, or the Power Pivot diagram view. Without a relationship, a pivot mixing both tables shows the same total on every row.
- Measures are DAX formulas evaluated in the pivot's filter context. SUM(Sales[Amount]), `DISTINCTCOUNT(Sales[Customer])`, `DIVIDE([Profit],[Revenue])` which handles divide by zero, `CALCULATE([Revenue], Sales[Region]="North")` to change the filter. Verified. A DAX measure added with Model.ModelMeasures.Add showed the expected totals in a pivot.
- Prefer measures to calculated columns. Calculated columns are computed per row and stored, measures are computed for each cell of the pivot.
- Time intelligence (`SAMEPERIODLASTYEAR`, `TOTALYTD`) needs a separate date table with one row per day, marked as the date table and related to the fact table.
- Data model pivots have no calculated fields and no calculated items, and `GETPIVOTDATA` becomes `CUBEVALUE`. `CUBEVALUE` and `CUBEMEMBER` formulas can build fixed layout reports from the model.
- The Power Pivot window is part of Windows desktop Excel. Excel for Mac and for the web cannot edit the model. Readers there can usually use its pivots but not change measures.
- File libraries cannot read or write the model. openpyxl drops it on save. Verified.

Relationship from code, not run in the lab:

```powershell
$fk = $wb.Model.ModelTables.Item('Sales').ModelTableColumns.Item('CustomerID')
$pk = $wb.Model.ModelTables.Item('Customers').ModelTableColumns.Item('CustomerID')
[void]$wb.Model.ModelRelationships.Add($fk, $pk)
```

## VBA macros

### When to use one

- Use a macro for repeated UI work that formulas, tables, Power Query and `LAMBDA` cannot do. Building many files, emailing, events such as a change on a sheet, custom buttons.
- Prefer no macro when the file goes to many people. Macros are blocked by default on downloaded files, do not run in Excel for the web, and scare security teams.
- For Excel on the web with Power Automate, use Office Scripts (TypeScript) instead.
- For Python inside cells, Microsoft 365 has the PY function, which runs in Microsoft's cloud. Its availability depends on the license and the region.

### Files

- .xlsx cannot hold macros. Saving a workbook with code as .xlsx deletes the code.
- .xlsm holds macros. .xlsb holds them too and is smaller and faster for big data. .xlam is an add in. Personal.xlsb holds macros for one user across all files.
- openpyxl keeps macros only with load_workbook(path, keep_vba=True) and saving to .xlsm. Without it the code is lost.

### Security

- The default Trust Center setting disables macros with a notification bar.
- Files from the internet or email carry the Mark of the Web, and Office blocks their macros outright. The user unblocks the file in Windows file Properties, or opens it from a Trusted Location. Do not tell users to lower the global setting.
- Read the code before enabling a macro from anyone. Look for Shell, CreateObject, URLDownloadToFile, Kill, file writes and Workbook_Open or Auto_Open entry points.
- Digital signatures let an organization trust its own macros.
- When Excel is driven by automation, macros in files it opens run without asking, because Application.AutomationSecurity defaults to low. Verified. The property read 1, msoAutomationSecurityLow. Set it to 3 (force disable) before opening files you did not write, and raise it only to run a macro the user asked for.
- Adding or editing VBA code from outside needs Trust access to the VBA project object model, which is off by default. Leave it off unless the user turns it on for this task.

### Recording versus writing

- The recorder (Developer tab, Record Macro, or View, Macros) captures clicks as code. Good to learn the object names, bad as final code. It is full of Select and Activate, fixed addresses and every default property.
- Use Relative References while recording when the macro must work from the current cell.
- Clean code works on objects directly, such as ws.Range("A1").Value = 1, never Select then Selection.
- Start every module with Option Explicit. Find the last row with ws.Cells(ws.Rows.Count, "A").End(xlUp).Row. Loop over arrays read from Range.Value, not cell by cell, for speed.
- Turn off ScreenUpdating, set Calculation to manual and EnableEvents off during long runs, and restore them in an error handler so a failure does not leave Excel broken.
- A macro clears the undo history. Tell users Ctrl+Z will not undo it, and save a copy first.
- VBA's Round uses banker's rounding. Use WorksheetFunction.Round to match the sheet.
- Mac VBA lacks Windows API calls and ActiveX controls, and file paths and dialogs differ.

### Running a macro from automation

Not verified when this was written. No macro enabled workbook was available, and creating one from code needs the VBA project access setting left off on purpose. The standard calls are below.

```powershell
$xl.AutomationSecurity = 1                       # only for a file the user asked you to run
$wb = $xl.Workbooks.Open($xlsmPath)
$result = $xl.Run("'$($wb.Name)'!Module1.BuildReport", 'arg1')
```

On a Mac, AppleScript has run VB macro "Book.xlsm!BuildReport" in Excel's dictionary, see [automation.md](automation.md).

## Related

- [pivot.md](pivot.md): data model pivot, distinct count. Pivots that use the model.
- [data-tools.md](data-tools.md): consolidate, remove duplicates, text to columns, external links. One off versions of query steps.
- [functions-text-date.md](functions-text-date.md): CSV import, text dates. Why import through Power Query.
- [functions-math-finance-stats.md](functions-math-finance-stats.md): `ROUND`, banker's rounding. Rounding differences between tools.
- [automation-windows-com.md](automation-windows-com.md): RefreshAll, AutomationSecurity. Refreshing queries and running macros from code.
- [automation.md](automation.md): openpyxl, keep_vba, query loss. What file libraries do to queries, models and macros.
- [../data-analysis/data-strategy.md](../data-analysis/data-strategy.md): data pipeline, source of truth. When a workbook query should become a real pipeline.
