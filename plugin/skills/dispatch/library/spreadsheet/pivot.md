# Pivot tables, pivot charts, slicers and timelines

How to build a pivot table that is correct and readable, every setting an office user expects, and how to build one on each route, with recipes run for real on Excel 16.

Keywords: pivot table, pivottable, pivot chart, crosstab, summary table, slicer, timeline, report filter, value field settings, show values as, percent of total, running total, distinct count, calculated field, group dates, refresh pivot, change data source, getpivotdata, data model, 피벗, 피벗테이블, 피벗 테이블, 피벗 차트, 슬라이서, 시간 표시 막대, 요약표, 교차표, 값 필드 설정, 새로 고침, 엑셀 피벗

## When a pivot table is the right tool

- Use one when the reader wants to slice the same data several ways, drill into numbers, or filter with slicers. It is fast on hundreds of thousands of rows.
- Use formulas (`SUMIFS` against a fixed list, or `GROUPBY` in 365) when the layout is fixed, cells feed other formulas, or the file must be built without Excel. Formulas update live, a pivot needs a refresh.
- Use Power Pivot (the data model) when the data spans several related tables, needs a distinct count, or passes a million rows. See [power-query-and-macros.md](power-query-and-macros.md).
- Never claim a pivot table in a file that only holds a static summary. A pandas pivot written as values is a table of numbers, name it that.

## Source data rules

- One header row, every header filled and unique. A blank header stops the pivot. Duplicate headers get renamed with a number.
- One record per row, one kind of value per column. No subtotal rows, no blank rows, no merged cells, no notes under the data.
- Make the source an Excel table (Ctrl+T, or ListObjects.Add from code) and point the pivot at the table name. The pivot then picks up new rows on refresh. A fixed range such as A1:F500 misses row 501.
- Dates must be real dates and numbers real numbers. A single text cell in a date column blocks grouping by month. A single text or blank cell in a number column makes the default summary Count instead of Sum.
- Long format beats wide. Month as a column with values, not twelve month columns. Unpivot wide data first with Power Query.

## Areas

- Rows and Columns hold categories. Put the field with many items in rows and few items in columns, wide pivots are unreadable.
- Values holds the numbers and how to summarize them.
- Filters (report filter) holds fields that filter the whole pivot. Slicers do the same job visibly and are usually better for readers.
- The same field can go into Values twice, for example once as Sum and once as percent of total.

## Value field settings

- Summarize by Sum, Count, Average, Max, Min, Product, Count Numbers, StdDev, Var. Check the default each time, it is Count whenever the column has any blank or text.
- Distinct count is only offered when the pivot uses the data model. Tick "Add this data to the Data Model" when creating it. Verified by COM, see the recipe below. Without the model, count distinct with `COUNTA(UNIQUE(...))` or a helper column.
- Rename every value field to a plain label such as Revenue. The default "Sum of Amount" is noise. A name cannot equal a source field name exactly, add a trailing space or choose another word.
- Set the number format in the value field settings (Number Format button), not on the cells. Cell formats are lost or misapplied when the pivot refreshes or changes shape.

## Show values as

| Option | Answers | Needs |
| --- | --- | --- |
| % of Grand Total | share of everything | nothing |
| % of Column Total, % of Row Total | share within a column or a row | nothing |
| % of Parent Row Total | share within the parent group, such as product within region | two row fields |
| % Of | each item relative to one base item, such as against target | base field and base item |
| Difference From, % Difference From | change versus a base item, such as versus last year or versus (previous) | base field and base item |
| Running Total In, % Running Total In | year to date and cumulative curves | base field, usually the innermost date field |
| Rank Smallest to Largest, Largest to Smallest | rank within the group | base field |
| Index | relative importance in a cross table | nothing |

Verified on Excel 16. A running total with the base field set to the original Date field returned #N/A once dates were grouped into years and months. Set the base field to the innermost grouped field (Months) to get year to date figures.

## Grouping

- Dates. Right click a date in the pivot, Group, then pick Months and Years together. Months alone merges January of every year into one row.
- Excel 2016 and later groups a date field by itself when you drag it into rows by hand. Code does not. Verified. A date field added by COM showed one row per day until grouped.
- Grouped fields appear as new fields named after the period, and the names are in the display language. On a Korean Excel they were 년(Date) and 개월(Date). Find them through RowFields and their Position, never by an English name.
- Numbers. Group with a start, an end and a step, such as ages by 10.
- Text items. Select items, Group, and rename the group. This is manual and does not follow new items.
- Grouping fails with "Cannot group that selection" when the field has blanks, text in a date or number field, or errors.
- Pivots that share a cache share grouping. Grouping one changes the other. Create a separate cache when two pivots need different groupings.

## Calculated fields and their limits

- PivotTable Analyze, Fields, Items and Sets, Calculated Field. Formula uses field names, such as =Amount-Cost.
- The formula runs on the sums, not row by row. =Amount-Cost is fine. =Price*Units gives sum of price times sum of units, which is wrong. Compute row level values in the source table instead.
- A ratio such as =Profit/Revenue works correctly on sums, so margin percentages are a good use.
- It cannot reference cells, use `COUNT` or distinct logic, or use a field's average.
- Calculated items (new items inside a field) slow pivots, break when grouping, and confuse totals. Avoid them.
- Data model pivots do not have calculated fields. They use measures written in DAX.

## Sorting and filtering

- Sort a row field by a value, More Sort Options, Descending by Revenue. This keeps the order after refresh. Verified with AutoSort by COM.
- Month names sort in calendar order because of the built in custom lists. Other custom orders need a custom list or a sort key field.
- Value filters such as Top 10 by Revenue, and label filters, sit on the field's dropdown.
- Show items with no data, in field settings, lists items that have no rows in the current filter.

## Layout

- Report Layout. Compact puts all row fields in one column (default), Outline and Tabular give each field its own column. Use Tabular with Repeat All Item Labels when the result will be copied or read by formulas.
- Subtotals. Off, top, or bottom per field. Turn them off for the innermost field.
- Grand Totals. On or off for rows and columns separately.
- Blank Rows after each item improves printed reports.
- PivotTable Options. For empty cells show 0 or a dash. For error values show a dash. Autofit column widths on update can be turned off so a designed layout stays.
- Labels such as Row Labels, Grand Total and Values are translated in other display languages. Verified on a Korean Excel: 총합계 and 값. Read pivot results by position or with `GETPIVOTDATA`, never by searching for the English label.
- A pivot grows on refresh. Leave empty rows and columns around it. Two pivots that would overlap stop the refresh with an error. Put each on its own sheet or far apart.
- Styles. PivotTable Design gallery. Banded rows help long tables.

## Refresh and changing the source

- A pivot does not update when the source changes. Refresh with Alt+F5, or Refresh All (Ctrl+Alt+F5) for every pivot and query. Verified. A new table row changed a SUM formula at once but the pivot only after RefreshAll.
- PivotTable Options, Data, Refresh data when opening the file sets the cache to refresh on open. Readers then see current numbers after opening, at the cost of a slower open.
- Change Data Source points the pivot at another table or range. Verified. Excel refuses to change the source while a slicer connects that pivot to other pivots. Disconnect the slicer first, then reconnect.
- Deleting source rows leaves old items in filter lists. PivotTable Options, Data, Number of items to retain per field, None, then refresh.
- The cache stores a copy of the data. A big pivot makes the file big. Untick Save source data with file to trade size for a forced refresh.

## Slicers and timelines

- Slicer. PivotTable Analyze, Insert Slicer. A clickable filter that shows what is selected. Available in Excel 2010 and later, for tables in 2013 and later.
- Timeline. PivotTable Analyze, Insert Timeline. A date range filter by years, quarters, months or days. Needs a real date field. Excel 2013 and later.
- One slicer can drive several pivots with Report Connections, if they share the same cache or the same data model. Verified by COM.
- A slicer on an Excel table filters the table rows. Verified. A Product slicer left 16 of 48 rows visible.
- Format slicers. Columns, button size, style. Align them in a row above the pivot so they read as controls.
- Slicer cache names are translated too. Verified on a Korean Excel: 슬라이서_Region, not Slicer_Region. Find caches by SourceName.
- Slicers and timelines are lost when a library such as openpyxl saves the file. Verified, see [automation.md](automation.md).

## Pivot charts

- Insert from inside a pivot, PivotTable Analyze, PivotChart. It follows the pivot's filters, slicers and layout.
- Not every chart type is allowed. Scatter, bubble, stock, treemap, sunburst, histogram, box and waterfall cannot be pivot charts. Build those from a normal range.
- Field buttons on the chart clutter it. Hide them for a printed report.
- A pivot chart changes shape when someone pivots the table. For a fixed dashboard, chart a formula range that reads the pivot with `GETPIVOTDATA`.
- Chart rules in [charts.md](charts.md) still apply.

## `GETPIVOTDATA`

- `GETPIVOTDATA("Revenue", $A$3, "Region", "North")` reads one value from the pivot by labels, not by position. It survives layout changes that would break a plain cell reference.
- Excel writes it for you when you click a pivot cell while typing a formula. Turn that off in File, Options, Formulas, Use GetPivotData functions for PivotTable references when you want a plain reference.
- The first argument is the value field's name as shown. Items must be visible. Verified. An item hidden by a slicer returned #REF!, catch it with `IFERROR`.
- For data model pivots, Excel writes `CUBEVALUE` formulas instead.

## Build it on each route

Pick in this order. Excel installed and allowed, use it. Otherwise LibreOffice. Otherwise a file library, which cannot create a pivot. See [automation.md](automation.md) for the route choice and safety rules.

### Route 1, the Excel app through COM (verified)

Run on Windows Excel 16.0, build 20625, from Windows PowerShell 5.1. Full script skeleton with the safe start and quit is in [automation-windows-com.md](automation-windows-com.md). The pivot part:

```powershell
$M = [Type]::Missing
# Source as a table. 1 = xlSrcRange, 1 = xlYes (has headers)
$lo = $ws.ListObjects.Add(1, $ws.Range('A1:F49'), $M, 1); $lo.Name = 'Sales'
$pvs = $wb.Worksheets.Add(); $pvs.Name = 'Pivot'
# 1 = xlDatabase. Version 6 was accepted and gives a current pivot
$pc = $wb.PivotCaches().Create(1, 'Sales', 6)
$pt = $pc.CreatePivotTable($pvs.Range('A3'), 'pvtSales', $true, 6)
$pt.ManualUpdate = $true                       # faster while adding fields
$pt.PivotFields('Region').Orientation = 1      # 1 row, 2 column, 3 filter, 0 hidden
$pt.PivotFields('Product').Orientation = 2
$df = $pt.AddDataField($pt.PivotFields('Amount'), 'Revenue', -4157)   # -4157 sum, -4112 count, -4106 average
$df.NumberFormat = '#,##0'
$share = $pt.AddDataField($pt.PivotFields('Amount'), 'Share', -4157)
$share.Calculation = 8; $share.NumberFormat = '0.0%'   # 8 % of total, 5 running total, 2 difference from
$pt.RowAxisLayout(1)                           # 1 tabular, 0 compact, 2 outline
$pt.RepeatAllLabels(2)                         # 2 repeat labels
$pt.ManualUpdate = $false
[void]$pt.CalculatedFields().Add('Margin', '=Amount-Cost', $true)
```

Grouping, running total, sort, subtotals, totals:

```powershell
$pt.PivotFields('Date').Orientation = 1
# Periods: seconds, minutes, hours, days, months, quarters, years
[void]$pt.PivotFields('Date').DataRange.Cells(1).Group($true, $true, $M, [object[]]@($false,$false,$false,$false,$true,$false,$true))
$inner = ($pt.RowFields() | Sort-Object Position | Select-Object -Last 1).Name   # localized month field
$ytd = $pt.AddDataField($pt.PivotFields('Amount'), 'YTD', -4157)
$ytd.Calculation = 5; $ytd.BaseField = $inner
$pt.PivotFields('Product').AutoSort(2, 'Revenue')            # 2 descending, by the value field name
$pt.PivotFields('Product').Subtotals(1) = $false             # automatic subtotal off
$pt.ColumnGrand = $false; $pt.RowGrand = $true
$pt.NullString = '0'; $pt.DisplayNullString = $true
$diff = $pt.AddDataField($pt.PivotFields('Units'), 'Diff vs North', -4157)
$diff.Calculation = 2; $diff.BaseField = 'Region'; $diff.BaseItem = 'North'
```

Slicer, timeline, connecting a second pivot, filtering from code:

```powershell
$sc = $wb.SlicerCaches.Add2($pt, 'Region')                         # cache for a field
[void]$sc.Slicers.Add($pvs, $M, 'slcRegion', 'Region', 10, 600, 150, 180)   # sheet, level, name, caption, top, left, width, height
$tc = $wb.SlicerCaches.Add2($pt, 'Date', $M, 2)                   # 2 = xlTimeline
[void]$tc.Slicers.Add($pvs, $M, 'tlDate', 'Date', 200, 600, 300, 110)
$sc.PivotTables.AddPivotTable($pt2)                                # pt2 must share the cache
$sc.SlicerItems.Item('South').Selected = $false                    # filter
$sc.ClearManualFilter()
$sc.PivotTables.RemovePivotTable($pt2)                             # required before $pt2.ChangePivotCache(...)
```

Distinct count through the data model:

```powershell
# The workbook must be saved first. 7 = xlCmdExcel, last two: create model connection, import relationships
[void]$wb.Connections.Add2('WorksheetConnection_Sales', '', "WORKSHEET;$path", "$name!Sales", 7, $true, $false)
$pc2 = $wb.PivotCaches().Create(2, $wb.Connections.Item('ThisWorkbookDataModel'), 6)   # 2 = xlExternal
$pt2 = $pc2.CreatePivotTable($dm.Range('A3'), 'pvtDistinct')
$pt2.CubeFields('[Sales].[Region]').Orientation = 1
[void]$pt2.AddDataField($pt2.CubeFields.GetMeasure('[Sales].[Product]', 11, 'Distinct products'))   # 11 = xlDistinctCount
# A DAX measure
$fmt = $wb.Model.ModelFormatDecimalNumber($true, 0)
[void]$wb.Model.ModelMeasures.Add('Revenue', $wb.Model.ModelTables.Item('Sales'), "SUM('Sales'[Amount])", $fmt)
[void]$pt2.AddDataField($pt2.CubeFields('[Measures].[Revenue]'))
```

Pivot chart, refresh, read back, `GETPIVOTDATA`:

```powershell
$ch = $pvs.Shapes.AddChart2(201, 51, 10, 320, 400, 250).Chart   # 51 clustered column
$ch.SetSourceData($pt.TableRange1)                              # becomes a pivot chart, PivotLayout is set
$wb.RefreshAll(); $xl.CalculateUntilAsyncQueriesDone()
$north = $pt.GetPivotData('Revenue', 'Region', 'North').Value2
$grid = $pt.TableRange1.Value2                                  # 2D array, 1 based
$cell.Formula = '=GETPIVOTDATA("Revenue",Pivot!$A$3,"Region","North")'
$pt.PivotCache().RefreshOnFileOpen = $true
```

What the runs showed.
- Every step above ran without error and the read back numbers matched `SUMIFS` on the same data.
- Slicer selection changed `GETPIVOTDATA` results and the pivot rows as expected.
- The labels inside the pivot came out in the display language of Excel.

### Route 2, the user's own hands

When no automation is possible, give numbered clicks. Insert, PivotTable, From Table/Range, pick the table, New Worksheet, tick Add this data to the Data Model only when a distinct count or several tables are needed. Then name the exact fields for Rows, Columns, Values and Filters, the value settings and the layout. Ask the user to tell you the grand total so you can check it against your own calculation.

### Route 3, LibreOffice (not verified here)

LibreOffice calls pivot tables DataPilot or Pivot Table (Insert, Pivot Table). From a Python UNO script running inside LibreOffice, the sheet's getDataPilotTables() gives createDataPilotDescriptor, setSourceRange, the field Orientation (ROW, `COLUMN`, DATA, PAGE from com.sun.star.sheet.DataPilotFieldOrientation), the Function (SUM) and insertNewByName. LibreOffice saves pivots into xlsx and Excel opens them as pivot tables, but slicers, timelines, the data model, distinct count and show values as options beyond the basic ones are missing or differ. LibreOffice is not installed on the test machine, so check the result in Excel before you claim any of it.

### Route 4, file libraries

- openpyxl, xlsxwriter and SheetJS cannot create a pivot table. ExcelJS has a limited pivot option in recent versions, not verified here, treat it as unsupported.
- openpyxl keeps an existing pivot on load and save, and Excel could still refresh it. Verified. It drops slicers and timelines with a warning, and silently drops the data model, so data model pivots and measures cannot survive. Verified on a workbook holding a model table: after the round trip it had no model tables and no connections.
- Template route, verified. Build the pivot once in Excel on an Excel table. Later, write new rows with openpyxl, grow the table's ref to cover them, set wb['Pivot']._pivots[0].cache.refreshOnLoad = True, and save. Opened in Excel, the pivot showed the new totals (13000, the expected figure). Without refreshOnLoad it showed the stale 2744. Until Excel opens it, every other reader sees the old cached numbers, and slicers are gone. Say both things to the user.
- Otherwise deliver a formula summary (`SUMIFS` grid with a `UNIQUE` or typed list of labels) and call it a summary table, not a pivot.

## Check before handing over

- Grand total equals SUM of the source column. Row count equals a `COUNTIFS` on the source.
- No (blank) item in rows. If there is one, the source has blanks.
- The value fields say Sum, not Count, unless count was meant.
- Number formats are set in the value field settings.
- Refresh once more after the last data change, then save.
- Slicers are connected to every pivot they should filter.

## Related

- [charts.md](charts.md): pivot chart, chart type. Chart rules that also apply to pivot charts.
- [data-tools.md](data-tools.md): Excel table, structured reference, slicer on a table. The source table a pivot should point at.
- [power-query-and-macros.md](power-query-and-macros.md): data model, Power Pivot, measures, unpivot. Multi table pivots and preparing source data.
- [functions-dynamic-arrays.md](functions-dynamic-arrays.md): `GROUPBY`, `PIVOTBY`. Formula summaries instead of pivots.
- [functions-aggregation-logic.md](functions-aggregation-logic.md): `SUMIFS`. Checking pivot totals a second way.
- [automation-windows-com.md](automation-windows-com.md): COM, PivotCaches.Create. The full script around these recipes.
- [automation.md](automation.md): openpyxl, refreshOnLoad, route choice. What each route can build.
- [formatting.md](formatting.md): number format. Formats inside and around pivots.
- [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md): pipeline summary. A typical pivot use with stage and owner fields.
