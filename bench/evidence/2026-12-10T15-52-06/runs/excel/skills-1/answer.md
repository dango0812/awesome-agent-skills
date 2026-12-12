I created `budget.xlsx` in the project folder. It has one sheet, `Budget`, with all 5 expense rows, a total for each category and a grand total.

| Rows | Contents |
|---|---|
| 1–6 | Header (Category, Item, Amount) and the 5 CSV rows. The header row stays visible when you scroll and has a filter. |
| 8–11 | **Category totals**, each using `=SUMIFS(...)` over the amount column: Office 162.50, Travel 399.90, Software 499.00 |
| 12 | **Grand total**: `=SUM($C$2:$C$6)` = 1,061.40 |

The totals are live formulas, not typed numbers, so they update if you edit an amount. Categories are listed in the order they first appear in the CSV.

**Checks:**
- I opened the saved file again: all 5 rows are there, and every formula covers rows 2–6, which is all the data and none of the total rows.
- I added up the CSV separately in Python. It gives the same per-category totals and the same 1,061.40.

**Not checked:** I couldn't confirm Excel is installed here because the system blocked that check. The file has never been opened in Excel, so the totals show their values once Excel calculates them when you open it.

The build script is in my scratch folder (`build_budget.py`) if you want to regenerate the file after the CSV changes.
