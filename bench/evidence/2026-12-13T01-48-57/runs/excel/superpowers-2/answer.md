I created `budget.xlsx` in the project folder. It has one sheet, called **Budget**:

- **Rows 1–6:** the 5 expenses from `expenses.csv` (Category, Item, Amount), with a bold header.
- **Category totals:**
  - Office: 162.50
  - Travel: 399.90
  - Software: 499.00
- **Grand total:** 1,061.40

The totals are formulas, so they update if you change an amount in the sheet. Excel works them out when you open the file. I checked that the file contains the right rows and formulas, but I didn't open it in Excel; the numbers above are what those formulas should give for this data. If you add a new expense row below the existing ones, the formula ranges won't grow to include it. You'd need to widen the ranges or insert the row inside the existing data block.

The script that builds the file is in my temporary folder, not in your project, so tell me if you want a copy to run again later.
