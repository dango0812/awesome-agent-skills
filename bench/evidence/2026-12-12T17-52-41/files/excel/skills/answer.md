I've created `budget.xlsx` in the project folder. It has one sheet, named "Budget", with the expense rows, a total for each category and a grand total. Excel recalculated a copy and returned these values with no errors:

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

- **Rows (A1:C6):** the 5 entries from `expenses.csv` with a Category / Item / Amount header. The amounts are formatted to 2 decimals, and the header row is frozen with a filter on it.
- **Category totals (rows 8–11):** each total is a formula that adds up the matching rows, so it updates if you change an amount.
- **Grand total (row 12):** a formula that adds up all the amounts. It matches the sum of the category totals.

- **Currency:** the CSV doesn't give one, so the amounts are plain numbers.
- **New categories:** these won't be picked up automatically. If you add rows with a new category, you'll need to add a line for it in the totals section. The grand total and category formulas also cover only rows 2–6, so rows added below the data won't be counted unless you insert them inside that range.

The script that builds the file is in my scratchpad folder, outside the project. An Excel window was already open before I started, and I didn't touch it.
