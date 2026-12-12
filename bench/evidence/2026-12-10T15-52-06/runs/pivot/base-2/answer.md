I created `sales.xlsx` from the 36 orders in `orders.csv`. I couldn't open it in Excel to check the result: Excel automation was blocked here and LibreOffice isn't installed. I did confirm that the file has the formulas and the chart I intended. The numbers below come from pandas, and the formulas should show the same values when Excel opens the file.

**What's in it:**
- **Pivot sheet:** revenue with regions as rows, months as columns, and totals on both sides. A clustered column chart sits under the table, with months on the x-axis and one bar per region.
- **Orders sheet:** the raw data as an Excel table, with real dates.

**One thing to know:** this is not a true Excel PivotTable, because the Python library I used can't create one. Each cell in the table is a formula that adds up revenue from the Orders sheet. It updates if you edit existing rows, but it won't drag-and-drop or refresh like a real PivotTable. If you need a real one, select the Orders table and use Insert → PivotTable.

| Region | Jan 2026 | Feb 2026 | Mar 2026 | Total |
|---|---|---|---|---|
| East | 1,725 | 2,760 | 1,905 | 6,390 |
| North | 2,880 | 270 | 4,380 | 7,530 |
| South | 3,390 | 1,140 | 645 | 5,175 |
| West | 2,940 | 1,800 | 2,190 | 6,930 |
| **Total** | **10,935** | **5,970** | **9,120** | **26,025** |

The formulas only cover rows 2–37 of the Orders sheet, so new orders added below that won't be counted. A new region or month also won't appear by itself, because the row and column labels are fixed. To include either, re-run the build script in my scratchpad folder: `python build_sales.py orders.csv sales.xlsx`.
