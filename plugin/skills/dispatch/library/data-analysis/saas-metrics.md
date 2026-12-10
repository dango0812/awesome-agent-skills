# SaaS and subscription metrics

Computes subscription health metrics from raw revenue, customer and cost numbers with exact formulas, grades them against the right segment, and turns the worst ones into a short action list.

Keywords: saas metrics, subscription metrics, arr, mrr, churn rate, revenue churn, nrr, ndr, grr, net revenue retention, arpa, arpu, cac, ltv, clv, ltv to cac, cac payback, quick ratio, rule of 40, burn multiple, magic number, unit economics, 구독 지표, 월간 반복 매출, 연간 반복 매출, 이탈률, 고객 획득 비용, 고객 생애 가치, 회수 기간, 유닛 이코노믹스

## When to open this

- Someone shares MRR, customer counts or spend and asks how the business is doing.
- A board pack, investor update or fundraising deck needs subscription metrics.
- You need the exact definition of NRR, churn or payback before computing anything.

The general analysis method lives in the hub card `data-analysis`. Forecasting ARR forward is in [sales-pipeline-forecast.md](sales-pipeline-forecast.md) and [finance-forecasting.md](finance-forecasting.md).

## Procedure

1. Collect inputs in one grouped request, or read them from the data. Revenue (current MRR, last month's MRR, new, expansion, contraction and churned MRR). Customers (active at start, new, churned, active at end). Costs (sales and marketing spend, gross margin, net or free cash flow margin). Context (segment by contract size, and stage by ARR).
2. Work with partial data. Compute what the inputs allow, list what is missing, and say what each missing input would unlock. In a live session ask one follow-up for the most valuable missing input. Headless, state the gap and go on.
3. Write down each definition you use. Subscription metrics have several competing definitions, and the numbers differ by a lot.
4. Compute each metric from the formulas below, in code or formulas, and show the inputs beside the result.
5. Reconcile. Opening MRR plus new plus expansion minus contraction minus churn must equal closing MRR. Customer counts must roll forward the same way. If they do not, stop and find the gap before grading anything.
6. Grade against the reference ranges for the user's segment and stage, labeled as rough.
7. Pick the two or three worst metrics, explain each, and give specific actions for this month. More than three issues paralyzes people.
8. Report in the template below.

## Definitions and formulas

All worked numbers below were recomputed.

### Recurring revenue

```
MRR  = sum of normalized monthly recurring charges of active customers
ARR  = MRR x 12
MRR growth (month over month) = (MRR now - MRR last month) / MRR last month
```

- Exclude one-time fees, services and usage overages unless they are contracted and recurring. Say how you treated them.
- Normalize annual contracts to monthly (annual price divided by 12).
- ARR as a run rate is not the same as revenue recognized over the year when there are seasonal or one-time items.

### MRR movements

```
Closing MRR = opening MRR + new + expansion - contraction - churned
```

Example. Opening 100,000, new 8,000, expansion 3,000, contraction 1,000, churned 4,000. Closing 106,000.

Reactivation (a lost customer returning) is sometimes its own line. Pick one treatment and keep it.

### Churn

```
Logo churn (monthly)    = customers lost in the month / customers at the start of the month
Revenue churn (monthly) = (churned MRR + contraction MRR) / MRR at the start of the month
Annual from monthly     = 1 - (1 - monthly rate) ^ 12
Monthly from annual     = 1 - (1 - annual rate) ^ (1/12)
```

- The denominator is the count at the start of the period. New customers added this month were not at risk for the whole month.
- 5 percent monthly logo churn is about 46 percent a year (1 - 0.95^12 = 0.4596), not 60 percent. 1.5 percent monthly is about 16.6 percent a year.
- Logo churn and revenue churn tell different stories. Losing many small customers and keeping the large ones gives high logo churn and low revenue churn.

### Retention

```
NRR = (starting MRR of a group + expansion - contraction - churn) / starting MRR of that group
GRR = (starting MRR of the group - contraction - churn) / starting MRR of the group    (100% at most)
```

- Measure on a fixed group of customers that existed at the start of the window. New customers acquired during the window are excluded.
- The usual reporting window is 12 months. Monthly NRR does not annualize cleanly: 98 percent a month held for a year compounds to about 78.5 percent, but real cohorts rarely behave that steadily. Measure the 12-month figure on the cohort directly when you can.
- From the movements example: monthly NRR (100,000 + 3,000 - 1,000 - 4,000) / 100,000 = 98 percent, GRR 95 percent.
- When expansion is unknown, 1 minus revenue churn gives GRR, not NRR. Say which you reported.
- Report NRR by acquisition cohort as well as in total. See [sales-pipeline-forecast.md](sales-pipeline-forecast.md).

### Per-customer revenue

```
ARPA = MRR / active customers    (average revenue per account)
```

ARPU is the same idea per user or seat. Name which one you report.

### Acquisition cost

```
CAC = sales and marketing spend in the period / new customers acquired in the period
```

- Blended CAC uses all sales and marketing spend and all new customers. Paid CAC uses only paid acquisition spend and paid-sourced customers. Report which one.
- Fully loaded CAC includes salaries, commissions, tools and overhead of the sales and marketing teams, not only ad spend.
- When sales cycles are long, spend this quarter brings customers next quarter. Lag the spend by the typical cycle, or use a trailing average, and say which.

### Lifetime value

```
LTV = ARPA x gross margin / monthly revenue churn rate
Simplified, without margin data = ARPA / monthly churn rate     (overstates value; label it)
LTV : CAC = LTV / CAC
```

Example. ARPA 500, monthly churn 5 percent, gross margin 70 percent. LTV = 500 x 0.70 / 0.05 = 7,000. Without margin 10,000. With CAC 2,000, LTV to CAC is 3.5.

- When churn is near zero, the formula explodes. Cap the lifetime at a stated horizon (often 3 to 5 years) or use observed cohort revenue instead.
- Using logo churn with ARPA is common in small data sets. Revenue churn is better when contract sizes vary. State which.

### Payback

```
CAC payback (months) = CAC / (ARPA x gross margin)
Simplified = CAC / ARPA     (understates payback; label it)
```

Example. CAC 2,000, ARPA 500, gross margin 70 percent. Payback 2,000 / 350 = 5.7 months. Simplified 4 months.

### Growth efficiency

```
Quick ratio  = (new MRR + expansion MRR) / (churned MRR + contraction MRR)
Burn multiple = net cash burn in the period / net new ARR in the period
Magic number = (this quarter's revenue - last quarter's revenue) x 4 / last quarter's sales and marketing spend
Rule of 40   = revenue growth rate (year over year, %) + profit margin (%)
```

- Quick ratio example from the movements: (8,000 + 3,000) / (4,000 + 1,000) = 2.2.
- Burn multiple example: 3.0 million burned while adding 2.0 million net new ARR gives 1.5. Lower is better. It only makes sense when the company is burning cash.
- Magic number example: quarterly revenue moved from 2.5 to 2.8 million with 1.5 million sales and marketing spend last quarter, so (0.3 x 4) / 1.5 = 0.8. Some people compute it on ARR instead of revenue. State the version.
- Rule of 40 example: 30 percent growth plus a 12 percent free cash flow margin scores 42. Which margin to use varies (`EBITDA`, operating or free cash flow). Name it. Annualizing a month-over-month growth rate by compounding produces wild numbers for young companies, so prefer actual year-over-year growth.

## Worked cases

Partial data. "MRR is 80,000, we have 200 customers, about 3 cancel a month." ARPA 400. Monthly logo churn 1.5 percent. ARR 960,000. LTV without margin 400 / 0.015 = 26,667, labeled as an upper bound since margin is missing. CAC and growth are missing, so ask for sales and marketing spend and new customers first, since LTV to CAC is the decision metric.

Critical case. "MRR 22,000, was 23,500. 80 customers now, lost 9, gained 6. Spent 15,000 on ads. Gross margin 65 percent." MRR growth -6.4 percent. Customers at the start were 80 - 6 + 9 = 83, so churn is 9 / 83 = 10.8 percent a month. Dividing by the ending 80 gives 11.25 percent, which is the wrong denominator. ARPA 275, CAC 2,500, LTV 275 x 0.65 / 0.108 = about 1,650, so LTV to CAC is about 0.66. Every new customer loses money and a third of the base leaves in a few months. Fixing churn comes before any more growth spend.

## Reference ranges

These ranges come from industry surveys and practitioner write-ups published around 2024 to 2026. They are rough, they shift every year, and they depend heavily on segment, contract size and stage. Quote them as "a common reference range", never as a standard, and say the year.

Segments by annual contract value: enterprise over about 25,000, mid-market about 5,000 to 25,000, small business and self-serve under 5,000, and consumer. Stages by ARR: early under 1 million, growth 1 to 10 million, scale 10 to 50 million, late over 50 million.

Monthly logo churn.

| Segment | Concern | Watch | Healthy |
|---|---|---|---|
| Enterprise | over 3% | 1 to 3% | under 1% |
| Mid-market | over 5% | 2 to 5% | under 2% |
| Small business, self-serve | over 8% | 4 to 8% | under 4% |
| Consumer | over 10% | 5 to 10% | under 5% |

Other metrics.

| Metric | Concern | Watch | Healthy | Strong |
|---|---|---|---|---|
| LTV to CAC | under 1 | 1 to 3 | 3 to 5 | over 5 (above about 8 may mean under-investing in growth) |
| CAC payback | over 24 months | 18 to 24 | 12 to 18 | under 12, under 6 is typical of self-serve |
| NRR (annual) | under 90% | 90 to 100% | 100 to 110% | over 110%, over 120% is rare |
| Gross margin | under 50% | 50 to 65% | 65 to 75% | over 75% |
| Quick ratio | under 1 | 1 to 2 | 2 to 4 | over 4 |
| Rule of 40 | under 20 | 20 to 40 | 40 to 60 | over 60 |

Month-over-month MRR growth by stage.

| Stage | Concern | Watch | Healthy | Strong |
|---|---|---|---|---|
| Early | under 5% | 5 to 10% | 10 to 20% | over 20% |
| Growth | under 3% | 3 to 7% | 7 to 15% | over 15% |
| Scale | under 1% | 1 to 3% | 3 to 7% | over 7% |

Context changes the grade. 5 percent monthly churn is a crisis for enterprise software and ordinary for a low-price self-serve product. Confirm the segment before grading, and when nobody can confirm it, infer it from ARPA, state the inference, and grade on that.

## Report template

```markdown
# Subscription health report: [month year]

Segment: [..], stage: [..]. Definitions used: [churn basis, NRR window, CAC type, margin used].
Reference ranges are rough industry figures as of [year].

## Metrics at a glance
| Metric | Value | Reference range | Status |
|---|---|---|---|

## Overall picture
[Two or three plain sentences.]

## Priority issues (at most three, worst first)
### 1. [Metric]
What is happening: [one sentence].
Why it matters: [one sentence].
Do this month: [two or three specific actions].

## What is working
[One or two real strengths, no padding.]

## 90-day focus
[One metric and a numeric target.]

## Missing inputs
[What was not available and what it would change.]
```

Explain every metric in one sentence before its number. Be direct when a number is bad.

## Forward projection

For "what if we grow at x percent a month" questions, project month by month.

```
MRR next = MRR now x (1 + gross new growth rate - monthly revenue churn rate)
```

Keep new growth and churn as separate inputs, show 12 months, and pair it with spend to get CAC, payback and runway each month. Label it as a scenario, not a forecast. For full scenario work see [finance-forecasting.md](finance-forecasting.md).

## Cases to cover

- Annual prepaid contracts. MRR is normalized, but cash arrives up front. Do not confuse billings with MRR.
- Seat-based or usage-based pricing. Contraction can happen without churn.
- Free plans and trials. Exclude non-paying accounts from customer counts and churn unless the question is about them.
- Mid-month starts and cancellations. State whether counts are at the start, end or average of the month.
- Currency mix. Convert at a stated rate and date.
- Revenue recognition. Recognized revenue follows the contract over time under accounting standards such as ASC 606 and IFRS 15, so it differs from bookings and billings. Say which you used.
- Stock-based compensation. It changes margin-based metrics a lot. Say whether margins include it.

## Check

- MRR and customer roll-forwards reconcile.
- Every metric names its definition variant.
- Churn uses the starting count.
- Reference ranges are labeled rough with a year.
- At most three priority issues, each with actions.

## Related

- [sales-pipeline-forecast.md](sales-pipeline-forecast.md): nrr, grr, cohort. Cohort retention and leak detection.
- [finance-forecasting.md](finance-forecasting.md): runway, scenario, mrr projection. Forward planning with these drivers.
- [valuation-dcf.md](valuation-dcf.md): arr multiple. How subscription metrics feed valuation.
- [finance-variance-analysis.md](finance-variance-analysis.md): revenue bridge. Expansion and churn as bridge drivers.
- [metric-frameworks.md](metric-frameworks.md): kpi, metric definition. Choosing which of these metrics to run the business on.
- [dashboards.md](dashboards.md): kpi card, scorecard. Showing these metrics on a dashboard.
