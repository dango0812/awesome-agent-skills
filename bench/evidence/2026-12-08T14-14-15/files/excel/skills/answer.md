I've created `budget.xlsx` with one sheet, **Budget**:

- **Rows 1–6:** the 5 expenses from `expenses.csv` (Category, Item, Amount). The header is bold and frozen, with a filter on it.
- **Rows 8–11:** a total for each category, using `SUMIFS` over the expense rows.
- **Row 12:** the grand total, `=SUM(C2:C6)`.

The totals are formulas, so if you change an amount they update.

I read every formula back and its range covers rows 2–6. There's no Excel or LibreOffice on this machine, so I couldn't recalculate the file to confirm the computed values. Worked out by hand from the CSV, the totals should be:

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

If you add expense rows later, the formula ranges won't include them. Re-running the build script will regenerate the file with the right ranges.
