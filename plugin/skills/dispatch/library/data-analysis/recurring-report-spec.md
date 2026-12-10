# Recurring report specs and report packs

Turns a loose description of a recurring report into a written spec with formulas and sources, runs it, sanity-checks the numbers, delivers a summary plus a workbook, and saves the spec so the next run needs no questions.

Keywords: recurring report, report spec, report definition, kpi pack, report pack, weekly report, monthly report, scheduled report, management report, sales by location, labor percent, ar aging report, report template, saved report, workbook, 정기 보고서, 주간 보고서, 월간 보고서, 보고서 정의, 보고서 템플릿, KPI 팩, 경영 보고, 정기 리포트

## When to open this

- Someone says "every Monday I need these numbers", "build me a report on", "same report as last time", or "put together a KPI pack", even without the word report.
- A recurring pack should arrive on a schedule with context around it.

The snapshot that gives a pack its context is [business-pulse.md](business-pulse.md). Building the workbook itself is `spreadsheet`.

## Procedure

1. Look for a saved spec first, in the project's report definitions file and anything the user attached. If the request matches one ("run the weekly one", "the Monday numbers", "my sales report"), run it without asking anything. Re-interviewing someone about a report they already defined is the fastest way to lose them. If two specs could match, list them by name and ask which, in one short question.
2. Turn the description into a spec (format below). "Every Monday, sales by location against last year, receivables aging, labor percent" holds four decisions. Infer what the sentence gives you, such as metric, grouping and comparison.
3. Ask only what is truly ambiguous, in one batch. Two questions are worth asking almost every time. Which period each run covers (calendar month, trailing 30 days, month to date). And what a ratio is measured against, such as labor percent of revenue or of total cost. Getting these wrong produces a report that looks right and is quietly wrong. Headless, pick the common reading (prior calendar month, ratios against net revenue), write it in Notes and in the report.
4. Show the spec back once in a compact block and ask for one confirmation. Apply any correction and build. Do not re-confirm.
5. Pull every source in one batch. Failures become "n/a" with the source named. No connected source is a supported path. Ask for a CSV or XLSX export and build the same report from it.
6. Compute and sanity-check (checks below).
7. Deliver the summary first, then the workbook.
8. Save the spec with its creation date and cadence. If the usual location is read-only, write it to a definitions file in the user's working folder and say exactly where it went. A spec that silently failed to save is the same as never saving it.
9. If a cadence was asked for, confirm it in one line.

## Spec format

```
Report name:  [short, recognizable to the owner]
Cadence:      one-off | weekly | monthly | quarterly
Period:       [the window each run covers]
Comparison:   prior period | same period last year | target | none
Grouping:     [dimension, or none]

Metrics:
  [name]  =  [formula]  [source]

Sources:      [systems used, or "uploaded file", with column mapping]
Notes:        [what the owner clarified, in their words, with date]
```

Example one, from "every Monday, sales by location vs last year, AR aging, labor percent".

```
Report name:  Monday operating pack
Cadence:      weekly, Monday
Period:       trailing 7 days
Comparison:   same 7 days last year
Grouping:     location

Metrics:
  Sales          =  sum of invoice totals, excluding tax              [ledger]
  AR aging       =  open invoices bucketed 0-30 / 31-60 / 61+ days    [ledger]
  Labor percent  =  payroll expense / net revenue                     [ledger]

Sources:      ledger
Notes:        Labor measured against revenue, not total costs (confirmed).
              AR aging is company-wide, not split by location.
```

Metric, grouping and comparison came from the sentence. Only the labor denominator and the aging grouping needed a question.

Example two, no connected source, "which products make the most money each month".

```
Report name:  Monthly product profitability
Cadence:      monthly, first business day
Period:       prior calendar month
Comparison:   prior month
Grouping:     product

Metrics:
  Revenue       =  sum of line totals by SKU        [uploaded sales CSV]
  Units         =  sum of quantity by SKU           [uploaded sales CSV]
  Gross margin  =  (revenue - COGS) / revenue       [uploaded sales CSV]

Notes:        COGS column must be in the export. If absent, report revenue and
              units only and say margin is unavailable.
```

Example three, across sources, "how the pipeline converts and what it is actually worth".

```
Metrics:
  Deals entered     =  count of deals created in period        [CRM]
  Deals won         =  count of deals closed-won in period     [CRM]
  Win rate          =  deals won / deals resolved              [CRM]
  Weighted pipeline =  sum of (deal value x stage probability)  [CRM]
  Revenue realized  =  invoices paid in period                 [ledger]
Notes:        Revenue comes from the books, not the CRM. Deal values are forecasts.
```

Spec rules.
- Every metric names its source, or nobody can reproduce it next month.
- Formulas are written out. "Labor percent" alone means nothing.
- Every clarification goes in Notes with its date. Months later it is the only record of why a number is computed that way.
- One report, one purpose. Eight unrelated metrics are probably two reports, so suggest the split.
- Record the uploaded file's column mapping so the next run reuses it.

## Sanity checks before delivery

| Trap | Wrong | Right |
|---|---|---|
| Partial period against a full one | "Sales 21,400, down 19 percent on June" on 27 July | "Sales 21,400 month to date through 27 July. June through the 27th was 19,800, so up 8 percent." |
| The same sale counted in several systems | Ledger plus storefront plus processor summed to 129,000 when real revenue was 43,000 | One revenue source, named. The books first, processors for fees and timing, storefronts for product splits. |
| A group vanishes | A location with no sales drops out of the table | Show it with zero and "no sales recorded this period" |
| Groups do not sum to the total | Total and breakdown published unchecked | Check the sum. If it does not tie, name the gap, such as "1,300 of unallocated invoices with no location". |
| A plausible guess for a missing number | "Labor about 30 percent of revenue" when payroll did not load | "Labor n/a, payroll accounts unavailable this run". Never estimate, never carry last period forward silently. |
| Subtotal rows counted as customers | A parent customer listed twice in a ranking | Drop rows marked as totals before ranking or computing concentration |
| Summary fields that disagree with rows | Margin read from a summary object | Total the rows yourself |
| Leading with the table | A 40-row table, then a summary | One sentence, three headline metrics, three findings. The rest goes in the workbook. |

## Summary format

```markdown
## [Report name], [period]

[One sentence, the single most important thing this report says.]

[Metric 1]: [value], [delta vs comparison]
[Metric 2]: [value], [delta]
[Metric 3]: [value], [delta]

### What stands out
- [finding naming the group or record and the number]
- [finding]
- [finding]

### Worth a look
- [anything needing a decision, with a suggested next step]

Workbook attached. Tabs: summary, [one per metric group], raw data.
```

Three findings at most. Name the outlier ("Portland is down 22 percent, the only location below last year") rather than "results were mixed". State how long a trend has run ("four weeks running"). Say which source each number came from when sources are mixed.

Worked example. Monday operating pack, week of 20 July. Portland is the only location below last year and the reason total sales are flat. Sales 43,200, up 2 percent on the same week last year. Receivables past 30 days 18,400 across 6 invoices. Labor 31 percent of revenue, up from 28. Portland did 6,100, down 22 percent, every other location is up. Labor crossed 30 percent for the first time in nine weeks, driven by overtime at one site. One customer owes 4,200 and is 47 days past due. Portland's drop is four weeks running, worth a look at staffing or local competition.

## The workbook

Tab order matters, because people open the first tab and often stop.
1. Summary, the same metrics as the chat summary with comparisons.
2. One tab per metric group.
3. Raw data, everything pulled and unchanged, so an accountant can check the math.

Formatting. Bold, frozen header row. Currency and percent formats, not raw decimals. Deltas in their own column. Negatives shown one consistent way. A footer on each tab naming the source and the time it was pulled. Build it with a script so the next run is identical. See `spreadsheet`.

## Report packs on a schedule

A pack chains two steps into one delivery. Run the saved report, then a business pulse for the same period, so the numbers arrive with context (the numbers moved, but is the business fine?).

- One message, in this order. The pack summary, the pulse in two or three lines, then the workbook. Never two separate deliveries.
- A new pack gets one spec confirmation. A saved pack gets none. The pulse step needs no approval because it only reads.
- Do not rebuild the report logic or recompute pulse numbers inside the pack. One set of figures.
- Offer a schedule once, after a run the user found useful. On yes, save the cadence with the spec and confirm in one line. On no or silence, never ask again.
- Scheduled runs ask nothing. No questions, no confirmations, no offers.
- Never skip a scheduled run because a source failed. Ship it with the gap named. A silent Monday looks like the system broke.
- On interactive runs only, close with at most three next steps, most relevant first.

## Cases to cover

- Financial year differs from the calendar year. Resolve "last quarter" or "year to date" against the business's financial year, once per run.
- A source holds only some years of history. Say a longer comparison is unavailable rather than showing a short series that looks complete.
- Two sources hold reimbursements or the same expense. Pick one per report and say which.
- A source has no bank balance. Say cash is unavailable from it.
- Very large aging reports. Pull the largest balances above a days-overdue and an amount floor.

## Check

- The spec has formula, source and Notes for every metric, and was saved where the user can find it.
- No partial period is compared to a full one without a label.
- Revenue comes from one named source and groups sum to the total or the gap is named.
- Missing numbers are "n/a" with their source.
- Summary first, three findings at most, workbook with raw data last.

## Related

- [business-pulse.md](business-pulse.md) shares "report pack" and "weekly brief". The context snapshot in a pack.
- [metrics-review.md](metrics-review.md) shares "kpi" and "scorecard". Reviewing product metrics on a cadence.
- [metric-frameworks.md](metric-frameworks.md) shares "metric definition". Writing a definition two people compute the same way.
- [finance-variance-analysis.md](finance-variance-analysis.md) shares "budget vs actual". Monthly finance packs.
- [validating-an-analysis.md](validating-an-analysis.md) shares "totals tie". Checks before anything is shared.
- [answering-data-questions.md](answering-data-questions.md) shares "executive summary". The shape of a written answer.
