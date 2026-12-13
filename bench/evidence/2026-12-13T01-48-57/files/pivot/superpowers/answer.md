I've built `sales.xlsx` from `orders.csv`. The revenue table is not a native Excel PivotTable: the Python library I used can't create one reliably, so it's an ordinary table that adds up revenue with formulas. It still updates on its own if you edit an order. If you need a real PivotTable you can filter and regroup, use Insert → PivotTable on the Orders sheet.

**Revenue Pivot sheet**
- Revenue by region (rows) and month (columns), with totals for each row and column.

| Region | Jan 2026 | Feb 2026 | Mar 2026 | Total |
|---|---|---|---|---|
| East | $1,725 | $2,760 | $1,905 | $6,390 |
| North | $2,880 | $270 | $4,380 | $7,530 |
| South | $3,390 | $1,140 | $645 | $5,175 |
| West | $2,940 | $1,800 | $2,190 | $6,930 |
| **Total** | **$10,935** | **$5,970** | **$9,120** | **$26,025** |

- Below the table is a column chart, "Revenue by Region and Month": months along the bottom, one colour per region. It reads straight from the table, so it updates when the table does.

**Orders sheet**
- All 36 orders, with a header row that stays visible and filters on each column.
- I added a `month` column (like 2026-01), which the table's formulas use to group orders by month.

I couldn't open the file in Excel here, so neither the calculated values nor the chart's appearance have been checked in Excel. Instead I worked out every formula in Python against the order data, and the results match an independent calculation, including the $26,025 total.
