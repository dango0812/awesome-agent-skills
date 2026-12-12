# Formatting, conditional formatting and print setup

Number format codes that show values the way office readers expect, styles, conditional formatting that stays correct, and layout and print settings so the sheet reads well on screen, on paper and as a PDF.

Keywords: number format, custom number format, thousands separator, negative numbers red, accounting format, date format, cell style, conditional formatting, data bars, color scales, icon sets, freeze panes, column width, print area, print titles, fit to page, header footer, 표시 형식, 사용자 지정 서식, 셀 서식, 천 단위 구분, 조건부 서식, 데이터 막대, 아이콘 집합, 틀 고정, 인쇄 영역, 페이지 설정, 머리글 바닥글

## Number formats

A format changes only how a value looks. The stored value stays the same, and formulas use the stored value.

A custom code has up to four sections separated by semicolons: positive; negative; zero; text. A code with one section applies to all numbers.

| Want | Code | Shows 1234567.891 as |
| --- | --- | --- |
| Whole number with separators | #,##0 | 1,234,568 |
| Two decimals | #,##0.00 | 1,234,567.89 |
| Thousands | #,##0,"K" | 1,235K |
| Millions with one decimal | #,##0.0,,"M" | 1.2M |
| Negatives in red with a minus | #,##0;[Red]-#,##0 | negatives red |
| Negatives in parentheses | #,##0;(#,##0) | (1,234,568) for the negative |
| Negatives red in parentheses | #,##0_);[Red](#,##0) | aligned with positives |
| Zero as a dash | #,##0;-#,##0;"-" | - for zero |
| Accounting style | _(* #,##0_);_(* (#,##0);_(* "-"_);_(@_) | currency and dash aligned |
| Percent one decimal | 0.0% | multiplies by 100 for display |
| Multiple | 0.0"x" | 12.3x |
| Fixed digits ID | 00000 | 00042 |
| Hide the value | ;;; | nothing, still there |
| Size bands | [>=1000000]#,##0.0,,"M";[>=1000]#,##0,"K";0 | at most two conditions plus the rest |

Rules for codes.
- 0 forces a digit, # shows a digit only if needed, ? pads with a space for alignment.
- A comma after the digits divides by a thousand per comma. Checked with TEXT(1234567.891,"#,##0.0,,") giving 1.2. Formats can only scale by thousands. For Korean units of 만 or 억, divide in a formula or a helper column and name the unit in the header, such as 매출 (억원).
- _x adds the width of character x as space, *x repeats x to fill the cell. Both are how accounting formats align.
- Literal text goes in double quotes, or a single character after a backslash.
- Colors in brackets. [Red], [Blue], [Green], [Black], [White], [Cyan], [Magenta], [Yellow], or [Color1] to [Color56].
- Percent. Type 0.05 or 5%. A cell holding 5 with a percent format shows 500%.
- Year values (2025) used as labels look like 2,025 under a separator format. Store them as text or use the format 0.
- Currency. ₩#,##0 or [$₩-412]#,##0 for a locale tagged code. $#,##0 for dollars. Excel may apply a currency format by itself to PMT and NPV results using the machine's currency. Checked on a Korean machine, it showed the won sign. Set the format you want explicitly.

Date and time codes.
- yyyy-mm-dd is unambiguous across countries and the default for files shared abroad. Use it unless the reader's local style was requested.
- yyyy year, m or mm month number, mmm Jan, mmmm January, d or dd day, ddd Mon, dddd Monday.
- m right after h or before s means minutes. h:mm, h:mm AM/PM, [h]:mm for durations past 24 hours, mm:ss.0 for timing.
- [$-409]mmm yyyy forces English month names, [$-412] Korean. Without it month and weekday names follow the reader's Office language.
- ####### in a cell means the column is too narrow for the number or date, or a negative date or time. Checked. A date and a PMT result showed ####### in a default width column. Widen the column, never shrink the font to fit.

## Styles and consistency

- Use cell styles (Home, Cell Styles) for repeated roles: Input, Calculation, Output, Heading 1 to 4, Title, Total, Note, Good, Bad, Neutral. Changing a style updates every cell that uses it.
- Model convention when nothing else is set: blue font for typed inputs, black for formulas, green for links to other sheets, a light yellow fill for assumptions the user should change. Write the legend on the first sheet.
- One font family per workbook. Office 365 defaults to Aptos Narrow, older files to Calibri, Korean Office to 맑은 고딕. Keep the file's existing font when editing.
- Headers bold with a bottom border or a light fill. Avoid heavy borders around every cell.
- Right align numbers, left align text. Headers above numbers right aligned too.
- Same decimals down a column.
- Center Across Selection (Format Cells, Alignment) instead of Merge and Center. Merged cells break sorting, filtering, copying and autofit.
- Copying sheets between workbooks drags in their styles. A workbook with thousands of junk styles hits the limit of about 64,000 formats and gets slow. Clean or rebuild it rather than copy more.
- Hide gridlines on report and dashboard sheets (View, Gridlines), keep them on data sheets.
- Color tabs only when it groups sheets, such as inputs one color and outputs another.

## Conditional formatting

### Rule kinds

| Kind | Good for | Gotcha |
| --- | --- | --- |
| Highlight cell rules (greater than, between, text contains, a date occurring, duplicates) | quick flags | "Duplicate" is case insensitive and counts across the whole applied range |
| Top or bottom (top 10, above average) | outliers | Counts by the applied range, not the visible rows |
| Data bars | magnitude inside a table | Default min and max are automatic. Set them to fixed numbers when bars must compare across sheets |
| Color scales | heat maps | Two color for one direction, three color with a midpoint for plus and minus. Set the midpoint to Number 0 for variances |
| Icon sets | status | Thresholds default to percent of the range. Switch to Number for fixed business thresholds |
| Formula | anything, especially whole rows | The formula is written for the top left cell of the range |

### Formula rules

- Write the formula as if it were in the top left cell of the Applies to range, and lock columns with $ where needed. To color whole rows where column E is over 300, apply to $A$2:$F$500 with =$E2>300. Verified by COM.
- The formula must return TRUE or `FALSE`. Referring to another sheet is allowed in Excel 2010 and later.
- Point to inputs instead of typing thresholds: =$E2>$K$1.
- Formatting options are limited to number format, font style and color, borders and fill. Font name and size cannot change.

### Order and Stop If True

- Rules are checked from the top of Manage Rules down. When two true rules set the same property, the higher one wins. Different properties combine.
- Stop If True on a rule stops lower rules for cells where it is true. Use it to leave totals or blanks unformatted by a rule that does nothing above the others.
- Set the order on purpose. A green rule for "over 100" above a yellow rule for "over 50" works, the reverse paints everything over 50 yellow.

### Keeping rules clean

- Copying, pasting and inserting rows splits rules into many fragments with odd ranges. Open Manage Rules for This Worksheet and merge them back into one rule per purpose.
- Rules on whole columns are fine, thousands of fragments slow the file.
- Inside an Excel table, rules extend with new rows.
- Use one color meaning per workbook. Red bad, green good, grey neutral. Do not rely on color alone, add a sign, an icon or a label for color blind readers.

## Layout on screen

- Freeze the header row and the label column: select the first data cell (B2) and use View, Freeze Panes. Verified by COM, it works with Excel hidden.
- AutoFit columns after filling them (double click the column border, or Columns.AutoFit from code), then cap very wide text columns and wrap them. Verified by COM.
- Wrap text with a fixed width for long notes. Row heights autofit for wrapped text, except in merged cells.
- Text overflows into the next empty cell. Once the next cell has a value, it is cut off. Widen or wrap.
- Put a short title and a note row above a table only on report sheets. Data sheets start with the header in row 1, so tables and pivots read them cleanly.
- Group rows or columns (Data, Group) for detail the reader can fold, instead of hiding them.
- Set the zoom and select A1 on every sheet before saving, and leave the first sheet active. The file then opens at the top.

## Print setup and PDF

- Print area. Select, Page Layout, Print Area, Set. It is stored as the defined name Print_Area for that sheet.
- Print titles. Page Layout, Print Titles, Rows to repeat at top $1:$1 so every page has headers. Verified by COM.
- Fit to width. Page Layout, Scale to Fit, Width 1 page, Height Automatic. Fitting a tall table to one page in both directions makes it unreadable. Fit to one page only for short summary sheets. Verified by COM with Zoom off, FitToPagesWide 1 and FitToPagesTall off.
- Orientation landscape for wide tables. Verified by COM.
- Margins Normal or Narrow, Center on page horizontally for small tables.
- Headers and footers carry codes. &P page number, &N total pages, &D date, &T time, &F file name, &A sheet name. A footer of "Page &P of &N" and the file name is a good default for reports.
- Page Break Preview (View) shows the blue page edges. Drag breaks to keep groups together, or insert manual breaks before each section.
- Print gridlines and row and column headings are off by default. Turn them on only for working drafts.
- The PDF export uses these settings, so set them before exporting. See [automation-windows-com.md](automation-windows-com.md) for a verified ExportAsFixedFormat run.

## Build it from code

COM, run on Excel 16:

```powershell
$ws.Range('E2:F50').NumberFormat = '#,##0;[Red](#,##0);"-"'
[void]$ws.Range('E2:E50').FormatConditions.AddDatabar()
[void]$ws.Range('F2:F50').FormatConditions.AddColorScale(3)
[void]$ws.Range('D2:D50').FormatConditions.AddIconSetCondition()
$fc = $ws.Range('A2:F50').FormatConditions.Add(2, [Type]::Missing, '=$E2>300')   # 2 = expression
$fc.Font.Bold = $true; $fc.StopIfTrue = $false
$ws.Activate(); $xl.ActiveWindow.SplitRow = 1; $xl.ActiveWindow.SplitColumn = 0; $xl.ActiveWindow.FreezePanes = $true
[void]$ws.Columns.Item('A:F').AutoFit()
$xl.PrintCommunication = $false                 # batches page setup calls, much faster
$ws.PageSetup.PrintArea = '$A$1:$F$50'
$ws.PageSetup.PrintTitleRows = '$1:$1'
$ws.PageSetup.Orientation = 2                   # landscape
$ws.PageSetup.Zoom = $false; $ws.PageSetup.FitToPagesWide = 1; $ws.PageSetup.FitToPagesTall = $false
$ws.PageSetup.CenterFooter = 'Page &P of &N'    # not run in the lab, standard property
$xl.PrintCommunication = $true
```

openpyxl writes number formats, fonts, fills, borders, conditional formatting (cell rules, formula rules, data bars, color scales, icon sets), freeze panes, print area, print titles, fit to page and headers and footers. An openpyxl load and save kept data bars, color scales, icon sets and formula rules in this lab. See [automation.md](automation.md).

## Related

- [charts.md](charts.md): data bars, sparklines, readable charts. When a chart or an in cell visual fits better.
- [functions-text-date.md](functions-text-date.md): date format, TEXT. Formats versus converting to text.
- [data-tools.md](data-tools.md): Excel table style, protection, data validation. Table styles and locking input cells.
- [pivot.md](pivot.md): number format in pivot. Formats that survive a refresh.
- [automation-windows-com.md](automation-windows-com.md): ExportAsFixedFormat, PageSetup. Printing and PDF from code.
- [automation.md](automation.md): openpyxl styles. Formatting through file libraries.
- [../data-analysis/financial-statements-ratios.md](../data-analysis/financial-statements-ratios.md): financial statement layout. Number conventions in financial reports.
