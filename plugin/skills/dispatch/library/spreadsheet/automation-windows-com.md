# Driving Excel on Windows through COM

Recipes for controlling the installed Excel from PowerShell with no install, each run for real on Excel 16 (Microsoft 365, version 16.0, build 20625) from Windows PowerShell 5.1, plus the safety pattern every script must follow.

Keywords: excel automation, com, com automation, powershell excel, New-Object -ComObject Excel.Application, pywin32, win32com, xlwings, excel interop, visible false, displayalerts, quit excel, release com object, recalculate, calculatefull, export pdf, exportasfixedformat, pivotcaches, slicercaches, refreshall, run macro, 엑셀 자동화, 파워셸, 엑셀 제어, 엑셀 종료, 재계산, 피디에프 내보내기, 매크로 실행

## When this route applies

- Windows with desktop Excel installed. Check with Test-Path on the `EXCEL.EXE` path, or try New-Object -ComObject Excel.Application and catch the error.
- It is the only route that creates real pivot tables, slicers, timelines, waterfall and histogram charts, data model measures and Power Query loads, and the only one that calculates every Excel function exactly as the user's Excel will.
- It needs no install. Windows PowerShell 5.1 ships with Windows. Python with pywin32 or xlwings works the same way but must be installed, see the end of this file.
- Excel automation is not supported by Microsoft for unattended server use. On a user's own PC it is fine.

## Safety rules

- Never touch a workbook the user has open. Before anything, test whether the file is locked. A file open in Excel cannot be opened for exclusive access, and Excel also creates an owner file named ~$ plus the file name next to it. Verified. The lock test returned True while Excel had the file open and False after it closed. If locked, stop and ask the user to close it. In a headless run, write the result to a new file instead and say why.
- Work on a copy. Copy the source to a work file, change the copy, and replace the original only when asked.
- Start your own Excel with New-Object -ComObject Excel.Application. It always starts a separate process. Verified. Two calls gave two different process IDs. Never attach to the running Excel with GetActiveObject or GetObject, that is the user's session with their unsaved work.
- Record the process ID of your Excel from its window handle (code below), so cleanup can never stop the user's Excel.
- Turn off everything that can show a dialog. Visible false, DisplayAlerts false, AskToUpdateLinks false, EnableEvents false, and open with UpdateLinks 0. A hidden dialog blocks the script forever.
- Set AutomationSecurity to 3 before opening files you did not write. Automation opens files with macros enabled by default. Verified. The default read msoAutomationSecurityLow.
- Quit in a finally block, then release, then check. Excel did not exit by itself after Quit while the PowerShell host that created it was still running, in every test, even after releasing every object and forcing garbage collection. It exited within about two seconds once that host process ended. So run each automation script in its own powershell process, and in the finally block wait five seconds and stop your own process ID if it is still there.
- After the run, check Get-Process `EXCEL` for any ID you started and stop it.

## The skeleton (verified)

Run with powershell -NoProfile -ExecutionPolicy Bypass -File build.ps1 -Source C:\path\in.xlsx -OutDir C:\path\out

```powershell
param([string]$Source, [string]$OutDir)
$ErrorActionPreference = 'Stop'
$M = [Type]::Missing
function Test-FileLocked([string]$Path) {
  try { $s = [IO.File]::Open($Path, 'Open', 'ReadWrite', 'None'); $s.Close(); return $false } catch { return $true }
}
if (Test-FileLocked $Source) { throw "The file is open in another program. Ask the user to close it: $Source" }
New-Item -ItemType Directory -Force $OutDir | Out-Null
$work = Join-Path $OutDir ([IO.Path]::GetFileNameWithoutExtension($Source) + '-work.xlsx')
Copy-Item $Source $work -Force

Add-Type -Namespace Win -Name U32 -MemberDefinition '[DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(System.IntPtr hWnd, out uint pid);'
$xl = New-Object -ComObject Excel.Application
$p = [uint32]0; [void][Win.U32]::GetWindowThreadProcessId([IntPtr]$xl.Hwnd, [ref]$p); $xlPid = [int]$p
try {
  $xl.Visible = $false; $xl.DisplayAlerts = $false; $xl.ScreenUpdating = $false
  $xl.AskToUpdateLinks = $false; $xl.EnableEvents = $false
  $xl.AutomationSecurity = 3
  $wb = $xl.Workbooks.Open($work, 0, $false)

  $ws = $wb.Worksheets.Add(); $ws.Name = 'Summary'
  $data = New-Object 'object[,]' 3, 2          # write blocks in one call, rows then columns, 0 based
  $data[0,0] = 'Metric'; $data[0,1] = 'Value'; $data[1,0] = 'Revenue'; $data[2,0] = 'Unique regions'
  $ws.Range('A1:B3').Value2 = $data
  $ws.Range('B2').Formula = '=SUM(Sales[Amount])'
  $ws.Range('B3').Formula2 = '=COUNTA(UNIQUE(Sales[Region]))'
  $ws.Range('B2').NumberFormat = '#,##0'
  $xl.CalculateFull()

  $vals = $ws.Range('B2:B3').Value2            # 2D array, 1 based
  foreach ($i in 1..2) {
    $v = $vals[$i, 1]
    if ($v -is [int]) { "Row $i has an error: $($ws.Cells.Item($i + 1, 2).Text)" } else { "Row $i value: $v" }
  }
  $errors = 0
  foreach ($s in $wb.Worksheets) {
    try { $e = $s.UsedRange.SpecialCells(-4123, 16); $errors += $e.Count; "Errors on $($s.Name): $($e.Address($false, $false))" } catch { }
  }
  "Formula error cells: $errors"
  $ws.ExportAsFixedFormat(0, (Join-Path $OutDir 'summary.pdf'))
  $wb.Save()
  $wb.Close($false)
}
finally {
  $xl.Quit()
  [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($xl)
  $xl = $null
  [GC]::Collect(); [GC]::WaitForPendingFinalizers()
  $proc = Get-Process -Id $xlPid -ErrorAction SilentlyContinue
  if ($proc -and -not $proc.WaitForExit(5000)) { Stop-Process -Id $xlPid -Force }
}
```

What the run showed. The skeleton printed the revenue 10812 and the count 4, found 0 error cells, wrote a 21 KB PDF, and refused to start when the source was held open by another process.

## Recipes

All of these ran in the lab. Constants are written as numbers because PowerShell has no Excel type library loaded.

### Create a workbook, a table, formulas

```powershell
$wb = $xl.Workbooks.Add(); $ws = $wb.Worksheets.Item(1); $ws.Name = 'Data'
$ws.Range('A1:F49').Value2 = $array                                  # object[,] of 49 x 6
$ws.Range('A2:A49').NumberFormat = 'yyyy-mm-dd'                       # dates written as ToOADate() doubles
$lo = $ws.ListObjects.Add(1, $ws.Range('A1:F49'), $M, 1); $lo.Name = 'Sales'; $lo.TableStyle = 'TableStyleMedium2'
$row = $lo.ListRows.Add(); $row.Range.Value2 = [object[]]@($date.ToOADate(), 'North', 'Apple', 5, 1000, 500)
$f.Range('B3').Formula2 = '=XLOOKUP("Plum",Sales[Product],Sales[Date],"none")'
[void]$wb.Names.Add('Rate', '=WhatIf!$B$1')
$wb.SaveAs($path, 51)                                                  # 51 xlsx. 52 xlsm, 50 xlsb, 6 csv, 62 csv UTF-8 are standard codes, only 51 was run
```

- Range.Formula takes English function names and commas whatever the user's language. FormulaLocal takes the local form.
- Range.Formula adds @ to dynamic array formulas and fills one cell. Formula2 spills. Verified. Formula gave `=@SORT(UNIQUE(...))` with one value, Formula2 filled four cells and HasSpill was True.
- Write and read blocks through Value2 with a 2D array. Cell by cell is many times slower.
- Value2 returns dates as serial doubles and currency as plain doubles. Value returns DateTime and Decimal.
- Error cells read through Value2 come back as Int32 codes. Verified ones are #DIV/0! -2146826281, #N/A -2146826246 and #NAME? -2146826259. The others are #REF! -2146826265, `#VALUE!` -2146826273, #NUM! -2146826252, #NULL! -2146826288. Test the type, or read .Text.
- In a Korean or other non English Excel, translated names appear in pivots, slicer caches, grouped fields and connection names. Find objects by index, SourceName or position.

### Recalculate and read values back

```powershell
$xl.CalculateFull()                       # every formula in every open workbook
$xl.CalculateUntilAsyncQueriesDone()      # after RefreshAll, waits for queries and data model
$v = $ws.Range('B1').Value2
$t = $ws.Range('B1').Text                 # as displayed. ####### when the column is too narrow
```

- Application.Calculation can be set only while a workbook is open. Verified. Setting it with no workbook failed with 0x800A03EC, and worked after opening one. -4135 manual, -4105 automatic. Restore automatic before saving, Excel stores the mode in the file.
- Text shows hash marks when the column is narrow. Use Value2 for numbers and Text only for display checks.

### Pivot table, slicer, timeline, `GETPIVOTDATA`

Full verified recipes, including grouping, running totals, a second pivot on one slicer, changing the source, and a data model distinct count, are in [pivot.md](pivot.md). The core:

```powershell
$pc = $wb.PivotCaches().Create(1, 'Sales', 6)
$pt = $pc.CreatePivotTable($pvs.Range('A3'), 'pvtSales', $true, 6)
$pt.PivotFields('Region').Orientation = 1
$df = $pt.AddDataField($pt.PivotFields('Amount'), 'Revenue', -4157); $df.NumberFormat = '#,##0'
$sc = $wb.SlicerCaches.Add2($pt, 'Region')
[void]$sc.Slicers.Add($pvs, $M, 'slcRegion', 'Region', 10, 600, 150, 180)
$north = $pt.GetPivotData('Revenue', 'Region', 'North').Value2
```

### Charts and images

Recipes for combo with a secondary axis, waterfall, histogram, scatter with a trendline and sparklines are in [charts.md](charts.md). Waterfall and histogram must be created with the data range selected, SetSourceData on them fails with "The method or operation is not implemented". Chart.Export writes a PNG you can look at.

### Formatting, validation, freeze panes, page setup

In [formatting.md](formatting.md) and [data-tools.md](data-tools.md). Freeze panes needs $ws.Activate() and ActiveWindow, which exists even with Excel hidden. Wrap page setup in $xl.PrintCommunication = $false and $true, it is otherwise slow.

### Data tools

```powershell
$dup.Range('A1:B49').RemoveDuplicates([object[]]@(1, 2), 1)           # columns, 1 = has header
$lo.Sort.SortFields.Clear(); [void]$lo.Sort.SortFields.Add($lo.ListColumns.Item('Amount').Range, 0, 2); $lo.Sort.Header = 1; $lo.Sort.Apply()
$lo.Range.AutoFilter(2, 'North'); $n = $lo.DataBodyRange.Columns(1).SpecialCells(12).Count; $lo.AutoFilter.ShowAllData()
$tt.Range('A1:A2').TextToColumns($tt.Range('A1'), 1, 1, $false, $false, $false, $true, $false, $false) | Out-Null   # delimited by comma
$ok = $ws.Range('B4').GoalSeek(1500, $ws.Range('B3'))
[void]$ws.Range('D1:E5').Table($M, $ws.Range('B1'))                  # one variable data table, column input B1
$ws.Range('B1:B3').Locked = $false; $ws.Protect('pw', $true, $true, $true)
$cell.Validation.Delete(); $cell.Validation.Add(3, 1, 1, 'North,South,East,West')    # list, stop, between
```

### Power Query and the data model

In [power-query-and-macros.md](power-query-and-macros.md). Queries.Add plus ListObjects.Add with the Microsoft.Mashup.OleDb.1 connection string loads a query to a sheet. RefreshAll then CalculateUntilAsyncQueriesDone waits for it.

### Export to PDF

```powershell
$ws.ExportAsFixedFormat(0, $pdfPath)        # one sheet, uses its print settings
$wb.ExportAsFixedFormat(0, $pdfPath)        # every sheet in order
```

- Both verified. Set print area, titles, orientation and fit to width first, see [formatting.md](formatting.md).
- Hidden sheets are skipped. A sheet with nothing on it can make an empty page.
- Open the PDF or render a page to an image and look at it before calling it done.

### Run a macro (not verified)

```powershell
$xl.AutomationSecurity = 1                  # only for a file the user asked you to run
$wb = $xl.Workbooks.Open($xlsmPath)
$result = $xl.Run("'$($wb.Name)'!Module1.BuildReport", 'arg1')
```

Not run when this was written. There was no macro enabled workbook, and writing one from code requires Trust access to the VBA project object model, which stays off unless the user turns it on.

## Surprises found while testing

- Excel stayed alive after Quit until the PowerShell process that created it exited, whatever was released. Kill by your own process ID as the last step, and keep each script in its own process.
- Writing $cells.Item(r, c).Value2 one cell at a time worked, but a nested loop doing it threw a cast error once. Writing a 2D array to a range never failed and is faster.
- Workbook.Save on a workbook opened read only did not raise an error. Check $wb.ReadOnly before trusting a save.
- Pivot labels, slicer cache names, grouped date field names and query connection names come out in the display language.
- Waterfall points are indexed by data row, without the header row. Index 6 on five data points raised "invalid parameter", which looked like IsTotal not working.
- A running total base field must be the innermost grouped field after date grouping, or every cell is #N/A.
- Changing a pivot's source fails while a slicer links it to another pivot. Remove it from the slicer first.
- Right after a Power Query refresh, the CSV source was briefly locked.
- Excel applied a currency format by itself to a PMT result, using the machine's currency.

## Python on the same COM interface (not verified here)

pywin32 and xlwings were not installed on the test machine, so these were not run. They call the same objects, so the recipes above translate line by line.

```python
import win32com.client as win32
xl = win32.DispatchEx('Excel.Application')    # DispatchEx always starts a new process, Dispatch may attach to a running one
xl.Visible = False; xl.DisplayAlerts = False
try:
    wb = xl.Workbooks.Open(work_path, UpdateLinks=0)
    ws = wb.Worksheets('Summary')
    ws.Range('B3').Formula2 = '=COUNTA(UNIQUE(Sales[Region]))'
    xl.CalculateFull()
    print(ws.Range('B3').Value)
    wb.Save(); wb.Close(False)
finally:
    xl.Quit()
```

```python
import xlwings as xw
with xw.App(visible=False, add_book=False) as app:   # quits on exit
    app.display_alerts = False
    wb = app.books.open(work_path, update_links=False)
    wb.sheets['Summary'].range('B3').formula2 = '=COUNTA(UNIQUE(Sales[Region]))'
    app.calculate()
    print(wb.sheets['Summary'].range('B3').value)
    wb.save(); wb.close()
```

- xlwings exposes the raw COM object as .api for anything it does not wrap, such as pivots (sheet.api.PivotTables()).
- Pass DispatchEx, not Dispatch, to stay out of the user's Excel.
- Apply the same lock check, copy, and process ID cleanup.

## Related

- [automation.md](automation.md): route choice, file libraries, LibreOffice, Mac. Which route to pick and what the others can do.
- [pivot.md](pivot.md): PivotCaches.Create, SlicerCaches.Add2. Full pivot recipes.
- [charts.md](charts.md): AddChart2, waterfall, Chart.Export. Chart recipes.
- [formatting.md](formatting.md): PageSetup, FormatConditions. Formatting and print recipes.
- [data-tools.md](data-tools.md): GoalSeek, RemoveDuplicates, Protect. Data tool recipes.
- [power-query-and-macros.md](power-query-and-macros.md): Queries.Add, AutomationSecurity, Application.Run. Queries, model and macros.
- [functions.md](functions.md): Formula2, error values. Writing formulas through COM.
