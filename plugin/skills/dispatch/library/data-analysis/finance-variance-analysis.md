# Variance analysis

Explains why an actual number differs from the budget, the forecast or a prior period, splits the gap into drivers that add up, and writes commentary a finance lead can sign.

Keywords: variance analysis, budget vs actual, bva, plan vs actual, price volume mix, rate mix, favorable, unfavorable, materiality threshold, variance commentary, waterfall chart, bridge chart, forecast accuracy, mape, sandbagging, opex variance, headcount variance, 예산 대비 실적, 차이 분석, 예실 분석, 가격 물량 효과, 믹스 효과, 워터폴 차트, 브리지 차트, 중요성 기준, 유리한 차이, 불리한 차이

This is analysis support, not financial advice. Anything that goes into official reporting needs review by a qualified finance person, and the report should say so.

## When to open this

- Someone asks why revenue, cost, margin or headcount spend missed or beat the plan.
- Month-end or quarter-end commentary is due for leadership or the board.
- A forecast needs to be checked against what happened, or a bias in past forecasts needs measuring.

For the general analysis method (profiling, cleaning, checking a number a second way) follow the hub card `data-analysis`. Building the workbook itself is `spreadsheet`.

## Procedure

1. Pin the comparison. Name the line items, the period, and the basis (budget, latest forecast, prior period, prior year). Confirm that actual and basis use the same definitions, the same chart of accounts mapping, the same currency and the same period length. If nobody says which basis, default to actual against budget for the period and also show actual against the latest forecast, and state that reading in the report.
2. Validate the inputs before any math. Every line has an actual and a basis value. No nulls, no blanks treated as zero by accident, no impossible values (negative revenue, a margin over 100 percent). Totals in the extract match the ledger or the reported P&L. Note any reclassification between periods.
3. Compute the variance per line, in money and in percent. Variance = actual minus basis. Percent = variance divided by the absolute basis value. When the basis is zero or near zero, report the money variance and write "n/m" (not meaningful) for the percent.
4. Label the direction. For revenue and income lines, actual above basis is favorable. For cost and expense lines, actual above basis is unfavorable. Never rely on the sign alone, since a positive number means different things on the two sides of the P&L.
5. Apply materiality (below) to decide which lines need a driver split and a narrative. Lines under the threshold get a number but no story.
6. Decompose each material variance into drivers with one of the methods below. The drivers must sum exactly to the total variance. A leftover is either a named interaction term or a sign that the method was applied inconsistently.
7. Find the cause behind each driver. Talk to, or read notes from, the budget owner. A driver such as "volume" is a measurement, not a cause. The cause is "two enterprise deals closed a quarter early" or "the March price change cut the average selling price by 4 percent".
8. Write the commentary using the template and the quality checklist below.
9. Show the bridge (waterfall) from basis to actual.
10. Say what it means for the rest of the year. Is the variance one-time, timing that reverses, or a run-rate change that should go into the forecast?

## Materiality and what to investigate

Set thresholds before looking at results, so they do not bend toward the story.

What drives the threshold.

- Overall materiality is often set at roughly 1 to 5 percent of a key benchmark such as revenue, total assets or net income.
- Larger line items deserve a lower percentage threshold. A 3 percent miss on the biggest cost line matters more than a 30 percent miss on postage.
- Volatile lines need a higher threshold or a longer window, or every month produces noise.
- The real test is whether a variance of that size would change a decision.

Starting thresholds when the organization has none. Treat them as defaults to state, not as a standard.

| Comparison | Percent trigger | Money trigger | Flag when |
|---|---|---|---|
| Actual vs budget | 10% | set by company size | either is exceeded |
| Actual vs prior period | 15% | set by company size | either is exceeded |
| Actual vs forecast | 5% | set by company size | either is exceeded |
| Month over month | 20% | set by company size | either is exceeded |

- A common money trigger for income statement lines is 0.5 to 1 percent of revenue. When nothing else is known, one practical default is 10 percent or 50,000 in the reporting currency, whichever trips first, scaled to the size of the business.
- Add a small money floor below which a percent swing alone is not investigated. Otherwise tiny lines with big percentages fill the report.

Investigation order when many lines trip.

1. Largest absolute money variance, since it moves profit the most.
2. Largest percent variance, since it often points at an error or a process problem.
3. A variance in an unexpected direction, against the trend.
4. A new variance on a line that was on track last period.
5. A variance that grows period after period.

## Decomposition methods

All examples below were recomputed and add up exactly.

### Price and volume

Use for revenue, cost of goods and anything that is price times quantity.

```
Total variance  = actual revenue - budget revenue
Volume effect   = (actual units - budget units) x budget price
Price effect    = (actual price - budget price) x actual units
Check           volume effect + price effect = total variance
```

Valuing volume at the budget price and price at the actual units leaves no residual. If you value both at budget figures instead, a third interaction term appears and must be shown or allocated. Pick one convention and state it.

Worked example. Budget 10,000 units at 50 is 500,000. Actual 11,000 units at 48 is 528,000. Total variance is +28,000, favorable. Volume effect +1,000 x 50 = +50,000 favorable. Price effect -2 x 11,000 = -22,000 unfavorable. Together +28,000.

### Price, volume and mix across products

When several products with different prices are sold, a shift in mix moves revenue even if no price changes. Split it three ways.

```
Budget average price = budget revenue / budget total units
Volume effect = (actual total units - budget total units) x budget average price
Mix effect    = sum over products of (actual units_i - actual total units x budget share_i) x budget price_i
Price effect  = sum over products of actual units_i x (actual price_i - budget price_i)
Check         volume + mix + price = total variance
```

Worked example.

| Product | Budget units | Budget price | Actual units | Actual price |
|---|---|---|---|---|
| A | 6,000 | 50 | 5,500 | 52 |
| B | 4,000 | 30 | 6,500 | 29 |

Budget revenue 420,000, actual 474,500, total +54,500. Budget average price 42. Volume effect (12,000 - 10,000) x 42 = +84,000. Mix effect: at budget shares the 12,000 actual units would have been 7,200 of A and 4,800 of B, so mix is (5,500 - 7,200) x 50 + (6,500 - 4,800) x 30 = -85,000 + 51,000 = -34,000. Price effect 5,500 x 2 + 6,500 x (-1) = +4,500. Sum +54,500. The story is "we sold more units, but the extra units were the cheaper product".

### Rate and mix for blended rates

Use for gross margin, blended interest rates, blended cost per hire, anything that is a weighted average of segment rates.

```
Rate effect = sum over segments of actual volume_i x (actual rate_i - budget rate_i)
Mix effect  = sum over segments of budget rate_i x (actual volume_i - actual total x budget share_i)
```

Worked example. Product A earns 60 percent margin and B earns 40 percent. Budget mix 50/50 gives a 50 percent blended margin. Actual mix 40/60 with unchanged product margins gives 48 percent. The whole 2 point drop is mix, with zero rate effect.

### Headcount and compensation

```
Total = actual compensation - budget compensation
Headcount effect = (actual heads - budget heads) x budget average pay
Rate effect      = (actual average pay - budget average pay) x actual heads
```

Then look for three more drivers inside those two. Mix (more senior levels or costlier locations than planned), timing (hires that started earlier or later than plan, so a partial period cost), and attrition (unplanned departures that save money until backfilled, partly offset by recruiting cost). Use average full-time equivalents for the period, not the ending headcount, or timing will hide inside the rate.

Worked example. Budget 50 heads at 120,000 is 6.0 million. Actual 54 heads at 118,000 is 6.372 million. Total 372,000 unfavorable. Headcount effect 4 x 120,000 = 480,000 unfavorable. Rate effect -2,000 x 54 = -108,000 favorable.

### Spend categories for operating expense

When price times volume does not apply, group the variance by what drives the spend.

1. Headcount-driven, such as salaries, benefits, payroll taxes, recruiting.
2. Volume-driven, such as hosting, transaction fees, commissions, shipping.
3. Discretionary, such as travel, events, professional services, marketing programs.
4. Contractual or fixed, such as rent, insurance, software licenses, subscriptions.
5. One-time, such as severance, legal settlements, write-offs, project costs.
6. Timing or phasing, meaning spend that moved between periods against plan.

## Writing the commentary

Template for each material line.

```
[Line item]: [favorable or unfavorable] variance of [amount] ([percent]) against [basis] for [period].

Driver: [the main driver, with its amount]. [Two or three sentences on the business reason,
quantifying each contributing factor.]

Outlook: [one-time | timing, reverses in (month) | expected to continue | improving | deteriorating]
Action: [none | monitor | investigate further | update the forecast]
```

A good narrative is

- Specific. It names the real driver, never just "higher than expected".
- Quantified. Each driver has its money and percent impact.
- Causal. It says why, not only what.
- Forward looking. It says whether the variance will continue.
- Actionable. It names any follow-up or decision.
- Short. Two to four sentences.

Patterns to rewrite on sight.

- Circular. "Revenue was above budget because of higher revenue."
- Vague. "Expenses were elevated this period." Which expenses, and why?
- Bare "timing". Say what moved, from when to when, and when it normalizes.
- Bare "one-time". Say what the item was.
- "Various small items" on a material variance. Decompose further.
- Only the biggest driver, with offsetting items left out. A small net variance can hide two large opposite drivers that each matter.

## The bridge (waterfall)

A bridge walks from the basis to the actual through signed drivers.

```
Starting value  budget, prior period or forecast
Drivers         each with a signed amount
Ending value    actual
Check           start + sum of drivers = end
```

Text version when no chart tool is at hand.

```
Bridge: revenue, Q4 actual against Q4 budget

Q4 budget revenue                              10,000K
  + volume growth, new customers                 +800K
  + expansion, existing customers                +400K
  - price reductions and discounting             -200K
  - churn and contraction                        -350K
  + currency tailwind                             +50K
  - timing, deals slipped to Q1                  -150K
Q4 actual revenue                              10,550K

Net variance +550K, 5.5 percent favorable
```

Reconciliation table to sit beside it.

| Driver | Amount | Share of variance | Running total |
|---|---|---|---|
| Volume growth | +800K | 145% | +800K |
| Expansion | +400K | 73% | +1,200K |
| Price reductions | -200K | -36% | +1,000K |
| Churn and contraction | -350K | -64% | +650K |
| Currency | +50K | 9% | +700K |
| Timing | -150K | -27% | +550K |
| Total | +550K | 100% | |

Shares above 100 percent are normal when drivers offset each other.

Bridge rules.

1. Order drivers from the largest positive to the largest negative, or in the natural business sequence.
2. Keep five to eight drivers. Fold the small ones into "other" and say what is inside it.
3. Check that the bridge reconciles.
4. In a chart, mark favorable and unfavorable with more than color alone (labels or signs), so color-blind readers can follow.
5. Label each bar with its amount and a short description.
6. End with a total variance bar.

## Budget, forecast and actual together

| Metric | Budget | Forecast | Actual | Var to budget | Var to budget % | Var to forecast | Var to forecast % |
|---|---|---|---|---|---|---|---|
| Revenue | | | | | | | |
| Cost of goods | | | | | | | |
| Gross profit | | | | | | | |

Which comparison answers which question.

- Actual against budget. Annual performance, compensation, board reporting. The budget is set at the start of the year and normally not changed.
- Actual against forecast. Running the business and spotting new problems. The forecast is refreshed monthly or quarterly.
- Forecast against budget. How expectations moved since planning, and how good planning was.
- Actual against prior period. Trend and sequence, and the fallback when the budget means little (a new business line, after an acquisition).
- Actual against prior year. Year-over-year growth with seasonality held constant.

## Forecast accuracy and bias

```
Accuracy for a period = 1 - |actual - forecast| / |actual|
MAPE  = average over periods of |actual - forecast| / |actual|
WMAPE = sum of |actual - forecast| / sum of |actual|
Bias  = average of (forecast - actual); positive means over-forecasting
```

Worked example. Forecasts 100, 120, 90 against actuals 110, 115, 100. Absolute percent errors 9.09, 4.35 and 10.00 percent, so MAPE is 7.81 percent and per-period accuracy is 90.9, 95.7 and 90.0 percent. `WMAPE` is 7.69 percent. Bias is -5, so the forecast ran low on average.

Use `WMAPE` when line items differ a lot in size, since plain MAPE lets a tiny line with a big percent error dominate. MAPE breaks when an actual is zero or near zero.

Rough accuracy bands that some finance teams use. Under 5 percent excellent, 5 to 10 good, 10 to 20 acceptable, over 20 needs work. Some teams target within 5 percent on revenue and within 3 percent on expenses. These are conventions, not standards. Set targets from your own history.

Reading the pattern over the year.

- Always favorable. The budget may be padded (sandbagging).
- Always unfavorable. The budget may be too aggressive, or execution is slipping.
- Growing unfavorable. Performance is getting worse or the target was unrealistic.
- Shrinking. Forecast accuracy improving through the year, which is normal.
- Swinging both ways. An unpredictable business or a weak forecasting method.

## Variance report template

```markdown
# Budget variance report: [company], [period]

Prepared by [name] on [date]. Materiality: [x]% or [amount], whichever trips first.
Analysis support only; reviewed by [finance owner] before release.

## Summary
[Two or three sentences: ahead of or behind plan, by how much, and the main drivers.]

| Metric | Actual | Budget | Variance | Variance % | Fav / Unfav |
|---|---|---|---|---|---|
| Total revenue | | | | | |
| Total expenses | | | | | |
| Net income | | | | | |
| Operating margin | | | (points) | | |

## Material variances
### [Line item]
Actual [x], budget [y], variance [z] ([p]%).
Root cause: [explanation with numbers].
Impact: [on profit and on cash].
Corrective action: [steps]. Owner: [name]. Target date: [date].

## By department
| Department | Actual | Budget | Variance | Variance % | Lines favorable | Lines unfavorable |

## By category
| Category | Actual | Budget | Variance | Variance % |
(revenue, cost of goods, personnel, sales and marketing, technology, G&A, R&D)

## Against prior year
| Metric | Current | Prior year | Change | Change % |

## Risks and opportunities
[Each with a quantified impact.]

## Forecast impact
| Metric | Original full-year forecast | Revised | Change |

## Actions
| # | Action | Owner | Due | Status |
```

## Cases to cover

- Basis is zero or tiny. Show the money variance and mark the percent as not meaningful.
- A line was reclassified between periods. Restate the basis or show the reclass as its own driver.
- Currency. Split the currency effect out by translating actuals at the budget rate. The gap between actual at budget rates and actual at actual rates is the currency effect.
- Accruals and reversals. A large favorable variance can be a missed accrual. Ask before calling it a saving.
- Partial periods. A month that is not closed is not comparable to a closed budget month.
- Offsetting drivers inside a small net variance. Show both sides.
- A new business line with no budget. Compare to prior period or to the business case instead.

## Check

- Every driver table sums exactly to the total variance.
- Favorable and unfavorable follow the revenue and expense logic, not the sign.
- Every material line has a cause, an outlook and an action, and passes the narrative checklist.
- The bridge reconciles from basis to actual.
- Totals tie to the ledger or the reported P&L.

## Related

- [finance-forecasting.md](finance-forecasting.md): forecast accuracy, mape. The variance loop feeds the next forecast.
- [financial-statements-ratios.md](financial-statements-ratios.md): margin, operating expense. Ratios give context to a margin variance.
- [people-analytics.md](people-analytics.md): headcount variance. Headcount and attrition data drive the people-cost split.
- [saas-metrics.md](saas-metrics.md): churn, expansion. Revenue bridges for subscription businesses use these movements.
- [../spreadsheet/charts.md](../spreadsheet/charts.md): waterfall chart, bridge chart. Building the bridge in a workbook.
- [charts-and-visualization.md](charts-and-visualization.md): chart, annotation. Readable, color-blind safe charts.
