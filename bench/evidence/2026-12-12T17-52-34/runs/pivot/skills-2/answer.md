I've built `sales.xlsx` from all 36 orders in `orders.csv`. It has a pivot table of revenue by month and region, plus a column chart. I couldn't open it in Excel to check, because running Excel from a script needed an approval this session couldn't ask for. The checks below are on the saved file's contents.

**What's in it**
- **Orders:** the 36 orders as an Excel table, with real dates and number-formatted revenue. I added a `month` column (`2026-01`, `2026-02`, `2026-03`), worked out from each date, so the pivot can group by month.
- **Pivot:** a pivot table named `pvtRevenue` that reads from the Orders table. Months are the rows, regions are the columns, the values are summed revenue, and it has grand totals. It's set to refresh when the file opens.
- **Chart:** a table of formulas (`SUMIFS` over the Orders table) with a clustered column chart below it: months along the bottom, one bar per region, with a legend. Under the table are two check cells that should both show 0: the source total minus this table's total, and the source total minus the pivot's grand total. The chart is built from these formulas rather than being an Excel PivotChart, so it doesn't change shape when someone rearranges the pivot.

**The figures**

| Month | East | North | South | West | Total |
|---|---|---|---|---|---|
| 2026-01 | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| 2026-02 | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| 2026-03 | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| **Total** | | | | | **26,025** |

**What I checked**
- I recomputed every pivot cell straight from the CSV: no mismatches, and the grand total is 26,025, the same as the CSV's revenue total. The pivot's stored data holds 36 records adding up to 26,025.
- The file holds the pivot table, its data, one chart and the Orders table, with all the links between them in place.
- All 22 formulas cover the full data and the right ranges. Excel fills them in when the file opens. Their results aren't saved yet, so a viewer other than Excel will show the chart table and chart empty until the file has been opened and saved in Excel.

**Things to know**
- **Not yet checked in Excel.** Please open the file once and confirm two things: Excel opens it without a repair message, and both check cells on the Chart sheet show 0. Then save it. If you allow me to run an Excel script, I can rebuild the pivot inside Excel and check it there.
- **The `month` column is stored as text, not a formula.** That keeps it readable even before the pivot refreshes. Orders you add later need their month filled in.
- **New data:** after adding rows to the Orders table, refresh the pivot (Ctrl+Alt+F5). It also refreshes each time the file opens. New months or regions also have to be added by hand to the Chart sheet's table.

The build script is `build_data.py` in my scratch folder. I didn't add anything to your project folder except `sales.xlsx`.
