I've built `budget.xlsx` next to `expenses.csv`. It has one sheet, **Budget**:

- **Rows (A1:C6):** all 5 expense rows with Category, Item and Amount. The header row is frozen and has a filter.
- **Total per category (E1:F4):** each category's total is a live `SUMIFS` formula over the rows, so it updates if you edit an amount.
  - Office: 162.50
  - Travel: 399.90
  - Software: 499.00
- **Grand total (F5):** 1,061.40, from `=SUM(C2:C6)`.

I checked the file by reading it back. It has 5 rows and 3 categories, and every formula covers rows 2 to 6. I added up the totals again directly from the CSV, and they match these figures. The category totals also add up to the grand total.

Excel couldn't be run here to calculate the formulas, so the file has no saved results yet. Excel calculates them when you open the file. Some other viewers, such as file previewers or pandas, may show those cells as blank until the file has been opened and saved in Excel once.

I made a few choices of my own:
- **Layout:** the totals sit to the right of the rows rather than underneath, so sorting or filtering the rows won't mix the totals in.
- **Order:** categories are listed in the order they first appear in the CSV.
- **Currency:** the CSV doesn't name one, so amounts are shown as plain numbers with 2 decimals and no currency symbol.
