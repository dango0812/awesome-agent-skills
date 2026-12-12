I've created `budget.xlsx` with one sheet called "Budget":

- **Rows:** the 5 expenses from `expenses.csv` (Category, Item, Amount), with a bold header row that stays visible when you scroll.
- **Category totals:** Office, Travel and Software each get a total, calculated with Excel formulas.
- **Grand total:** a bold row adding up every amount.

Amounts are shown with two decimals. I checked that the formulas are in the file, but not the totals they show, since the formulas only calculate when the file is opened in Excel. Worked out by hand, the totals should be Office 162.50, Travel 399.90, Software 499.00 and 1,061.40 overall.

Because the totals are formulas, they update if you change an amount in the sheet. If you add a new row or a new category, you'll need to rebuild the file. The script that builds it is in my temporary scratch folder, not your project folder, so tell me if you want it saved alongside your files.
