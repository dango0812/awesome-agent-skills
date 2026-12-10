# Financial forecasting

Builds driver-based, rolling and scenario forecasts for revenue, cost and cash, measures how accurate they are, and presents them with the assumptions in plain view.

Keywords: forecast, financial forecast, revenue forecast, driver-based forecast, rolling forecast, reforecast, 13-week cash flow, cash forecast, runway, scenario planning, base bull bear, sensitivity, mape, wmape, forecast bias, trend, seasonality, 예측, 매출 예측, 재무 예측, 롤링 포캐스트, 현금흐름 예측, 시나리오 분석, 민감도 분석, 런웨이

This is analysis support, not financial advice. Forecasts used for guidance, lending or board decisions need review by a qualified finance person.

## When to open this

- Someone wants next quarter's or next year's revenue, cost or cash.
- A budget is being replaced or supplemented with a rolling forecast.
- Leadership asks "what if" questions, or wants a best and worst case.
- Cash is tight and the runway in weeks matters.

Sales pipeline forecasts (commit, best case, coverage, stalled deals) and cohort ARR projection are in [sales-pipeline-forecast.md](sales-pipeline-forecast.md). Subscription metric definitions are in [saas-metrics.md](saas-metrics.md).

## Procedure

1. Scope. The question and decision, the horizon, the granularity (month, quarter, week for cash), the accuracy target, and who reads it. When unstated, default to a 12-month monthly forecast with base, upside and downside cases, and say so.
2. Gather and check history. At least 12 periods, better 24 to 36 so seasonality shows. Validate completeness, gaps, one-time items and definition changes before fitting anything. Separate organic growth from acquisitions.
3. Pick the drivers (table below) and express the output as a formula of drivers.
4. Set each driver's value from history, then adjust with a written reason. Compare each assumption to its own history and to any outside reference you have.
5. Build the base case, then the scenarios by moving the drivers that are both uncertain and high impact.
6. Sanity check. Does the forecast reconcile to the history at the seam? Does growth decay or explode in a believable way? Do the implied unit numbers (heads, customers, units) make physical sense?
7. Present with the assumption block, the range and the triggers.
8. After each period closes, compare actual to forecast, explain the gap (see [finance-variance-analysis.md](finance-variance-analysis.md)), update the drivers, and log what changed and why.

## Driver-based models

A driver-based model writes the outcome as a function of a few business quantities, so each assumption can be argued and each miss can be traced.

Revenue drivers by business model.

| Business model | Revenue formula |
|---|---|
| Subscription | customers x average revenue per customer x retention |
| E-commerce | visitors x conversion rate x average order value |
| Manufacturing | units x price per unit |
| Professional services | headcount x utilization x bill rate x hours |
| Retail | stores x revenue per store (or per square meter) |
| Marketplace | gross merchandise value x take rate |

Cost drivers.

| Category | Driver |
|---|---|
| Cost of goods | revenue x (1 - gross margin), or units x unit cost |
| People | employees x average pay x (1 + benefits and tax load) |
| Sales and marketing | revenue x a percent, or cost per acquisition x new customers |
| R&D | engineering heads x average pay |
| G&A | headcount-based part plus fixed costs |
| Capital spend | revenue x capital intensity, or a project list |

Building it.

1. Map the chain. Revenue comes from volume, price and mix. Costs are variable, fixed, or step functions.
2. Write the relationships. Linear (units x price), compounding (base x (1 + growth) to the power of t), or steps (a new office when headcount passes a threshold).
3. Validate each driver against history, stress-test extreme values.
4. Rank drivers by impact and by uncertainty.

| | High impact | Low impact |
|---|---|---|
| High uncertainty | Model carefully and run scenarios on these | Watch, do not over-model |
| Low uncertainty | Get these exactly right | Simple assumptions are fine |

## Trend-based forecasts

When drivers are not available, fit the history. Keep it simple and visible.

- Linear trend by least squares is a reasonable first pass. Report the fit quality (R squared) and the residual pattern, not just the line.
- Check for seasonality before trusting any trend. Compare the same month across years. If the pattern repeats, forecast seasonally adjusted values or use same-period-last-year growth.
- Prefer a blend of a statistical trend and informed judgment, weighted by how accurate each has been in the past.
- Forecasting at segment or product level and adding up is usually more accurate than forecasting one top line, as long as each segment has enough data. Then sanity check the total against the top-line trend.

## Rolling forecasts

A rolling forecast always looks the same distance ahead. When a month closes, a new month is added at the far end.

| | Annual budget | Rolling forecast |
|---|---|---|
| Horizon | fixed to the fiscal year | always 12 to 18 months ahead |
| Updated | once a year | monthly or quarterly |
| Detail | many line items | driver level |
| Effort per cycle | months | days |
| Relevance | decays during the year | stays current |

Setting one up.

1. Horizon. 12 months is most common. 18 months helps when capital spend needs a longer view.
2. Cadence. Monthly for volatile businesses, quarterly for stable ones.
3. Detail. Driver level, not every ledger line.
4. Automate the data feeds so each cycle is cheap.
5. Mark clearly which periods are actuals and which are forecast.
6. Track accuracy every cycle.

## 13-week cash flow

A week-by-week cash forecast for liquidity. It answers "when is the lowest cash point and is it above the minimum we can live with".

| Inflows | Outflows |
|---|---|
| Customer collections, by aging bucket | Payroll, on its fixed cadence |
| Other receivables | Rent and leases |
| Asset sales | Supplier payments, by terms |
| Financing proceeds | Debt service |
| Tax refunds | Tax payments |
| Other income | Capital spend |

- Start from the actual opening cash balance, confirmed to the bank.
- Model collections from the receivables aging and observed payment behavior by customer segment, not from revenue. Watch days sales outstanding trends and seasonal payment habits.
- Put payroll, rent and debt payments on their real dates.
- Flag every week where the closing balance falls below the minimum cash threshold.
- Each week, replace the oldest forecast week with actuals, add a new week 13, and compare last week's forecast to what happened.

Runway in weeks or months = cash on hand divided by the average net burn per week or month. Say which burn window you averaged.

## Scenarios

| Scenario | Meaning | Often weighted at |
|---|---|---|
| Base | the most likely path on current trajectory and plan | about 50 to 60% |
| Upside | favorable conditions | about 15 to 25% |
| Downside | adverse conditions, realistic rather than catastrophic | about 15 to 25% |

The weights are a convention to make the range concrete. They are judgment, not measured probabilities. Say that.

Building them.

- Base. Current trends, the operating plan, consensus outside assumptions, normal competition.
- Upside. Move only the drivers that plausibly improve together, such as faster adoption, a successful launch, a weak competitor, operating leverage on margins. Do not raise every driver at once.
- Downside. Slower growth, price pressure, losing a key customer, supply problems, regulation. Keep it believable.

Map each scenario to driver values in one table.

| Driver | Downside | Base | Upside |
|---|---|---|---|
| Revenue growth | +2% | +8% | +15% |
| Gross margin | 35% | 40% | 43% |
| Customer churn | 8% | 5% | 3% |
| New customers per month | 50 | 100 | 180 |
| Price increase | 0% | 3% | 5% |

Present the range, the money gap between upside and downside, the trigger that would tell you each scenario is happening, and the lever you would pull in each.

## Accuracy

```
MAPE  = average of |actual - forecast| / |actual|, as a percent
WMAPE = sum of |actual - forecast| / sum of |actual|
Bias  = average of (forecast - actual); positive means the forecast runs high
```

Worked numbers are in [finance-variance-analysis.md](finance-variance-analysis.md). Use `WMAPE` when items differ in size. MAPE fails when actuals are near zero.

Habits that improve accuracy.

1. Track bias, not only error size. A forecast that is always 6 percent high has a fixable assumption.
2. Close the loop every period. Compare, find the root cause, update the driver, write down the change.
3. Blend methods and weight them by past accuracy.
4. Forecast at the level where the data is stable, then add up.
5. Use leading indicators. Pipeline and bookings lead revenue. Hiring plans lead people cost. Usage drops and support tickets lead churn.

What usually ruins accuracy.

- Anchoring on last year's number.
- Optimism about growth.
- Nobody owns forecast against actual.
- Assumptions that were never refreshed.
- A missing driver input.
- False precision. Four significant digits on a guess.

## Presenting a forecast

| Reader | Needs |
|---|---|
| Board | scenarios, key risks, what it means strategically |
| CEO and CFO | drivers, explanations, decisions needed |
| Department heads | their own numbers and headcount |
| Investors | guidance, margin path, capital use |
| Operations | weekly or monthly targets and resources |

Order of the deck or document.

1. Summary. The key numbers, the direction, and the confidence.
2. Bridge from the budget or the prior forecast to this one.
3. Which drivers changed and why.
4. Scenario range.
5. Risks and opportunities, each quantified.
6. Decisions needed.

Common cadence. 13-week cash weekly, rolling forecast monthly, full reforecast quarterly, annual plan once a year, board pack quarterly.

## Forecast report template

```markdown
# Revenue forecast: [company], [start] to [end]

Type: [driver-based | trend-based | blended]. Prepared [date] by [name].

## Summary
[Base case total, growth rate, confidence, and the main change from the last forecast.]

| Item | Value |
|---|---|
| Base case revenue | |
| Growth rate | |
| Confidence | high / medium / low, and why |
| Range, downside to upside | |
| Main driver | |

## History
| Period | Revenue | Growth | Gross margin |
Trend direction, fit quality, seasonality found or not.

## Drivers
| Driver | Current | Projected | Change |
Each assumption with its reason.

## Scenarios
| Scenario | Revenue | Growth | Operating income | Gross margin | Weight |
Assumptions and trigger for each.

## Detail by period (base case)
| Period | Revenue | Cost of goods | Gross profit | Opex | Operating income |

## 13-week cash (if in scope)
Opening cash, closing cash, lowest balance and its week, runway.
| Week | Inflows | Outflows | Net | Closing |

## Accuracy
Against prior forecast: | Metric | Prior | Current | Change |
History: | Period | Forecast | Actual | Error | APE |, average MAPE.

## Risks and critical assumptions
Upside risks, downside risks, and the assumptions that would change the answer if wrong.

## Next steps
| # | Action | Owner | Due |
```

## Cases to cover

- Short history. Say so, widen the range, and lean on drivers you can observe.
- A structural break (pricing change, acquisition, new product). Model before and after separately.
- One-time items in history. Remove them before fitting a trend, and say which.
- Calendar effects. Different numbers of working days or weeks in a month.
- Currency. Forecast in a stated currency at a stated rate.
- Deferred revenue. Bookings, billings and recognized revenue differ. Name which one you forecast.

## Check

- The assumption block is present and each driver has a reason.
- The first forecast period joins the last actual without a jump you cannot explain.
- Scenarios move a few related drivers, not everything.
- Accuracy and bias from earlier cycles are reported.
- Cash forecast opens at the confirmed bank balance.

## Related

- [sales-pipeline-forecast.md](sales-pipeline-forecast.md): forecast, pipeline. Sales bookings feed the revenue driver.
- [finance-variance-analysis.md](finance-variance-analysis.md): mape, forecast accuracy. Variance explanations close the loop.
- [saas-metrics.md](saas-metrics.md): mrr, churn, runway. Subscription drivers and burn.
- [valuation-dcf.md](valuation-dcf.md): projection, scenario. A valuation runs on a multi-year forecast.
- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md): seasonality, trend, forecast. Reading the history before fitting it.
