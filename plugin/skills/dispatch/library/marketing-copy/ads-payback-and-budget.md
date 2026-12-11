# Ad payback and channel budgeting

Decide whether you can afford a paid channel using gross-margin payback per plan and cohort recovery instead of lifetime value to acquisition cost, with worked examples, the channel gate, and two adjacent rules on outdoor ads and narrative copy.

Keywords: payback period, cac payback, ltv cac, gross margin, cohort recovery, channel budget, unit economics, arpu, cash flow, can we afford ads, out of home, 회수 기간, 고객획득비용 회수, LTV CAC, 매출총이익률, 코호트, 광고 예산 판단, 단위 경제성

## The gate

Before any channel decision ask whether you can afford it. Advertising should behave predictably, a dollar in returning more than a dollar on a clock you can name. Payback sets the clock.

## Why lifetime value to acquisition cost misleads

The ratio feels rigorous and often misleads, for four reasons.

1. It assumes every customer eventually churns. Your best customers grow rather than leave, so the metric underprices the real base.
2. It assumes churn is spread evenly. In practice churn clusters early; a subscription analytics vendor reports more churn in the first three months than in any later window (practitioner-reported). A blended lifetime figure flattens that spike and hides the real risk.
3. It averages plans together. A 9-dollar plan and a 999-dollar plan blended into one number describe neither, and "3 to 1, we're fine" can lead you to scale the wrong thing.
4. It ignores revenue delay. Trials, free plans and long sales cycles push cash weeks or months after the spend, and that gap is where startups run out of money.

A healthy-looking 3 to 1 can sit on top of a channel that bankrupts you, because the ratio never asks when the cash comes back.

## Payback instead

- Revenue-only ratio is acquisition cost divided by monthly average revenue per user. It assumes 100 percent margin.
- Gross-margin payback is acquisition cost divided by (monthly revenue per user times gross margin as a fraction). Use this for recovering acquisition cost.

Both are in months and assume steady monthly profit with no churn or collection delay. A 3 to 12 month target is a planning reference only; choose yours from runway, margins and cohort recovery. Compute it per plan and per cohort, never blended.

Worked example, same 300-dollar acquisition cost (lab-checked arithmetic).

| Plan | Monthly revenue | Revenue-only ratio | Verdict |
|---|---|---|---|
| Starter | 9 | 33.3 months | Do not fund paid acquisition for it; longer still once margin is included |
| Pro | 99 | 3.0 months | Check margin. At 80 percent margin 3.8 months; at 20 percent 15.2 months, too slow to scale |
| Enterprise | 999 | 0.3 months | Scale, after confirming when cash is really collected (annual invoices, 60-day terms) |

The same cost does not mean the same affordability. Verify serving costs before approving spend.

## Cohort recovery, when churn happens matters

Dividing acquisition cost by revenue times annual retention is not a real payback. One year-end retention number cannot describe the monthly path, and discounting for time needs an explicit discount rate, which retention is not.

For a cohort, find the first month where cumulative gross profit per original customer covers acquisition cost. Cumulative recovery through month n is the sum over each month of revenue per user times gross margin times the fraction still retained that month. If you have measured retained revenue per original customer, use it directly and do not multiply by retention again. Include collection delay when judging cash. If a cohort has not yet recovered, say so instead of inventing a date.

Example with 300 acquisition cost, 99 monthly revenue and 80 percent margin, two cohorts both at 70 percent retention in month 12 (lab-checked).

- Early loss, 70 percent retained every month. About 55.44 gross profit per original customer per month, recovered in month 6.
- Late loss, everyone retained through month 11, 70 percent at month 12. About 79.20 per month, recovered in month 4.

The old single-retention ratio gives both about 4.3 months and ignores margin, even though real recovery differs.

## Using it as the channel gate

1. Compute all-in acquisition cost for the channel (spend divided by customers, including creative and management).
2. Compute gross-margin payback and check the measured cohort recovery path, including when revenue is collected.
3. Compare with runway and your chosen target. Do not scale on a revenue-only ratio or an annual retention shortcut.
4. Re-run monthly, since acquisition cost drifts up as you scale.

Payback pairs with break-even cost per lead and per click in [ads-b2b-playbook.md](ads-b2b-playbook.md). Break-even tells you the most you can pay per lead; payback tells you how long cash is tied up. You need both to scale without running dry.

Headless default: when plan revenue or margin is missing, compute the revenue-only ratio, label it as an upper-bound optimism, list margin and retention as missing, and do not recommend scaling.

## Two adjacent rules

Outdoor ads without social amplification waste money. Billboards, transit and print have no click and no tracking loop. They pay back only when designed to be photographed, posted and spread on social, so outdoor buys the moment and social buys the reach. Without a social plan you buy awareness you can neither measure nor compound.

Narrative momentum in copy. Strong ads carry a story forward rather than restate a pitch, each line earning the next and building toward the call to action instead of front-loading features. Test one variable at a time (copy, then creative, then audience) so you know what moved payback. Craft lives in [adcreative-process.md](adcreative-process.md).

## Related

- [ads-strategy.md](ads-strategy.md), channel budget, the wider paid plan.
- [ads-b2b-playbook.md](ads-b2b-playbook.md), unit economics, break-even lead and click costs.
- [pricing-strategy.md](pricing-strategy.md), arpu, plan structure that drives payback.
- [../data-analysis/campaign-metrics-and-benchmarks.md](../data-analysis/campaign-metrics-and-benchmarks.md), cac payback, metric definitions.
- [strategy-budget-team-stack.md](strategy-budget-team-stack.md), channel budget, overall marketing budget.
