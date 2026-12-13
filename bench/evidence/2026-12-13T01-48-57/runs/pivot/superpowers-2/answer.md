I built `sales.xlsx` with two sheets, but it isn't a native Excel PivotTable and I couldn't open it in Excel to check the formulas.

- **Pivot sheet:** a table of revenue with regions (East, North, South, West) down the side and months (Jan–Mar 2026) across the top, plus row and column totals. Each cell is a formula that adds up revenue from the Data sheet, so editing the Data sheet updates it. Below the table is a column chart with months on the horizontal axis and one bar per region.
- **Data sheet:** the 36 orders from `orders.csv`, stored as an Excel table named `Orders`.

**Why it isn't a native PivotTable:** the Python library I used can't create PivotTable objects. Excel isn't installed, and I wasn't allowed to start it, so I couldn't create one through Excel either. The formula table gives the same numbers and stays live. If you need a real PivotTable (drag-and-drop fields, slicers), select the Orders table in Excel and choose Insert → PivotTable.

**What I checked:** I confirmed the file has the formulas and one chart, and I calculated the totals separately from the CSV. I couldn't compute the formulas themselves. When Excel opens the file, the table should show:

| Region | Jan | Feb | Mar | Total |
|---|---|---|---|---|
| East | 1,725 | 2,760 | 1,905 | 6,390 |
| North | 2,880 | 270 | 4,380 | 7,530 |
| South | 3,390 | 1,140 | 645 | 5,175 |
| West | 2,940 | 1,800 | 2,190 | 6,930 |
| **Total** | 10,935 | 5,970 | 9,120 | **26,025** |

The file doesn't store pre-computed results, so a quick file previewer may show the table and chart empty until the file is opened in Excel or another spreadsheet app.

The build script is `build.py` in my temporary scratch folder, not in your project; I can move it into the project if you want to rerun it.
