# data-analysis

Answers a question from data and checks the answer before sharing it.

## Core

- Start from the question and the decision it feeds. Agree on what the metric means before computing it.
- Look at the data before analyzing it. Rows, columns, types, missing values, duplicates, date range.
- Never change the raw data. Work on a copy and keep the steps repeatable.
- Check the result before sharing. Totals against a known number, a few rows by hand.
- Lead with the answer, then the evidence, then the limits.

## Understand the data

- What one row stands for. A common mistake is counting rows that are not the thing you mean.
- Where each column comes from, and its unit, currency and time zone.
- How much is missing, and whether missing means zero or unknown.
- Outliers. A real value or an entry error? Decide and say what you did.

## Clean

- Fix types first. Dates as dates, numbers as numbers.
- Trim spaces and unify spellings of the same category.
- Remove exact duplicates, and say how many.
- Record every filter and exclusion with the row count before and after.

## Analyze

- Compare like with like. The same period length, the same population.
- Give rates and averages with their counts. A percentage of a small number misleads.
- An average hides the spread. Look at the median and the range as well.
- Segment before concluding. A total can move the opposite way from every group in it.
- Two things moving together is not one causing the other. Say what else could explain it.
- A join can multiply rows. Check the row count after each one.

## Charts

- Pick the chart for the comparison. Bars for categories, a line for time, a scatter for two measures.
- Title the chart with the finding. Label axes and units.
- Bars start at zero. No 3D, and no dual axis unless nothing else works.
- Highlight the series that matters.

## Check and report

- Recompute the headline number a second way.
- Does it pass a sanity test against what the business already knows?
- State the period, the source, the definitions, what was excluded and how sure you are.
- Give the next question the data raised.
- For a workbook, follow the `spreadsheet` card.
