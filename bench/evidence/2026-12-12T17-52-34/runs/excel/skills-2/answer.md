I've created `budget.xlsx` from `expenses.csv`. It has one sheet, **Budget**:

- **Columns A–C:** all 5 expense rows (Category, Item, Amount), with a bold header row that stays visible when you scroll.
- **Columns E–F:** the totals:

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

The totals are formulas (`SUMIF` for each category, `SUM` for the grand total), so they update if you edit an amount.

I read the saved file back and confirmed the rows and formulas. I also added up the CSV separately in Python, and the results are the figures in the table above. I couldn't check what the formulas show inside the spreadsheet, because there's no Excel or LibreOffice on this machine to calculate them. The file is set to recalculate when it opens.

I put the totals beside the rows rather than underneath, so the expense list stays a clean table you can sort and filter.
