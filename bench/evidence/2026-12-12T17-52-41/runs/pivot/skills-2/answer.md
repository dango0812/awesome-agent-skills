I've built `sales.xlsx` with a real Excel pivot table of revenue by region and month and a pivot chart of it. Its totals match a separate calculation from `orders.csv` exactly.

**What's in the workbook**
- **Orders sheet:** the 36 rows from the CSV, stored as an Excel table named `Orders`. Dates are real dates and the numbers are real numbers.
- **Pivot sheet:**
  - The pivot table reads from that table. Months are down the side and regions across the top. Dates are grouped by year and month, so a later year won't get folded into the same months. It refreshes when the file is opened.
  - Under it is a clustered column chart titled "Revenue by region and month", with one bar per region for each month.

| Month (2026) | East | North | South | West | Total |
|---|---|---|---|---|---|
| Jan | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| Feb | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| Mar | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| **Total** | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

**How I checked it**
- I read the pivot back from Excel and recalculated it with pandas straight from the CSV. All 20 cells, including the totals, are the same, and the grand total equals the sum of the revenue column (36 rows, no blanks).
- The saved file contains the pivot table, its data cache and the chart, and Excel confirms the chart is linked to the pivot.

**Things to know**
- The value field is called "Total revenue" because Excel won't allow a field with the same name as the `revenue` column.
- Your copy of Excel is in Korean, so the pivot's built-in labels (the year and month headings and the grand total) are in Korean.
- Another Excel window was already open, started before this task. I left it alone.

The build script is in my temporary working folder, not in your project, if you want to rebuild the file from a new CSV.
