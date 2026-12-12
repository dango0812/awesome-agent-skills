I've created `budget.xlsx` in the project folder. It has one sheet, "Budget", with:

- **Rows 1–6:** the 5 expenses from `expenses.csv` (category, item, amount) under a header row.
- **Rows 8–11:** a total for each category, calculated with Excel formulas:
  - Office: 162.50
  - Travel: 399.90
  - Software: 499.00
- **Row 12:** the grand total, 1,061.40, also a formula.

Because the totals are formulas, they update if you change an amount in the sheet. If you add a new row, though, you'll need to widen the formula ranges and add a line for any new category.

The numbers above are my own sums of the CSV. The file stores formulas, not results, and Excel works them out when you open it; I didn't open it in Excel to check. I wrote the build script in a temporary scratch folder, so only `budget.xlsx` was added to the project.
