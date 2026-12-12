I've created `budget.xlsx` next to `expenses.csv`. It has one sheet, "Budget", with three parts:

- **Rows (2–6):** the 5 expenses from the CSV, with category, item and amount.
- **Totals by category (9–11):** a `SUMIF` formula for each category, so the totals update if you change an amount.
- **Grand total (row 13):** `=SUM(C2:C6)`.

I checked the formulas by reading the file back. I didn't open it in Excel, so these are the values the totals should show once Excel calculates them, worked out from the CSV:

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

The header and total rows are bold, amounts use a `#,##0.00` number format, and the header row is frozen. If you add expense rows later, you'll need to widen the formula ranges (they cover rows 2–6) or re-run the build script.
