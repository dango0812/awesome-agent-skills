I've built `budget.xlsx` from `expenses.csv`. It has one sheet called "Budget":

- **Rows 1–6:** the 5 expense rows as they appear in the CSV (category, item, amount).
- **Rows 8–11:** a total for each category, in the order the categories first appear:
  - Office: 162.50
  - Travel: 399.90
  - Software: 499.00
- **Row 12:** a grand total of 1,061.40.

The totals are live Excel formulas (`SUMIF` and `SUM`), so they update if you edit the amounts above them.

I checked that the sheet holds all 5 rows and that each formula points at the right cells. I worked out the totals above separately from the CSV. I couldn't open the file in a spreadsheet app because none is installed here, so the formulas haven't been calculated in a real one yet. Excel calculates them when the file opens.

Amounts are shown with two decimal places and no currency symbol, because the CSV doesn't name a currency.
