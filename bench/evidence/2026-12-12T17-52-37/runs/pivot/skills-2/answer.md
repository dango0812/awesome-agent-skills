I've built `sales.xlsx` with a real Excel PivotTable of revenue by region and month, and a PivotChart linked to it. I built it by driving your installed Excel, and every pivot value matches a separate pandas calculation from `orders.csv`.

**What's in the workbook**
- **Revenue Pivot** (opens first): months down the side, grouped by year and month so the same month in different years won't merge. Regions go across, values are summed revenue, and there are grand totals both ways.
- **Chart**: a clustered column chart beside the pivot, titled "Revenue fell in February in every region except East". Because it's a PivotChart, it changes when you filter or refresh the pivot.
- **Orders**: the 36 orders as an Excel table named `Orders`, with real dates and number formats. The pivot reads from this table, so rows you add there show up when you refresh the pivot (Ctrl+Alt+F5).

| Month | East | North | South | West | Total |
|---|---:|---:|---:|---:|---:|
| Jan 2026 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| Feb 2026 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| Mar 2026 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| **Total** | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

**Checks**
- The grand total of 26,025 equals the sum of the CSV's revenue column, and the other 15 totals in the pivot match pandas too.
- The saved file contains a pivot table, its data cache, a chart and the table.
- I exported the chart to an image and looked at it: the axes, legend and title all display correctly.
- The CSV was clean: 36 rows, unique order IDs, no blanks, and the same unit price for each product every time.

**Things to know**
- Your Excel is set to Korean, so the month and year labels show as `1월` and `2026년`. I renamed the headers and the "Grand Total" label to English to match the request. The month labels can't be renamed that way, because Excel creates them in its own language when it groups dates.
- The chart title describes this data. If the orders change and you refresh, check that it still holds.
- An Excel process (PID 10536) was still running after the build. My script closes the Excel it starts, so this one is most likely yours, and I left it alone.

The build script is saved outside the project at `scratchpad\build_sales.ps1` if you want to rerun it.
