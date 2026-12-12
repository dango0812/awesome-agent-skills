I created `budget.xlsx` from `expenses.csv`. It has one sheet, **Budget**, with the 5 expense rows, a total for each of the 3 categories and a grand total.

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

- **Layout:** the rows and headers (Category, Item, Amount) come first. A blank row follows, then the category totals in the order they appear in the CSV, then the grand total.
- **Formulas:** the totals are live formulas, so if you edit an amount in the sheet the totals update. Each category total adds up the amounts for its category, and the grand total adds up all the rows. If you add a new row, though, you'll need to widen the formula ranges.
- **Formatting:** amounts show two decimal places and the header row stays in place when you scroll.

I reopened the saved file to confirm it holds the expected rows and formulas. I couldn't open it in Excel to recalculate here because the permission settings blocked it. The totals above are worked out by hand from the CSV, and the three category totals add up to the grand total.
