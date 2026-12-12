I built `sales.xlsx`, but the "pivot table" is a summary table of formulas, not a native Excel PivotTable. The Python library I used (openpyxl) can't create real PivotTables, and Excel isn't available here to do it.

I also couldn't recalculate the formulas, because neither Excel nor LibreOffice is installed. Excel will calculate them when you open the file. I checked the same sums separately against the data, and they match the table below.

**What's in the file**
- **Revenue Pivot sheet:** revenue by region (rows) and month (columns), with row and column totals. Each cell is a formula that adds up revenue for that region and month. If you change values in the existing order rows, the totals update.
- **Chart:** a column chart of monthly revenue, with one bar per region for each month. It sits below the table on the same sheet.
- **Orders sheet:** all 36 rows from `orders.csv`, set up as an Excel table.

**Expected values**

| Region | Jan 2026 | Feb 2026 | Mar 2026 | Total |
|---|---|---|---|---|
| East | 1,725 | 2,760 | 1,905 | 6,390 |
| North | 2,880 | 270 | 4,380 | 7,530 |
| South | 3,390 | 1,140 | 645 | 5,175 |
| West | 2,940 | 1,800 | 2,190 | 6,930 |
| **Total** | **10,935** | **5,970** | **9,120** | **26,025** |

The formulas only cover the existing 36 order rows. Orders you add below them won't be counted, and a new region or month won't get its own row or column. The simplest fix is to re-run the build script, which is in my temporary scratch folder rather than your project. If you'd rather have a native PivotTable, select any cell in the Orders table and use Insert → PivotTable.
