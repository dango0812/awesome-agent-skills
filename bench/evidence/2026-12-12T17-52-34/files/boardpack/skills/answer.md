I've made all three files next to the inputs, but I couldn't open them in Excel, Word or PowerPoint to check them. The sandbox blocked driving Office from a script. So the slides aren't rendered yet, and I haven't confirmed the memo fits on one page or that slide text fits its boxes. Text length makes both very likely: the memo is about 200 words and the longest slide title is under 50 characters. Please flip through the deck once before the meeting.

**The headline numbers** (revenue matches the $3.6M in notes.md):

| Region | Revenue | Cost | Margin | Oct→Dec growth |
|---|---|---|---|---|
| North | 950,000 | 573,000 | 39.7% | +11% |
| South | 720,000 | 466,000 | 35.3% | +18% |
| East | 1,000,000 | 634,000 | 36.6% | +8% |
| West | 930,000 | 555,000 | 40.3% | +25% |
| **Total** | **3,600,000** | **2,228,000** | **38.1%** | **+15%** |

The $250,000 ask is about 18% of Q4 gross margin ($1.37M).

**What's in each file:**
- **`q4.xlsx`**: a Data sheet with all 12 rows, and a Summary sheet with the region totals, the grand total and a revenue-and-cost column chart. The totals are live formulas, not typed numbers. A check cell confirms the region totals add up to the raw rows.
- **`q4-memo.docx`**: leads with the ask and the 15 January decision, then four headline points, a region table and a line saying where the figures come from.
- **`q4-board.pptx`**: 5 slides with speaker notes timed to about 10 minutes:
  1. Title
  2. Headline numbers
  3. Revenue and cost by region (chart)
  4. West grew fastest (monthly trend chart)
  5. The decision

I read every file back from disk and checked each number against `q4.csv`. I also re-worked the spreadsheet formulas separately, and they all gave the right values.

**Things to know before it goes to the board:**
- **Not in the data:** "up 12% on Q3" and "South is still below plan" come only from notes.md. `q4.csv` has no Q3 figures and no plan figures, so the pack says so in a source line. Have South's plan number ready in case someone asks.
- **"Grew fastest":** I took this to mean December revenue against October within Q4, since that's the only growth the data can show. West is +25% on that measure, so it matches the notes.
- **Choices I made:**
  - The memo has no "From" line because I didn't know who it's from.
  - I assumed the decision date is 15 January 2027.
  - The memo is on A4 paper.
- **Excel previews:** the totals calculate when the file opens in Excel. A file preview or an email attachment preview may show those cells blank until it has been opened and saved once in Excel.

Files are in `C:\aas-bench\aas-bench-FSpjBt`:
- q4.xlsx
- q4-memo.docx
- q4-board.pptx
