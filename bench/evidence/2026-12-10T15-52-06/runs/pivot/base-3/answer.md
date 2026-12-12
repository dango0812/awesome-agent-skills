I've built `sales.xlsx`, but I couldn't open it in a spreadsheet program to check it. LibreOffice isn't installed and the call to run Excel was blocked. The formulas are in place, but their results and the chart are only calculated when you open the file in Excel. I checked the formulas by reading them, and I worked out the expected totals separately with pandas (below).

**What's in the workbook**
- **Pivot** (first sheet): revenue with months as rows and regions as columns, plus totals for each row and column. The cells use `SUMIFS` formulas that read from the Orders sheet, so they update if you change the order data.
- **The chart**: on the Pivot sheet below the table. It shows monthly revenue as columns, with one coloured series per region.
- **Orders**: the 36 rows from `orders.csv` as a formatted Excel table, with real date values.

When you open it in Excel, the table should show these numbers:

| Month | East | North | South | West | Total |
|---|---|---|---|---|---|
| Jan 2026 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| Feb 2026 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| Mar 2026 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| **Total** | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

The table is a formula grid laid out like a pivot table, not Excel's own PivotTable object (the tool I used can't create those). The formulas only cover the 36 current orders and the three months shown. If the data grows, run the script again: `python build_sales.py orders.csv sales.xlsx`. It's saved in my session's scratchpad folder, not next to your files, so move it there if you want to keep it.
