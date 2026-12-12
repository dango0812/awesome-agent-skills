I've built `budget.xlsx`. It has one sheet, called **Budget**.

- **Columns A–C:** the 5 rows from `expenses.csv` (category, item, amount). The header row is bold and frozen, and the table has a filter.
- **Columns E–F:** a total for each category, using `=SUMIFS($C$2:$C$6,$A$2:$A$6,E2)`. Below them, a **Grand total** row uses `=SUM($C$2:$C$6)`.

Totals are formulas, so changing an amount updates them. I read every formula back and each range covers rows 2–6. Excel and LibreOffice aren't installed here, so the totals haven't been calculated in a spreadsheet app yet. Worked out by hand, they should show:

| Category | Total |
|---|---|
| Office | 162.50 |
| Travel | 399.90 |
| Software | 499.00 |
| **Grand total** | **1,061.40** |

If you add rows to the CSV, rerun the build script rather than editing the sheet; it sizes the formula ranges to the data. The script is `build.py` in this session's scratchpad. I installed `openpyxl` to the scratchpad only, not system-wide.
