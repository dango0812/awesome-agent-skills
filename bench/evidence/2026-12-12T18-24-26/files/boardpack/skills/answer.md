I've built all three files in `C:\aas-bench\aas-bench-iPFBeA`, next to the inputs.

- **q4.xlsx** has two sheets:
  - **Data** holds all 12 rows from the CSV, plus a gross margin column and a margin % column.
  - **Region totals** has a total for each region and a company total, all live formulas that pull from the Data sheet. It also has a check row that shows 0 when the totals match the raw data, and a column chart of revenue and cost by region.
- **q4-memo.docx** is one page. It opens with the ask: approve USD 250,000 for the APAC launch, with the board deciding on 15 January 2027. Then it gives the headline numbers, a table by region, three takeaways and the next step.
- **q4-board.pptx** has six widescreen slides, each with speaker notes:
  1. The result and the ask
  2. Headline numbers
  3. Revenue and cost by region (chart)
  4. West grew fastest (line chart)
  5. South is still below plan
  6. The decision on 15 January 2027

  The charts are real PowerPoint charts, so you can edit the numbers.

**Headline numbers:** revenue $3.6M, cost $2.23M, gross margin $1.37M (38.1%). East is the largest region at $1.0M. West grew fastest, up 25% from October to December. South is the smallest region at $720K and has the lowest margin, 35.3%.

**Checks:**
- I recalculated the workbook in Excel: no error values, the total matches the CSV at $3,600,000, and the check row shows 0.
- I exported the memo and the slides through Word and PowerPoint and looked at every page and slide. Word counts the memo as one page, and no slide text runs outside its box.

**Things to know before this goes to the board:**
- **Two claims come only from notes.md:** "up 12% on Q3" and "South is still below plan". The CSV has no Q3 or plan figures, so I couldn't check them. The memo and slides say where they come from.
- **"West grew fastest" is measured within Q4,** from October to December, because that's all the data covers. It does match the notes.
- **The ask has only an amount and a date.** The notes give no breakdown of the $250K and no expected return, so I didn't make any up. If the board will want either, add them to slide 6 and the memo.
- **Assumptions:** I took all figures to be USD, since the ask is in USD, and I took the decision date to be 15 January 2027.
