I've built `budget.xlsx` from `expenses.csv`. It has one sheet, named **Budget**:

- **Rows 1–6:** the 5 expense rows (Category, Item, Amount), the same as in the CSV.
- **Rows 8–11:** a total for each category, using live formulas over the expense rows, so they update if you change an amount.
- **Row 12:** the grand total, `=SUM(C2:C6)`, in bold with a line above it.

When Excel calculates the file, the totals should be:

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

I couldn't get Excel itself to calculate the file because opening it from here was blocked, so I haven't seen these numbers in the workbook. Instead I read the saved file back and checked that every formula covers all 5 expense rows. Then I added up the CSV separately to get the totals above. The three category totals add up to the grand total. Excel will calculate the values when you open the file.

I made two choices the request didn't cover. The CSV has no currency, so amounts are shown as plain numbers with two decimals. The categories are listed in the order they first appear in the CSV.
