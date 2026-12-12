I built `budget.xlsx` with one sheet, **Budget**. Excel recalculated it, and every total matches the CSV.

**What's on the sheet:**
- **A1:C6**: your 5 expense rows (Category, Item, Amount), copied as they are.
- **A9:C12**: a total for each category, using live `SUMIFS` formulas. Categories are listed in the order they first appear in the CSV:
  - Office: 162.50
  - Travel: 399.90
  - Software: 499.00
- **C13**: the grand total, 1,061.40, using `=SUM(C2:C6)`.

**Checks:**
- I added up the CSV separately and got the same three category totals and the same grand total.
- The category totals also add up to the grand total.
- The file has no error values, and no Excel process was left running.

**Choices I made:**
- The CSV doesn't name a currency, so amounts use a plain number format with 2 decimals.
- The grand total adds up the expense rows directly rather than the category totals. That way it won't count anything twice if you add a category row later.

The formula ranges only cover rows 2–6. If you add expenses, insert the rows inside that block so the totals pick them up.

The build script is in my scratchpad, not your project. I can copy it into the project if you want to rebuild the file from the CSV later.
