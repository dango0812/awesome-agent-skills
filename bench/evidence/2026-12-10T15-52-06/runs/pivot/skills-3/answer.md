I've created `sales.xlsx` from `orders.csv`. It has a working Excel pivot table of revenue by region and month, and a pivot chart built from it.

**What's in the file**
- **Orders** sheet: all 36 orders, stored as an Excel table named `Orders`. Dates are real Excel dates, and revenue is formatted as numbers.
- **Pivot** sheet:
  - The pivot table has months down the side (2026 Jan–Mar), regions across the top, and total revenue in the cells, with row and column totals.
  - The pivot chart is a clustered column chart with one bar per region for each month. It follows the pivot when you filter or refresh it.

| Month | East | North | South | West | Total |
|---|---|---|---|---|---|
| 2026-01 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| 2026-02 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| 2026-03 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| **Total** | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

**How I checked it**
- I read the pivot back out of Excel, and every cell matched the same totals calculated separately in Python. The grand total of 26,025 equals the sum of the CSV's revenue column.
- The data was clean: no blank cells or duplicate order IDs, and revenue always matched units times the product's unit price.
- I exported the chart as an image and looked at it. It shows four regions across three months, and no axis labels are cut off.

**Things to know**
- **Korean labels:** labels like the months ("1월") and the total row ("총합계") appear in Korean because this PC's Excel is set to Korean. Excel adds these itself, so someone opening the file in English Excel may see English labels after a refresh.
- **Updating:** if you add rows to the `Orders` table, the pivot picks them up when you refresh it or reopen the file. Months are grouped under their year, so data from 2027 won't be merged into the 2026 months.
- **Chart title:** I kept it plain ("Revenue by region and month") so it stays accurate when the data changes. A title stating a finding, such as North peaking at 4,380 in March, would become wrong after a refresh.

I built it with the Excel installed on this PC, then closed Excel, so nothing is left running. `orders.csv` was not changed.
