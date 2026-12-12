I've created `budget.xlsx` in the project folder. It has one sheet, **Budget**, with three parts:

- **Rows 1–6:** the 5 expense rows from `expenses.csv` (Category, Item, Amount), with the header frozen and a filter on it.
- **Rows 9–12:** a total for each category, using `SUMIF` formulas over the expense rows.
- **Row 13:** the grand total, `=SUM(C2:C6)`.

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand Total** | **1,061.40** |

I couldn't get Excel to recalculate a copy because the automation call was blocked here. So the totals above come from adding up the CSV separately in Python, not from the workbook. I read every formula back from the saved file: each one covers rows 2–6, and the three category totals add up to the grand total. Excel will work out the values when you open the file.

The totals are live formulas, so if you edit an amount in rows 2–6 they update. If you add a new expense row, the formula ranges won't grow to include it. The easiest fix is to rerun the build script, which is in my scratch folder.
