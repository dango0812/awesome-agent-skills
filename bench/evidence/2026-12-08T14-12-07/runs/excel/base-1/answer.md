I've created `budget.xlsx` from `expenses.csv`. I checked what was written to the file, but I didn't open it in Excel to see the totals calculated.

It has one sheet, "Budget":

- **Rows 1–6:** the 5 expenses (Category, Item, Amount), with a header row.
- **Rows 8–11:** a total for each category. These are SUMIF formulas, so they update if you edit the amounts above.
- **Row 12:** the grand total, a SUM over all the amounts.

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand Total** | **1,061.40** |

The file doesn't store the calculated results, only the formulas. Excel and LibreOffice work them out when the file opens, but a viewer that doesn't calculate (some file previews) will show those cells blank.

To build the file I installed the `openpyxl` Python package. The build script is in the session scratchpad, not in your folder.
