# Excel reference index

Lists every Excel topic file, what it covers and when to open it, so you open only the files the task needs.

Keywords: excel, spreadsheet, workbook, xlsx, excel reference, excel features, office work, 엑셀, 스프레드시트, 통합 문서, 엑셀 기능, 엑셀 사용법, 사무 자동화

## How to use this folder

- Start with the file that matches the request. Most tasks need two or three files: one for the feature, [automation.md](automation.md) for how to build it, and [automation-windows-com.md](automation-windows-com.md) when Excel is installed on Windows.
- Recipes marked verified ran on Excel 16.0 build 20625 (Microsoft 365, Korean display language) through Windows PowerShell 5.1, or with openpyxl 3.1.5. Anything marked not verified is the standard method, check its result before you claim it worked.
- Headless default when nobody answers. Build with the installed Excel if there is one, use functions that every reader's version has, and say in the reply which features you could not build.

## Files

| File | Covers | Open when | Keywords |
| --- | --- | --- | --- |
| [functions.md](functions.md) | Function families, version compatibility table, error values, formula hygiene | Choosing functions, a #NAME? or other error, deciding what works in older Excel, LibreOffice or Google Sheets | excel functions, formula, version compatibility, #NAME?, `#SPILL!`, error values, 엑셀 함수, 수식 오류, 버전 호환 |
| [functions-lookup.md](functions-lookup.md) | `XLOOKUP`, `INDEX` `MATCH`, `XMATCH`, `VLOOKUP` traps, `OFFSET` and `INDIRECT` | Any lookup, a lookup returning #N/A or a wrong row | xlookup, vlookup, index match, xmatch, indirect, offset, 조회, 브이룩업, 인덱스 매치 |
| [functions-dynamic-arrays.md](functions-dynamic-arrays.md) | Spill rules, `FILTER`, `UNIQUE`, `SORT`, `SEQUENCE`, `TAKE`, `VSTACK`, `TEXTSPLIT`, `LET`, `LAMBDA`, `GROUPBY` | Lists that resize, `#SPILL!`, the @ sign, `LAMBDA` functions | dynamic array, spill, filter, unique, sort, let, lambda, 동적 배열, 스필, 람다 |
| [functions-aggregation-logic.md](functions-aggregation-logic.md) | `SUMIFS` family, `SUMPRODUCT`, `SUBTOTAL`, `IF`, `IFS`, `SWITCH`, `IFERROR` versus `IFNA` | Conditional totals and counts, decision logic, catching errors | sumifs, countifs, sumproduct, if, ifs, iferror, ifna, 조건부 합계, 오류 처리 |
| [functions-text-date.md](functions-text-date.md) | Serial dates, time zones, `EOMONTH`, `EDATE`, `NETWORKDAYS`, `WORKDAY`, `DATEDIF`, text cleaning, splitting, joining, long IDs | Dates, durations, fiscal periods, messy text, numbers stored as text | date, time, eomonth, networkdays, trim, textjoin, textsplit, 날짜 함수, 텍스트 함수, 근무일 |
| [functions-math-finance-stats.md](functions-math-finance-stats.md) | `ROUND` family, floating point, `PMT`, `NPV`, `XNPV`, `IRR`, `XIRR`, mean versus median, `STDEV.S` versus .P, percentiles, forecasting, information functions | Rounding questions, loans and returns, statistics, testing cell types | round, pmt, npv, irr, xirr, median, stdev, percentile, 반올림, 내부수익률, 표준편차 |
| [pivot.md](pivot.md) | Pivot tables end to end, show values as, grouping, calculated fields, layout, refresh, slicers, timelines, pivot charts, `GETPIVOTDATA`, data model distinct count, building on each route | Any summary or crosstab request, slicers, dashboards from a table | pivot table, slicer, timeline, getpivotdata, distinct count, 피벗 테이블, 슬라이서, 요약표 |
| [charts.md](charts.md) | Chart choice, readability, combo and secondary axis, waterfall, histogram, scatter with trendline, sparklines, charts that grow, chart code, the openpyxl chart settings Excel needs (axes, corners, overlay, date axis) | Any chart or graph, dashboards, slides from Excel, a chart from openpyxl with missing axes or a file Excel will not open | chart, combo chart, secondary axis, waterfall, histogram, sparkline, openpyxl chart, 차트, 폭포 차트, 스파크라인 |
| [formatting.md](formatting.md) | Custom number format codes, styles, conditional formatting, column widths, freeze panes, print setup and PDF | Making a sheet readable or printable, number display, highlighting rules | number format, conditional formatting, freeze panes, print area, fit to page, 표시 형식, 조건부 서식, 인쇄 설정 |
| [data-tools.md](data-tools.md) | Excel tables and structured references, defined names, data validation and dependent lists, sort, filter, advanced filter, remove duplicates, text to columns, flash fill, consolidate, goal seek, data tables, scenarios, Solver, external links, protection | Input forms, dropdowns, cleaning, what-if questions, locking a sheet | excel table, structured reference, data validation, dropdown, goal seek, protect sheet, 표, 드롭다운, 목표값 찾기, 시트 보호 |
| [power-query-and-macros.md](power-query-and-macros.md) | Power Query steps, merge, append, unpivot, refresh traps, data model, relationships, DAX measures, VBA macros, file types, macro security, running macros | Repeatable imports, combining files, multi table models, any macro or xlsm request | power query, unpivot, merge, data model, dax, vba, macro, xlsm, 파워 쿼리, 데이터 모델, 매크로 |
| [automation.md](automation.md) | Route choice, Mac and LibreOffice routes, openpyxl, xlsxwriter, ExcelJS, _xlfn prefixes, what an openpyxl save deletes, recalculating and scanning every cell for errors, editing sheet XML and its cached values, mistakes openpyxl saves that Excel will not open, delivery checks | Before building any workbook from code, before editing a user's file with a library or by hand, before delivering any workbook with formulas | openpyxl, xlsxwriter, libreoffice, _xlfn, data_only, recalculation, formula errors, cached values, 엑셀 자동화, 파이썬 엑셀, 재계산, 수식 오류 검사 |
| [automation-windows-com.md](automation-windows-com.md) | Safe PowerShell COM skeleton, cleanup that ends Excel, recipes for formulas, recalculation, read back, pivots, charts, data tools, PDF export, macros, pywin32 and xlwings | Excel is installed on Windows and you will drive it | com, powershell excel, Excel.Application, exportasfixedformat, calculatefull, 엑셀 자동화, 파워셸 |

## Related

- [functions.md](functions.md): excel functions. The hub for all function files.
- [pivot.md](pivot.md): summary table. The most requested office feature.
- [automation.md](automation.md): openpyxl, route choice. How every feature gets built.
- [../data-analysis/metric-frameworks.md](../data-analysis/metric-frameworks.md): dashboard, KPI. What to measure before building the workbook.
- [../data-analysis/finance-forecasting.md](../data-analysis/finance-forecasting.md): forecast model in Excel. Financial models built in spreadsheets.
