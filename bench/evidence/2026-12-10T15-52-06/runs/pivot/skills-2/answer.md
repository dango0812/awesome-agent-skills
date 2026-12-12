I built `sales.xlsx` with a real Excel pivot table of revenue by region and month, and a pivot chart of it. The pivot's numbers match an independent pandas calculation exactly.

**What's in the file**
- **Pivot** (the sheet it opens on): months 2026-01 to 2026-03 run down the rows and the four regions run across. The value is total revenue, with a grand total for each row and column. The chart sits to the right of the table: clustered columns grouped by month, one colour per region, with a legend. Because it's a pivot chart, it follows any filter or rearrangement you make in the pivot.
- **Orders**: the 36 orders from the CSV as an Excel table named `Orders`, with dates stored as real dates. This is the pivot's source, so rows you add to the table are picked up on refresh. The pivot is also set to refresh when the file opens.

**Results**

| Month | East | North | South | West | Total |
|---|---|---|---|---|---|
| Jan | 1,725 | 2,880 | 3,390 | 2,940 | 10,935 |
| Feb | 2,760 | 270 | 1,140 | 1,800 | 5,970 |
| Mar | 1,905 | 4,380 | 645 | 2,190 | 9,120 |
| Total | 6,390 | 7,530 | 5,175 | 6,930 | **26,025** |

**How I checked it**
- I read the pivot values back out of Excel and compared each cell to the pandas figures. All of them match, and the grand total equals the sum of the revenue column.
- I opened the saved file from disk and confirmed it contains the pivot table, the pivot cache, the chart and the table.
- I exported the chart as an image and looked at it. The first version had no legend, so I added one.
- The CSV was clean: no duplicate order IDs, no blank cells, and every row's revenue equals units × unit price.

**Things to know**
- Your Excel is set to Korean, so the pivot's built-in labels show as 년 / 개월 / 총합계, and months show as 1월, 2월, 3월.
- The value field is called "Total revenue" because Excel won't accept "Revenue" while the source column is named `revenue`.
- I grouped dates by year and month, so data from more than one year won't merge the same month together.
- I used a separate Excel process for the build and closed it afterwards. I didn't touch the Excel window you already had open.

The build script is `build_sales.ps1` in the session scratchpad, so you can rerun it if `orders.csv` changes.
