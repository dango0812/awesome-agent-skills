I've created `budget.xlsx` with one sheet, **Budget**:

- **Rows (A1:C6):** all 5 expenses from `expenses.csv` (Category, Item, Amount), with a frozen header row and a filter.
- **Category totals (E1:F4):** a `SUMIFS` formula for each category, so the totals update if you change an amount.
- **Grand total (E5:F5):** `=SUM(C2:C6)`.

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

**Checks:** I reopened the saved file and confirmed it has one sheet holding all 5 rows, and that every formula covers rows 2–6. I also added up the CSV separately in Python, which gave the totals above.

**Not checked:** I couldn't recalculate the file in Excel because that step was blocked here. The formulas have no saved results yet, and Excel will calculate them when you open the file. They're simple formulas, so I don't expect any errors.

**Choices I made:**
- The category totals sit to the right of the rows, not below them, so filtering the rows can't hide the totals.
- Categories are listed in the order they first appear in the CSV.
- Amounts show two decimals.

If you add rows to the sheet later, you'll need to extend the formula ranges to include them.
