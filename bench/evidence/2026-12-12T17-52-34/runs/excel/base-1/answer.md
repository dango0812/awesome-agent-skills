I created `budget.xlsx` in the project folder. It has a single sheet called "Budget":

- **The 5 expense rows** (Category, Item, Amount) are at the top, with a bold header row that stays in place when you scroll.
- **Totals by category** are worked out with `SUMIF` formulas, so they update if you change an amount:
  - Office: 162.50
  - Travel: 399.90
  - Software: 499.00
- **Grand total** is a `SUM` of all the amounts: 1,061.40

The totals are formulas, so I checked them by adding up the CSV myself rather than having a spreadsheet program calculate them. Excel will calculate them when you open the file. Amounts are formatted with two decimal places.
