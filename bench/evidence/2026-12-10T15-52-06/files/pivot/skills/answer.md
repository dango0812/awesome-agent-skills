I've built `sales.xlsx`. It holds a real Excel pivot table of revenue by month and region and a pivot chart of it, and the pivot's numbers match the CSV.

**What's in the workbook**
- **Orders sheet:** the 36 orders from `orders.csv` as an Excel table called `Orders`. Dates and numbers are stored as real dates and numbers. I added one column, `month` (the first day of each order's month), so the pivot can group by month.
- **Pivot sheet:** a pivot table with months down the side and regions across the top, summing revenue, with grand totals:

| Month | East | North | South | West | Grand Total |
|---|---|---|---|---|---|
| 2026-01 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| 2026-02 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| 2026-03 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| **Grand Total** | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

- **Chart:** a clustered column pivot chart below the table, with one bar per region for each month. Its title states the main finding: "Revenue fell 45% in February, then recovered in March." The February drop comes mostly from North (2,880 → 270) and South (3,390 → 1,140).

**How I checked it**
- I worked out the same table separately from the CSV in Python, and every cell matches what Excel produced. The grand total equals the sum of the revenue column (26,025).
- The CSV had no blanks, no duplicate order IDs and no odd rows, so nothing was left out.
- I reopened the saved file and confirmed it holds one pivot table and one pivot chart, with no error cells. I also exported the chart as an image and checked it by eye.

**Things to know**
- I built it with your installed Excel. Excel's display language is Korean, so I set the "Grand Total" label and the month format (`2026-01`) myself to keep them consistent.
- The pivot refreshes when the file is opened. If you add rows to the `Orders` table, the pivot and chart will pick them up, but the chart title is fixed text and would need editing.
