I've built `sales.xlsx` in the project folder. It has a real Excel pivot table of revenue by month and region, plus a pivot chart linked to it. Every pivot cell matches totals I worked out separately from `orders.csv`.

**What's in the workbook**
- **Pivot** sheet: the pivot table starts at A3, with months as rows, regions as columns, and grand totals on both. The chart is below it.
- **Orders** sheet: all 36 orders from the CSV as an Excel table named `Orders`, with dates and numbers stored as real values. I added one column, `month`, which gives the first day of each order's month so the pivot can group by month.

| Month | East | North | South | West | Total |
|---|---|---|---|---|---|
| 2026-01 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| 2026-02 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| 2026-03 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| Total | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

The chart is a clustered column chart: months along the bottom, one bar per region. Its title is "Revenue fell 45% in February, then recovered in March." I exported it as an image and looked at it: the axes, legend and labels are all readable.

**How I checked it**
- The CSV has no blank cells and no duplicate order IDs.
- I compared all 20 pivot cells, including the grand total of 26,025, against my own calculation, and they matched.
- The workbook has no formula errors.
- I reopened the saved file and confirmed it actually contains the pivot table, its data and the chart, not just a pasted copy of the numbers.

**Things to know**
- The value field is called "Total revenue" rather than "Revenue", because Excel won't let it share a name with the source column `revenue`.
- The "Total" labels in the pivot appear in your Excel's display language (총합계 on your machine).
- If you add orders, add them to the `Orders` table and then use Refresh All (Ctrl+Alt+F5). The pivot doesn't update on its own.

I left the other Excel window that was already running on your machine alone.

The build script is `build.ps1` in my scratchpad folder, so the workbook can be rebuilt if `orders.csv` changes.
