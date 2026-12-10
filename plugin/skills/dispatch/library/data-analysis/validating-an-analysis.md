# Validating an analysis before it is shared

A review procedure for your own or someone else's analysis that checks the question, the data, the arithmetic, the charts and the conclusions, and ends with a clear verdict.

Keywords: validate analysis, analysis review, qa analysis, sanity check, double check numbers, spot check, cross-validation, join explosion, survivorship bias, simpson's paradox, denominator, average of averages, incomplete period, selection bias, reproducibility, confidence rating, 분석 검증, 분석 검토, 숫자 검증, 교차 검증, 생존 편향, 심슨의 역설, 선택 편향, 재현성

## When to open this

Open it before any analysis goes to a stakeholder, before a high-stakes meeting, when asked to review someone's query, notebook, workbook or deck, and when a result seems too good, too clean or too surprising. Pass the work to `verify-work` too when it is part of a larger deliverable.

The thing under review can be a report, a notebook, a workbook, SQL and its results, a chart and its data, or a written description of method and findings.

## Procedure

1. Review the method and assumptions.
   - Question. Does the analysis answer the question that was asked? Could the question be read another way?
   - Data. Right tables or files, right time range, an as-of date stated?
   - Population. Who is in and who is out? Any unintended exclusions?
   - Metrics. Defined exactly, the same way the stakeholders define them?
   - Comparison. Same period lengths, comparable cohorts, comparable contexts?
2. Run the pre-delivery checklist below.
3. Go through the pitfall catalog below one item at a time.
4. Recompute key numbers yourself. Subtotals add up to totals, shares add to about 100 percent, period comparisons use the right base, filters apply the same way to every metric.
5. Review the charts (section below).
6. Read the narrative. Each conclusion follows from the evidence shown, other explanations are acknowledged, uncertainty is stated, and the confidence of the wording matches the strength of the evidence.
7. Write specific improvements. Analyses that would strengthen the conclusion, caveats to add, better framings, context a stakeholder will ask for.
8. Give the verdict (scale below) and fix, then re-validate if the verdict is not "ready".

When reviewing your own work, have a fresh agent or a colleague read it cold where possible. You read what you meant, not what you wrote.

## Pre-delivery checklist

Data quality
- [ ] Sources confirmed as the right ones for this question.
- [ ] Data fresh enough, with the as-of date written down.
- [ ] No unexpected gaps in time or missing segments.
- [ ] Null rates checked in key columns and handled on purpose.
- [ ] No double counting from bad joins or duplicate source rows.
- [ ] Every filter checked, no unintended exclusions.

Calculations
- [ ] Every non-aggregated column is grouped, and the aggregation level matches the grain of the question.
- [ ] Each rate uses the right denominator, and no denominator can be zero.
- [ ] Compared periods have the same length; partial periods are excluded or labeled.
- [ ] Join types are right (inner versus left) and no many-to-many join inflated counts.
- [ ] Metric definitions match the stakeholders' definitions, and any difference is stated.
- [ ] Parts add up to the whole, or the reason they do not (overlap) is stated.

Reasonableness
- [ ] Magnitudes plausible. No negative revenue, percentages within 0 to 100.
- [ ] No unexplained jumps or drops in time series.
- [ ] Key numbers match another known source (dashboard, finance report, earlier analysis).
- [ ] Order of magnitude right for totals, user counts, revenue.
- [ ] Edge cases behave. Empty segments, zero-activity periods, brand new entities.

Presentation
- [ ] Bar charts start at zero, axes labeled with units, scales consistent across panels.
- [ ] Sensible precision, consistent currency and percent formats, thousands separators.
- [ ] Titles state the finding and the date range.
- [ ] Limitations and assumptions written out.
- [ ] Someone else could rerun it from what is provided.

## Pitfall catalog

| Pitfall | What goes wrong | How to detect | How to prevent |
|---|---|---|---|
| Join explosion | a many-to-many or one-to-many join multiplies rows and sums | compare entity counts and sums before and after the join | `COUNT(DISTINCT key)`; aggregate the many side first |
| Survivorship bias | only entities that still exist are analyzed | ask who is not in the table (churned users, deleted accounts, failed companies) | include the full starting population |
| Incomplete period | a partial month or week is compared with a full one | check the last date in each period | use complete periods, or the same number of days in each |
| Denominator shift | the definition of the base changed between periods | compare the denominator counts and definitions over time | one definition for all periods; note any change |
| Average of averages | group averages averaged with equal weight | look for AVG over a pre-aggregated column | compute from the rows, or weight by counts |
| Time zone mismatch | sources cut days at different times | compare daily totals across sources around midnight | convert all to one zone (UTC unless the business day matters) and name it |
| Selection bias | segments defined by the outcome measured | ask whether segment membership happens after or because of the outcome | define segments by attributes known before the outcome |
| Simpson's paradox | a total moves opposite to every segment because the mix changed | compare the total trend with each segment's trend | report segment results next to the total |
| Correlation as cause | moving together presented as one causing the other | look for causal verbs (drives, causes, leads to) | name confounders; use an experiment or a causal method |
| Small samples | a few rows produce large swings | look at the counts behind every rate | show counts; avoid percentages of tiny groups |
| Outliers driving averages | one huge value moves the mean | compare mean and median | report the median; show with and without |
| Multiple testing | many cuts tried, the significant one reported | ask how many comparisons were looked at | correct for it, or report the count of tests |
| Look-ahead bias | information from after the event used to explain it | check the timestamp of every input | only use data available at decision time |
| Cherry-picked range | start and end dates chosen to tell a story | try other reasonable windows | justify the window, show a longer one |

The average of averages, worked. Group A has 100 users averaging 50, group B has 10 users averaging 200. The naive average is 125. The true average is (100 times 50 plus 10 times 200) divided by 110, which is 63.64.

## Sanity checks for key numbers

| Number type | Check |
|---|---|
| User counts | match known daily or monthly active user figures |
| Revenue | right order of magnitude against known annual revenue |
| Conversion rates | between 0 and 100 percent, close to the dashboard figure |
| Growth rates | is over 50 percent month over month realistic, or a data issue? |
| Averages | sensible given the distribution |
| Shares | segments add to about 100 percent |

Ways to check a number a second way.
1. Compute the same metric by two different routes (a different grouping, a different table).
2. Trace three to five specific entities by hand from raw rows to the final number.
3. Compare with a published dashboard, a finance report or a prior analysis.
4. Reverse it. Does revenue per user times users come back to total revenue?
5. Shrink it. Filter to one day, one user or one category and check the tiny result makes sense.

Investigate before sharing
- Any change over 50 percent period over period without a known cause.
- Exact round numbers in counts or sums (a filter or a default value is often behind them).
- Rates of exactly 0 or 100 percent (often incomplete data).
- Results that confirm the hypothesis perfectly. Real data is messier.
- Identical values across periods or segments (a dimension is being ignored).

## Chart review

- Bar axes start at zero. A bar from 95 to 100 makes a 5 percent gap look huge.
- Panels being compared share a scale.
- The title describes what is actually shown.
- Nothing misleads a quick reader. No truncated axes without a mark, no uneven intervals, no 3D.
- Colors do not carry meaning alone.

Details on chart choice are in [charts-and-visualization.md](charts-and-visualization.md).

## Verdict

- Ready to share. Method sound, calculations verified, caveats noted. Minor suggestions only.
- Share with caveats. Largely correct, but specific limits must travel with it. List each caveat.
- Needs revision. Errors, method problems or missing analyses. List the changes in priority order.

## Validation report template

```markdown
## Validation report: [analysis name]

### Overall: [Ready to share | Share with caveats | Needs revision]

### Method
[Findings on question framing, data selection, population, definitions, comparisons]

### Issues
1. High. [Issue and its effect on the conclusion]
2. Medium. [...]

### Spot checks
- [Metric]: verified by [second route] / discrepancy of [x], cause [y]

### Charts
[Issues found, or none]

### Improvements
1. [Improvement and why it matters]

### Caveats stakeholders must hear
- [Caveat]
```

## Documentation that makes an analysis reproducible

Every analysis beyond a quick lookup should carry this.

```markdown
## Analysis: [title]

### Question
[The exact question answered]

### Data sources
- Table: [schema.table] (as of [date])
- File: [name] (from [where])

### Definitions
- [Metric]: [exact calculation]
- [Segment]: [exact membership rule]
- Period: [start] to [end], [time zone]

### Method
1. [Step]
2. [Step]

### Assumptions and limitations
- [Assumption and why it is reasonable]
- [Limitation and its possible effect]

### Findings
1. [Finding with its evidence]

### Queries and code
[Every query or script, commented]

### Caveats
- [What a reader must know before acting]
```

Header for reusable code.

```python
"""
Analysis: monthly cohort retention
Data: events, users (as of 2025-06-30)
Last validated: 2025-07-01, matched the retention dashboard within 2 percent

Assumptions:
    Active means at least one event in the calendar month.
    Internal accounts excluded (user_type != 'internal').
    UTC dates throughout.

Output:
    One row per cohort month, one column per month since signup, values are retention rates 0 to 100.
"""
```

Keep queries and code in version control or a shared place, note the snapshot date of the data, and when a recurring analysis is rerun on new data, record what changed and link the earlier version.

## Related

- [sql-writing-and-patterns.md](sql-writing-and-patterns.md) shares join fan-out and query checks. How to prove a query is right.
- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md) shares data quality. Fixing input problems found during review.
- [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md) shares multiple comparisons and significance. Checking statistical claims.
- [charts-and-visualization.md](charts-and-visualization.md) shares chart review. Chart choice and design rules.
- [answering-data-questions.md](answering-data-questions.md) shares write-up structure and confidence rating. How the reviewed work should be written up.
- [../experiment-loop/vet-the-number.md](../experiment-loop/vet-the-number.md) shares sanity check. Vetting a measured number before acting on it.
