I've built `budget.xlsx`. It has one sheet, `Budget`, with:

- **Columns A–C:** the 5 expense rows from `expenses.csv` (Category, Item, Amount). The header row stays visible when you scroll and has a filter.
- **Columns E–F:** a total for each category, using `SUMIF` formulas that read the rows. Below them is a **Grand total** using `=SUM(C2:C6)`. Change an amount and the totals update.

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

**Checks:** Excel recalculated the file. Every total matches the same sums worked out straight from the CSV, and no cell shows an error. The saved file is the version Excel calculated, so the values show even in viewers that don't calculate formulas. No Excel process was left running.

**Choices I made:**
- The category totals sit beside the rows, so the filter only covers the expense rows.
- Categories are listed in the order they first appear in the CSV.
- Amounts show two decimals with no currency symbol, because the CSV doesn't say which currency.
