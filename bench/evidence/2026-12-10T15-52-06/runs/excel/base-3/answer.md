I created `budget.xlsx` from `expenses.csv`. It has one sheet, **Budget**:

- **Columns A–C:** all 5 expense rows (Category, Item, Amount).
- **Columns E–F:** a total for each category, then a bold grand total.

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

The totals are Excel formulas, so they recalculate when you change an amount in the sheet. I checked that the formulas are written correctly, but I didn't open the file in Excel. The figures above are worked out from the CSV.

Two limits to know about:
- If you add rows below row 6, the totals won't include them unless you widen the formula ranges.
- The category list is fixed, so a new category needs its own row in the totals.

The script that builds the file is in my scratchpad, not in your folder. If you'll update the CSV regularly, I can save it next to it so you can rebuild the workbook yourself.
