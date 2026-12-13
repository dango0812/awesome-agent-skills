I've built all three files in the project folder. The numbers in your notes match the CSV: the 12 rows add up to exactly $3.6M in revenue, and West had the biggest jump in revenue from October to December. I couldn't open the files in Word, Excel or PowerPoint here (no LibreOffice, and permission to drive Office directly was denied), so how they look on screen hasn't been checked.

**Headline numbers** (calculated from `q4.csv`)
- **Revenue:** $3.60M. Cost: $2.23M. Gross margin: $1.37M (38.1%).
- **By region:** East $1,000k, North $950k, West $930k, South $720k.
- **Growth from October to December:** West +25%, South +18%, North +11%, East +8%.

**`q4.xlsx`**
- The **Data** sheet has all 12 rows, plus a margin and margin % for each row, with a frozen header row and filters.
- The **By Region** sheet gives revenue, cost, margin, margin % and share of revenue for each region, with a Total row and a column chart of revenue against cost.
- The region totals are live formulas that point at the Data sheet, so changing a row updates them. When I read the file back they were all present and the chart was there.

**`q4-memo.docx`**
- It's addressed to the Board from "Management". Change that if it should come from a named person.
- It opens with the decision requested: $250,000 for the APAC launch, decided on 15 January.
- It then has four headline bullets, a table by region, a paragraph on the ask and the next steps.
- I expect it to fit on one page given how short it is, but I haven't confirmed that.

**`q4-board.pptx`**: six widescreen slides, each with speaker notes giving a time budget that adds up to about 10 minutes.
1. Title slide
2. Headline numbers: revenue, +12% on Q3, margin and margin rate
3. Revenue against cost by region (chart)
4. Monthly trend by region, with West and South highlighted: "West grew fastest; South is still below plan"
5. The ask: $250,000, which is about 18% of Q4 gross margin
6. Decision and next steps

**Worth checking before it goes out:**
- **Taken from your notes, not checked:** the "+12% on Q3" figure and "South is below plan" both come from `notes.md`. The CSV has no Q3 or plan figures to check them against, so I used them as written.
- **Things I added:**
  - The "about 18% of Q4 gross margin" comparison.
  - The line "Q1: begin launch on approval; progress report at the next board meeting" on the next-steps slide and in the memo. Cut it if that isn't the plan.
- **Spreadsheet in previews:** the spreadsheet only calculates when it's opened in Excel. An email or file-browser preview may show the totals and the chart as blank until someone opens it properly.

The build script is `scratchpad/build.py` if you want to change anything and rebuild.
