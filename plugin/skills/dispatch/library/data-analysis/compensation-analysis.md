# Compensation analysis

Benchmarks pay for a role, places people within salary bands, finds outliers and equity gaps, and models equity grants, with sources and freshness stated.

Keywords: compensation analysis, comp benchmarking, salary benchmark, pay band, salary range, compa-ratio, range penetration, percentile, total compensation, total rewards, equity grant, rsu, stock options, vesting, cliff, pay equity, offer competitiveness, 보상 분석, 연봉 벤치마크, 급여 밴드, 연봉 범위, 총보상, 스톡옵션, 주식 보상, 베스팅, 임금 형평성, 처우 협상

Pay data is confidential. Keep results in the conversation or the place the requester names. Pay equity findings can carry legal weight, so a finding of an unexplained gap should go to HR and counsel before anyone acts on it.

## When to open this

- "What should we pay a senior engineer in this city?"
- "Is this offer competitive?"
- An uploaded pay file needs band placement, outliers or retention risks.
- An equity refresh or new-hire grant needs modeling.

Headcount, attrition and representation are in [people-analytics.md](people-analytics.md).

## Total compensation

- Base salary. The fixed cash.
- Variable cash. Annual bonus target, commission, signing bonus. Say target or actual paid.
- Equity. Restricted stock units, stock options, or other plans.
- Benefits. Health, retirement, perks. Hard to value. List them, and value them only when the requester supplies figures.

The variables that move pay are role and specialization, level, location, company stage (startup, growth, listed) and industry. A benchmark that ignores any of them is weak.

## Benchmarking a role

1. Pin the role, level, location and company stage. When the level is unclear, write the assumed level and the responsibilities behind it.
2. Find sources. A connected compensation data tool first. Otherwise public salary data, published surveys, job postings that disclose ranges (several jurisdictions require ranges in postings), and data the user provides. Note each source's date, sample and coverage.
3. Report percentiles 25th, 50th, 75th and 90th for base, equity and total compensation.
4. Adjust for location and stage, and say how. Pay for the same role differs a lot between cities and countries.
5. State the limits. Self-reported data skews, small samples swing, and data older than a year can be stale in a fast market.

```markdown
## Compensation analysis: [role, level, location]

| Percentile | Base | Equity (annualized) | Total |
|---|---|---|---|
| 25th | | | |
| 50th | | | |
| 75th | | | |
| 90th | | | |

Sources: [each with date and sample]. Location and stage adjustments: [..].
```

## Band placement

```
Compa-ratio = salary / band midpoint
Range penetration = (salary - band minimum) / (band maximum - band minimum)
```

Example. Band 96,000 to 144,000 with midpoint 120,000. Salary 108,000 gives a compa-ratio of 0.90 and range penetration of 25 percent. Both recomputed.

- Below the band minimum, or a compa-ratio under about 0.85, is a retention and fairness flag.
- Above the maximum is a red-circled salary. Note it, do not recommend a cut.
- Compare compa-ratio against tenure and performance. A strong performer with long tenure at the bottom of the band is a flight risk.

```markdown
| Employee | Base | Band min | Mid | Max | Compa-ratio | Penetration | Position |
```

## Outliers and pay equity

1. Compare like with like. Same job family, level and location.
2. Look at the spread within each cell. Flag anyone far from the cell median, with the count of people in the cell.
3. For a pay-equity view across groups, start with raw medians by group within each cell, then control for legitimate factors (level, location, tenure, performance) with a regression or a matched comparison. Report the raw gap and the adjusted gap separately.
4. Do not report groups under 5 people. See [people-analytics.md](people-analytics.md).
5. An unexplained adjusted gap is a finding for HR and counsel, not a conclusion about intent.

## Equity modeling

```
RSU value at a price = shares x share price
Option value at a price (intrinsic) = shares x (share price - strike price), and zero if negative
Annual vesting value = grant value / vesting years, for an even schedule
```

Example. 10,000 RSUs over 4 years at 50 per share are worth 500,000, about 125,000 a year. 10,000 options with a 30 strike at a 50 share price have an intrinsic value of 200,000. Recomputed.

- A common schedule is four years with a one-year cliff (25 percent vests at month 12, then monthly or quarterly after). Use the actual plan terms.
- Intrinsic value ignores time value. A formal option valuation (for example Black-Scholes) gives a higher figure. Say which you used.
- For private companies, the share price is an estimate. State the basis (last round price, an independent valuation) and that the shares may be illiquid.
- Show the grant under two or three share price scenarios rather than one.

## Recommendations

Keep them specific. "Move the three engineers below band minimum to the minimum at the next cycle, cost about [x]" beats "review engineering pay". Mention retention risks and the cost of acting against the cost of replacing someone.

## Cases to cover

- Remote employees. State which location's pay applies under company policy.
- Currency. Convert at a stated rate and date, and compare in local terms where people are paid locally.
- Part-time staff. Compare full-time equivalent salaries.
- Commission-heavy roles. Compare on target total cash, not base.
- Missing bands. Build provisional bands from market percentiles and label them provisional.

## Check

- Each benchmark names its source, date and sample.
- Band math uses the stated band, and formulas are shown.
- Groups under the suppression floor are hidden.
- Equity figures say intrinsic or modeled, and at what price.
- The report is marked confidential.

## Related

- [people-analytics.md](people-analytics.md): pay equity, small groups. Representation and privacy rules.
- [finance-variance-analysis.md](finance-variance-analysis.md): compensation variance. People cost against budget.
- [valuation-dcf.md](valuation-dcf.md): share price, valuation. Where a private company's share price estimate comes from.
- [modeling-and-causal-inference.md](modeling-and-causal-inference.md): regression, controls. Adjusting a pay gap for legitimate factors.
- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md): percentile, median. Reading benchmark percentiles.
