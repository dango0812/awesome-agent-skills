I built `sales.xlsx` from `orders.csv`. It has a real pivot table of revenue by region and month and a column chart of the same numbers. I couldn't open it in Excel to confirm, because the harness blocked running Excel from a script. So nobody has yet seen it open there.

**Revenue by region and month (36 orders):**

| Region | Jan 2026 | Feb 2026 | Mar 2026 | Total |
|---|---|---|---|---|
| East | 1,725 | 2,760 | 1,905 | 6,390 |
| North | 2,880 | 270 | 4,380 | 7,530 |
| South | 3,390 | 1,140 | 645 | 5,175 |
| West | 2,940 | 1,800 | 2,190 | 6,930 |
| **Total** | 10,935 | 5,970 | 9,120 | **26,025** |

The file has three sheets:
- **Orders:** the CSV data as an Excel table, with dates stored as real dates and an added `month` column (a formula that turns each date into `yyyy-mm`).
- **Pivot:** the pivot table, with regions as rows, months as columns and summed revenue as the values. It's set to refresh itself from the table each time the file opens. The library I used can't create pivot tables, so I added the pivot parts to the file by hand.
- **Chart:** a month × region grid of formulas that read the table directly, two check cells that should both show 0, and a clustered column chart with months along the bottom and one bar per region.

**What I checked:**
- The file reloads and all its internal parts are valid.
- The pivot is in the file, points at the Orders table, and holds all 36 orders.
- Every value in the pivot matches a separate sum straight from the CSV, and the grand total is 26,025 both ways.

**What's still unconfirmed:**
- Because Excel never ran, the formulas on the Chart sheet haven't been calculated yet. Excel will calculate them when the file opens, and the chart will stay empty until then.
- When you first open it, check that Excel shows no repair message and both check cells show 0. If Excel does repair the pivot, I can rebuild it through Excel itself if you allow that.

The build script is in my temporary scratch folder, not in your project.
