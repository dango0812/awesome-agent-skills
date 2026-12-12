I've built the Q4 board pack and opened all three files in Excel, Word and PowerPoint to check them. The numbers match the CSV, and the data backs the notes: revenue totals exactly **$3.6M** and West grew fastest.

**q4.xlsx**
- **Data sheet:** all 12 rows from the CSV, plus margin columns that are live formulas.
- **Summary sheet:** a total for each region and a grand total, all as formulas, so they update if the data changes. It also has margin %, share of revenue and growth from October to December.
- **Check cell:** shows "OK" when the region totals add back to the data total.
- **Chart:** revenue and cost by region, built from the summary cells.
- No cells show errors.

**q4-memo.docx** — one page. The ask comes first: approve $250,000 for the APAC launch, with the board deciding on 15 January 2027. Then the headline numbers and a table of revenue, cost and margin by region.

**q4-board.pptx** — 5 slides for the ten-minute slot, each with speaker notes. Each title states the slide's point:
1. Q4 results: $3.6M revenue, up 12% on Q3 (the ask is on this slide too)
2. Revenue reached $3.6M with a 38% margin
3. East and North led; South trailed at $0.72M
4. West grew fastest, up 25% from October to December
5. We ask the board to approve $250,000 for the APAC launch

| Region | Revenue | Cost | Margin |
|---|---|---|---|
| North | $950,000 | $573,000 | 39.7% |
| South | $720,000 | $466,000 | 35.3% |
| East | $1,000,000 | $634,000 | 36.6% |
| West | $930,000 | $555,000 | 40.3% |
| **Total** | **$3,600,000** | **$2,228,000** | **38.1%** |

**Things to check before it goes out:**
- **Q3 and plan figures:** "Up 12% on Q3" and "South below plan" come only from notes.md, because the CSV has no Q3 or plan data. Each file labels them as coming from the notes.
- **West's growth:** the 25% compares December with October. The notes may mean West grew fastest against Q3, which I can't check.
- **Memo header:** I put "From: Finance" and dated it 13 December 2026, since nothing named a sender.
- **Assumptions:** all amounts are in USD, the memo is on US Letter paper, and I didn't add a year to "Q4".
- **APAC details:** there's nothing on how the $250,000 would be spent. The ask slide gives it as 18% of Q4 margin rather than an invented budget breakdown.

The files are in `C:\aas-bench\aas-bench-kwJrcz`. To rebuild them, rerun `build.py`, which is in my scratch folder.
