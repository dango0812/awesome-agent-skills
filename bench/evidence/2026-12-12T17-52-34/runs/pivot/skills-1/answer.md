I built `sales.xlsx` from `orders.csv`. It has a real Excel pivot table of revenue by region and month, and a pivot chart of it.

**What's in it**
- **Pivot** sheet: months run down the rows and regions across the columns. Each cell is the sum of revenue, with totals for each row and column. The pivot refreshes when the file opens, and the chart sits to the right of it.

  | Month | East | North | South | West | Total |
  |---|---|---|---|---|---|
  | 2026-01 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
  | 2026-02 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
  | 2026-03 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
  | **Total** | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

- **Chart**: a clustered column chart with one group of bars per month and one bar per region. Because it's a pivot chart, it changes whenever the pivot does.
- **Data** sheet: all 36 orders as an Excel table named `Orders`. Dates are stored as real dates and numbers as real numbers. The pivot reads from this table, so if you add rows and refresh, they're included.

**Checks**
- I recalculated the table separately from the CSV in Python. All 12 region-month figures and the grand total of 26,025 matched exactly.
- The source data had no blanks and no duplicate order IDs.
- I reopened the saved file and confirmed it contains the pivot table, the chart and the table.
- I exported the chart as an image and looked at it.

**Choices I made**
- I added a `month` column to the data table. It holds a formula that gives the first day of each order's month, and the pivot groups on it. That way months appear as `2026-01` and stay in date order. Excel's built-in date grouping would label months in its display language, which here is Korean.
- The value field is named `Revenue` with a trailing space. Excel won't let it be named exactly the same as the source column.
- I put months in rows and regions in columns, so new months add rows rather than widening the table.

An Excel window (process 10536) was already open before I started, and I didn't touch it. The Excel instances I started have all closed.
