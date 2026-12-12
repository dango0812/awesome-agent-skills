I've built `sales.xlsx`, but I couldn't open it in Excel or LibreOffice to see the formulas calculate or the chart draw. I checked the formulas and chart setup with a script, and the formulas' logic gives the same totals as pandas on `orders.csv`.

**Contents:**
- **Orders:** the 36 rows from the CSV, stored as an Excel table with real dates.
- **Revenue Pivot:** a summary table with regions down the side, months (Jan–Mar 2026) across the top, and totals for each row and column. Each cell is a `SUMIFS` formula over the Orders sheet, so editing an order updates the table. Under the table is a clustered column chart: months along the x-axis, one colored bar per region, legend at the bottom.

**Revenue by region and month:**

| Region | Jan 2026 | Feb 2026 | Mar 2026 | Total |
|---|---|---|---|---|
| East | 1,725 | 2,760 | 1,905 | 6,390 |
| North | 2,880 | 270 | 4,380 | 7,530 |
| South | 3,390 | 1,140 | 645 | 5,175 |
| West | 2,940 | 1,800 | 2,190 | 6,930 |
| **Total** | **10,935** | **5,970** | **9,120** | **26,025** |

**Things to know:**
- **Not a native PivotTable.** The Python library I used (openpyxl) can't create real Excel PivotTables, so this is a formula-based summary that looks and works like one. If you need a true PivotTable with drag-and-drop fields, the Orders table is ready for Insert → PivotTable. I could also build one by driving Excel directly, but the check to see whether Excel is installed was blocked here.
- **Formulas calculate on open.** The file doesn't store pre-calculated results. Excel and LibreOffice will fill them in when they open it, but a quick-look preview (like an email or file-browser preview) may show the summary cells and chart as empty.
- **Month columns are fixed.** If you add orders from April or later, or a new region, rerun the build script to add the new rows and columns.

The build script is saved outside the project at `...\scratchpad\build.py`. It takes the input CSV and output path as arguments.
