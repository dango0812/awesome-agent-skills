I built `sales.xlsx` in Excel. It has a real pivot table of revenue by region and month, and a pivot chart of it.

**What's in the file**
- **Orders sheet:** all 36 orders from `orders.csv`, set up as an Excel table named `Orders`. Dates are stored as real dates and units and revenue as numbers.
- **Pivot sheet:** a pivot table with months down the side, grouped by year and then month, and the regions across the top. Each cell is total revenue, with grand totals for every row and column.
- **Chart:** a clustered column chart next to the pivot, with one bar per region for each month. Because it's a pivot chart, it follows any filter or change you make to the pivot.
- The pivot refreshes each time the file is opened. If you add orders, they go into the `Orders` table, and the pivot and chart pick them up on refresh.

**Result**

| Month | East | North | South | West | Total |
|---|---|---|---|---|---|
| Jan 2026 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| Feb 2026 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| Mar 2026 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| **Total** | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

**Checks:** I read the pivot back out of Excel and every cell matched a separate calculation done straight from the CSV with pandas. The grand total of 26,025 equals the CSV's revenue total. The saved file contains the pivot table, its data cache and the chart. The CSV was clean: 36 rows, no duplicate order IDs and no blanks.

**Things to know**
- Your Excel is in Korean, so the year and month labels inside the pivot show as "2026년" and "1월". I renamed the headers to Year, Month and Grand total.
- The data only covers January to March 2026.
- `orders.csv` was not changed.
- An Excel process that was already running before I started (PID 10536) is still open. My own Excel instance closed.
