I've built `sales.xlsx` with a real Excel pivot table of revenue by region and month, plus a column chart linked to it. Its totals match a separate calculation from `orders.csv`.

**What's in the file**
- **Orders sheet:** the 36 orders from the CSV as an Excel table named `Orders`. Dates are real dates and revenue is stored as numbers.
- **Pivot sheet:**
  - The pivot table has months down the side (dates grouped into year and month) and the four regions across the top, with row and column totals. Revenue is summed and shown as `#,##0`.
  - The chart is a clustered column chart with one bar per region for each month. Because it's tied to the pivot, it changes when the pivot does.
  - The pivot refreshes when the file is opened, so rows you add to the `Orders` table show up the next time you open the file.

**Result**

| Month | East | North | South | West | Total |
|---|---|---|---|---|---|
| Jan 2026 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| Feb 2026 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| Mar 2026 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| **Total** | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

**Checks**
- Every cell matches a pandas calculation from `orders.csv`, and the grand total of 26,025 is the sum of all 36 rows.
- Opening the saved file confirms it contains the pivot table and its data, and that the chart is linked to that pivot.

**Notes**
- Your Excel is in Korean, so the labels Excel puts in the pivot itself, such as the grand total and month headings, are in Korean. The value field is named "Total revenue", and the chart title is "Revenue by region and month".
- An Excel window that was already open before I started is still running. I didn't touch it.
- The build script is in my scratch folder, not in your project.
