I've created `budget.xlsx` with one sheet, named "Budget":

- **Rows 1–6:** the 5 expenses from `expenses.csv`, under Category, Item and Amount headers.
- **Rows 8–11:** a total for each category, calculated with `SUMIF` formulas over the expense rows, so they update if you change an amount.
- **Row 12:** the grand total, `=SUM(C2:C6)`.

I read the file back and every formula points at the right cells. I didn't open it in Excel, so I haven't seen the computed values. Worked out by hand from the CSV, they should be:

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand Total** | **1,061.40** |

The formulas only cover rows 2–6. If you add a new expense below row 6, the totals won't include it unless you widen those ranges.
