I created `sales.xlsx` from `orders.csv` (36 orders, January–March 2026). It's a formula-based summary table rather than a true Excel PivotTable, and I couldn't open it in Excel or LibreOffice here, so the formulas haven't been calculated yet. Excel will calculate them when you open the file.

The workbook has two sheets:
- **Orders:** the raw data as an Excel table, with dates stored as real dates.
- **Revenue Pivot:** revenue by region and month, with row and column totals. Below it is a column chart with the months along the bottom and one bar per region.

These are the expected figures, computed separately from the CSV with pandas:

| Region | Jan 2026 | Feb 2026 | Mar 2026 | Total |
|---|---|---|---|---|
| East | 1,725 | 2,760 | 1,905 | 6,390 |
| North | 2,880 | 270 | 4,380 | 7,530 |
| South | 3,390 | 1,140 | 645 | 5,175 |
| West | 2,940 | 1,800 | 2,190 | 6,930 |
| **Total** | **10,935** | **5,970** | **9,120** | **26,025** |

When you open the file, check that the sheet's grand total reads 26,025.

**It's not a native PivotTable** because Python's openpyxl library can't write one. Instead, each cell adds up revenue for its region and date range from the Orders table. Editing or adding rows in that table updates the totals and chart automatically. A new region or month, though, needs its own row or column added to the summary table.

The script that builds the file is `build_sales.py` in my temporary scratchpad folder, which gets cleaned up later. If you want to regenerate the file from new data, I can move it into this folder.
