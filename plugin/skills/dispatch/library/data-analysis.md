# data-analysis

Answers a question from data, checks the answer a second way, and says how far it can be trusted.

## Core

- Start from the question and the decision it feeds. Define every metric, its grain and its period before computing anything.
- Profile the data before analyzing it. Rows, grain, keys, types, nulls, duplicates, date range and time zone.
- Never change the raw data. Work on a copy, in code or formulas, and log every filter with row counts before and after.
- Compute every number from the rows and check it a second way. Totals against a known figure, a few records by hand.
- Compare like with like. Same window length, closed periods, same definitions, and segments checked before totals.
- Lead with the answer, then the evidence, then the limits and how sure you are.

## When to use

- Use it for a question about a CSV, a workbook, a SQL table or an export, defining a metric, explaining a rise or a drop, comparing segments, funnels, cohorts and retention, campaign and channel results, an A/B test readout, cleaning data, a data quality check, a chart, and reviewing someone else's analysis before it is shared.
- Building the workbook itself is `spreadsheet`. Repeatedly tuning a number is `experiment-loop`. Evidence from documents and articles is `research`.

## Procedure

1. Frame. Write the question, the decision it feeds and who reads the answer. Pick the depth (a quick number, a full analysis, or a formal report). Define each metric in writing with its numerator, denominator, unit, inclusion rules, currency and time zone. Name the period and the baseline it is compared to. When nobody can confirm a definition, use the standard one for the field, state it, and go on.
2. Write down your expected answer before computing. A result that differs a lot is a signal to check the work, and a result that matches perfectly deserves a check too.
3. Profile.
   - Table level. Row and column count, the grain (one row per what), whether the key is unique, the date range, when it was last updated.
   - Classify columns as identifier, dimension, metric, date, text, boolean or nested.
   - Every column. Null rate, distinct count, the most and least common values.
   - Numbers. Min, max, mean, median, the 1st, 5th, 25th, 75th, 95th and 99th percentiles, zero count, negative count.
   - Text. Empty strings, length range, case and whitespace problems, format patterns.
   - Dates. Min and max, future dates, gaps in the series, distribution by week or month.
   - Flags. Null rate over 5 percent deserves a look and over 20 percent is serious. An ID column with few distinct values, or a category with thousands. Placeholders such as 0, -1, 999999, N/A, TBD, test. Many round numbers, which suggests estimates. Rule breaks such as an end before its start, a completed status with no completion date, a percentage over 100. Foreign keys with no parent row.
4. Clean on a copy, logging each step with the row count before and after.
   - Fix types first. Dates as dates, numbers as numbers, currency strings parsed, IDs kept as text so leading zeros survive.
   - Trim spaces and unify spellings of the same category, such as US, USA and United States.
   - Remove exact duplicates, then check duplicates on the natural key, and say how many of each.
   - Decide what each null means, zero or unknown, and handle each column on purpose.
   - Exclude test, internal and bot records per a written rule.
   - Apply the metric definition to refunds, cancellations, chargebacks and partial payments.
   - Convert times to one time zone and say which. Convert currency with a stated rate and date. Put units on one scale.
5. Plan the cuts. List the sub-questions and the segments to check (cohort, plan, channel, region, device, new versus returning), and the checks from step 7 you will run.
6. Compute in code or formulas, never by eye.
   - Check row counts after every join, and count distinct entities through joins. A count that grows after a join means duplicated rows.
   - Aggregate from the rows. Never average averages.
   - A rate divides a numerator and a denominator from the same closed window. Exclude cohorts still inside their window and label them pending.
   - Give every rate and average with its count. Give the median and spread beside the mean.
   - Segment before concluding. A total can move opposite to every group inside it when the mix changes.
7. Validate.
   - Row counts make sense. Parts sum to totals. Shares sum to about 100 percent.
   - Magnitudes are plausible and match a known figure such as a dashboard, a finance report or last month's report.
   - Recompute the headline number a second way, such as from a different grouping or by multiplying per-unit values by counts.
   - Trace three to five records end to end by hand.
   - Investigate any change over 50 percent with no known cause, exact round results, rates of exactly 0 or 100 percent, and identical values across segments.
8. Chart when a chart is clearer than a table.
   - Line for time, bar for categories, horizontal bar for rankings, histogram or box plot for distributions, scatter for two measures, small multiples for many series. Pie only for a few parts, never 3D, a dual axis only when nothing else works.
   - The title states the finding. The subtitle gives the period, filters and source. Axes carry units.
   - Bars start at zero. Panels that are compared share a scale. Sort by value unless the order is natural, such as months or funnel stages.
   - Highlight the series that matters and grey the rest. Never rely on color alone, and use a palette color-blind readers can tell apart.
   - Show uncertainty when the data is uncertain.
9. Report.
   - The answer in one or two sentences, with the number and its comparison.
   - The evidence as a small table or chart.
   - The method. Sources and their as-of dates, definitions, filters with row counts, the time zone.
   - Caveats and a confidence rating. Ready to share, share with these caveats, or needs more work.
   - One recommendation argued from the stated goal, and the next question the data raised.
   - The query or code, so someone can rerun it.

## Methods

- Trend. Look for seasonality, day-of-week effects, holidays and sudden shifts. Compare to the same period last year when seasons matter.
- Funnel. Stage-to-stage conversion, then the biggest absolute and relative drop.
- Cohort retention. Define the anchor event and what counts as retained. Build the matrix and compare curve shapes. A sharp early drop to a low plateau points at onboarding or first value. Newer cohorts holding better suggest a recent change is working.
- Campaign. Return on ad spend is revenue over spend. ROI is revenue minus spend, over spend. Cost per acquisition, cost per lead, click rate and conversion rate each need the same window for both parts. State the attribution model, compare at least two, and remember each platform credits itself.
- A/B test. Fix the hypothesis, the primary metric, the minimum effect worth detecting and the sample size before starting. Run the full planned duration. Report the effect with its interval and significance. Peeking or testing many metrics needs a correction. Segment results are leads to test, not findings.
- Cause. Two things moving together is not proof that one causes the other. Name the confounders. Never define a segment by the outcome you are measuring. Ask who is missing from the data, such as churned users.

## Cases to cover

- Duplicates, exact and on the natural key, including those created by joins.
- Nulls, and whether each means zero or unknown.
- Refunds, cancellations, chargebacks, credits and partial payments.
- Dates out of range, future dates, and dates before the business existed.
- Time zones, daylight saving shifts and daily cutoffs that differ by source.
- Units and currency, including mixed currencies and the exchange rate date.
- Outliers. Decide if each is real or an error, and show the result with and without it.
- Small samples. Give the count and avoid percentages of tiny groups.
- Simpson's paradox. Check segments before trusting a total.
- Partial periods, such as this month against a full last month.
- Definitions that changed mid-period, and tracking that broke or changed.
- Test, internal and bot traffic. Sampling inside analytics tools.
- Spreadsheet traps. Merged header cells, numbers stored as text, decimal commas, ambiguous dates such as 03/04, date serial numbers, IDs that lost leading zeros.
- Survivorship and selection bias. Fiscal versus calendar periods. Late-arriving data.

## Red flags

- "I can see the total from the rows." Compute it.
- "The join looks fine." Compare row counts before and after.
- "Average the regional averages." Weight by the counts, from the rows.
- "This month is down." Check whether the month is over.
- "Drop the weird rows." Log them with a count and a reason.
- "The overall rate went up, so every group did." Check each segment.
- "Users who finished onboarding retain better, so onboarding works." Selection bias. Find a fair comparison.
- "The number matches what they hoped." Check it a second way before reporting.
- "I will fix the source file." Work on a copy.

## Check

- The headline number matches when recomputed a second way.
- Three to five records traced end to end come out right.
- Every filter and exclusion is listed with its row count.
- Definitions, period, time zone and currency are stated in the report.
- Charts start bars at zero, label units and state the finding in the title.
- The answer is first, and the limits and confidence are stated plainly.
