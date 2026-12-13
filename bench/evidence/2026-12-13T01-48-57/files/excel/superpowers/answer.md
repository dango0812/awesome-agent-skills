I've created `budget.xlsx` from `expenses.csv`. It has one sheet, "Budget":

- **Columns A–C:** the 5 expense rows (Category, Item, Amount).
- **Columns E–F:** a total for each category, then a bold grand total at the bottom.

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand Total** | **1,061.40** |

The totals are Excel formulas (`SUMIF` for each category, `SUM` for the grand total), so they update when you edit an amount. Nothing here can calculate formulas, so the numbers above are my own sums of the CSV. I didn't see them calculated in Excel. I did read the file back and confirmed the rows and formulas are in the right cells.

If you add rows, the formulas only cover rows 2–6, and a new category won't get its own total line. To pick up new data, re-run the build script: `build_budget.py` in my scratchpad folder.
