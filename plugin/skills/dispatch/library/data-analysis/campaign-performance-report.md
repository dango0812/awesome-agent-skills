# Campaign and channel performance report

Builds a marketing performance report for a campaign, a channel or the whole mix, explains what worked and what did not, and ends with ranked recommendations and a budget view.

Keywords: marketing report, campaign report, performance report, channel report, channel comparison, campaign results, marketing dashboard, budget allocation, budget reallocation, optimization, impact effort matrix, ice score, monthly marketing report, quarterly business review, what worked, 마케팅 성과 보고서, 캠페인 성과, 채널 성과, 채널 비교, 예산 배분, 성과 분석, 마케팅 리포트, 최적화 제안

## When to open this

- A campaign has ended, or a weekly, monthly or quarterly marketing summary is due.
- Someone asks which channel or ad is working and where spend is wasted.
- Leadership needs results translated into a summary with next period priorities.

Metric definitions and rough benchmarks are in [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md). Credit across channels is in [attribution-models.md](attribution-models.md). Stage drop-off work is in [funnel-analysis.md](funnel-analysis.md). The small business version that ends in three actions is [growth-pulse.md](growth-pulse.md).

## Procedure

1. Pick the report type. Campaign, single channel, content performance, overall marketing, or custom. Default to overall marketing for the last closed month against the prior month when nothing is said, and state it.
2. Set the period and the comparison. Prior period by default, same period last year when seasons matter.
3. Know the reader. Executives get the summary and five metrics. Analysts get the appendix too.
4. Get the data. Exports or pasted numbers are fine. Accept spreadsheets, CSV or the key numbers typed out. Never fill a missing figure.
5. Compute metrics per the definitions file, from one revenue source. Name the attribution model and window.
6. Analyze trends, wins, misses and patterns (below).
7. Write recommendations with impact, effort and priority, and place them on the impact and effort grid.
8. Set next period focus with targets.

## Metrics by report type

| Type | Core metrics |
|---|---|
| Campaign | Impressions, reach, `CTR`, conversion rate, `CPA`, `ROAS` or `ROI`, total conversions |
| Email channel | Sent, delivered, bounced, open rate (trend only), click rate, unsubscribe rate, conversion rate |
| Social channel | Impressions, reach, engagement rate, follower growth, `CTR`, top posts |
| Paid channel | Spend, impressions, clicks, `CTR`, `CPC`, `CPM`, conversions, `CPA`, `ROAS` |
| Organic search | Organic sessions, ranking movement, pages indexed, backlinks gained, top pages |
| Content | Pageviews, unique visitors, time on page, bounce or engaged rate, shares, attributed conversions, top and bottom pieces |
| Overall | Leads, `MQL`s, pipeline contribution, `CAC`, a line per channel, spend against plan |

## Report structure

1. Executive summary. Two or three sentences. Headline metric with direction against prior period, one key win, one concern. Short enough to forward.
2. Key metrics table.

   | Metric | This period | Prior period | Change | Target | Status |
   |---|---|---|---|---|---|

   Status is on track, at risk (below target but inside an agreed tolerance) or off track. Write the tolerance down.
3. Trend analysis. Direction over the period, turning points and what caused them, seasonal patterns, comparison to targets.
4. What worked. Three to five wins, each with its number, a hypothesis for why, and how to repeat or scale it.
5. What needs improvement. Three to five weak spots, each with its number, a hypothesis and a proposed fix.
6. Insights. Patterns the metrics alone do not show. Audience behavior, creative themes that landed, outside factors such as season, news or a competitor move.
7. Recommendations. For each, what to do, the insight it rests on, expected impact (high, medium, low), effort (high, medium, low) and priority (now, next sprint, next quarter).

   |  | Low effort | High effort |
   |---|---|---|
   | High impact | Do first | Plan for next sprint |
   | Low impact | Do if time allows | Deprioritize |

8. Next period focus. Top three priorities, tests to run, targets.
9. Appendix. Detailed tables when the data is large.

## Portfolio and channel views

Portfolio overview, this period against prior.

| Metric | This period | Previous | Change |
|---|---|---|---|
| Total spend | | | percent |
| Total revenue | | | percent |
| Total profit | | | percent |
| Portfolio `ROI` | | | points |
| Portfolio `ROAS` | | | percent |
| Leads, customers | | | percent |
| Blended `CPA`, blended `CPL` | | | percent |

Write changes in rates as percentage points, and changes in amounts as percent.

Channel table with one row per channel and columns for spend, revenue, `ROI`, `ROAS`, `CPA`, leads and customers, then a total row. Totals come from summing spend and revenue, then dividing. Never average the channel ratios.

Channel grading, when a grade helps the reader.

- A. Beats target on every key metric.
- B. Meets target.
- C. Between the low end of the range and target.
- D. Below the low end on one or more key metrics.
- F. Below on several, or unprofitable.

Grade against your own targets first. If you grade against industry ranges, label them rough.

Channel deep dive, per channel. Actual against target and against range for spend, revenue, `ROI`, `ROAS`, `CTR`, `CPA`, `CPL`, `CPC`, then the last three periods with a key event per period, then an assessment of improving, stable or declining, and two actions.

Attribution view. One row per channel and one column per model (first touch, last touch, linear, time decay, position based), with revenue and share. Then one line on which channels single-touch models over or undervalue.

Funnel by channel. Stage counts or rates per channel, the overall rate, the best funnel and the worst stage. See [funnel-analysis.md](funnel-analysis.md).

## Budget reallocation

1. Rank channels on marginal efficiency, not average. A channel with good average `ROAS` may already be saturated. Check whether `CPA` or cost per lead rose as spend rose. Rising cost per result with rising spend means saturation, so more budget buys worse results.
2. Keep awareness channels judged on their own job. Last-touch views make them look poor.
3. Propose a new split with a reason per channel, and show current against recommended in percent and money, summing to 100 percent.
4. Estimate the outcome under scenarios. Current split, recommended, an aggressive growth case and a cost-saving case, each with projected revenue and `ROI` and the change against current. Present ranges, since response to spend is not linear.
5. Move budget in steps and measure, rather than all at once.

## Trends and simple forecasts

- Look for direction across four or more periods, turning points, seasonality by weekday, month or quarter, one-off spikes and their cause, and leading indicators that move first.
- Chart at least 8 to 12 points before calling a trend. Find the rate of change. Overlay campaign launches and outside events. Form hypotheses, then plan tests to confirm.
- Simple forecasts. Extend a stable trend line, use a three to six period moving average, apply last year's pattern adjusted for growth, or use funnel math (leads times conversion rate gives customers). Give best, expected and worst cases.
- Short horizons of one to three months are more reliable. Flag any forecast built on fewer than 12 points as low confidence. Present ranges, never one exact number. Deeper forecasting is in [finance-forecasting.md](finance-forecasting.md).

## The optimization loop

1. Identify. Which metrics are below target or range.
2. Diagnose. Where in the funnel the problem sits (impressions, clicks, conversions, retention).
3. Hypothesize. Audience, message, creative, offer, timing or a technical fault.
4. Prioritize. Biggest impact for least effort, or an `ICE` score.
5. Test. Design an experiment, see [ab-test-design.md](ab-test-design.md).
6. Measure. Did the metric move.
7. Scale or iterate. Roll out wins, rework inconclusive tests.

Levers by stage.

| Stage | Problem signal | Levers |
|---|---|---|
| Awareness | Low impressions or reach | Budget, targeting, channel mix, creative format |
| Interest | Low `CTR` or engagement | Creative, headlines, hooks, audience |
| Consideration | High bounce, short time on page | Landing page content, speed, relevance, layout |
| Conversion | Low conversion rate | Offer, call to action, form length, trust signals |
| Retention | High churn, little repeat | Onboarding, nurture email, product experience, support |

Testing practice. One variable at a time, success metric set before launch, sample size computed before launch and no early stop, at least one full business cycle (a week for most business audiences), every test logged with its result, and a test that confirms the current version counts as learning, not failure.

Working cadence. Daily for paid pacing, anomalies and rejected ads. Weekly for channel review, pausing losers and scaling winners. Every two weeks for fresh creative. Monthly for the full review and forecast update. Quarterly for channel mix, budget and targeting strategy.

## Cadence templates

Weekly, for a team check-in. Top three metrics with week over week change. One or two things that worked, with data. One or two that need attention, with data. Three to five priorities for the week.

Monthly, for stakeholders.
1. Executive summary in three to five sentences.
2. Key metrics with month over month and target.
3. Channel by channel summary.
4. Campaign highlights.
5. What worked and what did not, with hypotheses.
6. Recommendations and next month priorities.
7. Spend against plan.

Quarterly business review, for leadership.
1. Quarter against goals.
2. Year to date trajectory.
3. Return by channel.
4. Campaign summary.
5. Competitive and market observations.
6. Recommendations for next quarter.
7. Budget request and allocation.
8. Key experiments and learnings.

Action items table with priority, action, owner, deadline and expected impact, and a next period goals table with current, target and how.

## Cases to cover

- Attribution unavailable because the CRM does not capture source. Report spend and cost per lead, say revenue attribution is unavailable, and propose turning on source capture. Never assign revenue by guess.
- Platform conversions and CRM leads differ. Report both and name the one used.
- A channel looks great on a tiny sample. Show counts.
- Creative, tools and labor costs left out of `ROI`. Label it media-only.
- Partial period. Compare like for like.
- A test result still running. Report it as preliminary with its sample progress.

## Check

- The summary works alone and names one win and one concern.
- Every metric has a comparison and every ratio total is computed from summed parts.
- Each recommendation cites the number behind it, with impact, effort and priority.
- Budget changes consider saturation and sum to 100 percent.
- Attribution model and window are stated.

## Related

- [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md) shares "roas" and "cpa". Definitions and rough ranges.
- [attribution-models.md](attribution-models.md) shares "attribution". The attribution view in the report.
- [funnel-analysis.md](funnel-analysis.md) shares "funnel" and "ice score". Stage diagnosis and fix ranking.
- [ab-test-design.md](ab-test-design.md) shares "test". Running the experiments the report proposes.
- [growth-pulse.md](growth-pulse.md) shares "saturation". The short owner-facing version.
- [metrics-review.md](metrics-review.md) shares "qbr". The product metrics review.
- [finance-forecasting.md](finance-forecasting.md) shares "forecast". Forecasting in depth.
- [strategy-marketing-plan.md](../marketing-copy/strategy-marketing-plan.md) shares "budget allocation". Planning the next period's marketing.
