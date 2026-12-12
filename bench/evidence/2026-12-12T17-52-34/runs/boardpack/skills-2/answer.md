I've made all three files in `C:\aas-bench\aas-bench-iNLDaI`. I recalculated or rendered each one in Excel, Word and PowerPoint, and every number matches the CSV.

**Headline numbers:** Q4 revenue is 3,600,000 USD (matches the notes), cost is 2,228,000 USD, and margin is 1,372,000 USD (38.1%). The 250,000 USD APAC request equals 18% of Q4 margin.

- **`q4.xlsx`**
  - The **Data** sheet holds all 12 CSV rows, with margin and margin % formulas added.
  - The **By region** sheet has a total per region using formulas that read from the Data sheet, plus a grand total row and a column chart of revenue, cost and margin by region.
  - A check cell confirms the region totals add up to the data total; it shows 0.
  - After a full recalculation in Excel there are no error cells.
- **`q4-memo.docx`**: one A4 page, confirmed in Word. It opens with the ask and the January 15 decision, then four headline bullets, a region table with totals, and the decision requested.
- **`q4-board.pptx`**: 6 widescreen slides, about 1.5 minutes each:
  1. The ask
  2. Headline numbers
  3. Revenue and cost by region (chart)
  4. West's monthly growth (chart)
  5. South below plan (table)
  6. The decision

  Each slide title states its point. Charts are native PowerPoint charts, so the numbers stay editable. Every slide has speaker notes. In the rendered slides nothing overflows or runs off the edge.

**Things to know before it goes to the board:**
- **Up 12% on Q3** and **South is still below plan** come only from `notes.md`. The CSV has no Q3 or plan figures, so the slides and memo credit both to management notes. Add the Q3 and plan figures if the board is likely to ask.
- **West grew fastest:** I backed this with the data. West's December revenue was 25% above October, the highest of the four regions. It also had the best margin, at 40.3%.
- **No sender, owner or use-of-funds breakdown:** the notes don't give these, so I didn't invent them. The memo has no "From" line, and the ask slide shows only the amount, its share of margin and the decision date. Add these before sending.
- **No year:** the notes don't give one, so the titles say "Q4" and "January 15". The memo is dated 13 December 2026.

The build and check scripts are in the session's scratchpad, so the pack can be rebuilt if the CSV changes.
