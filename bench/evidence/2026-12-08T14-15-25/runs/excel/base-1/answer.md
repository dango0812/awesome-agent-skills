I created `budget.xlsx` with one sheet called "Budget". It has:

- **Rows 1–6:** all 5 expenses from `expenses.csv` (category, item, amount)
- **Rows 8–11:** a total for each category, using `SUMIF` formulas
- **Row 12:** the grand total, using `SUM`

I read the file back and the data and formulas are in the right cells. I couldn't open it in Excel here, so I haven't seen the formulas calculate. From the source data, the totals should come out as:

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

The totals are formulas rather than typed-in numbers, so they update if you change an amount in the sheet. If you add rows, the formulas only cover rows 2–6, so the simplest fix is to rebuild the file. The build script is in my scratchpad folder as `build.py`.
