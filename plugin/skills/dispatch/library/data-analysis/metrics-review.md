# Metrics review and scorecards

Runs a weekly, monthly or quarterly metrics review, builds the scorecard against prior period and target, explains what moved and why, and lays out a dashboard that people read at a glance.

Keywords: metrics review, kpi review, scorecard, weekly metrics, monthly business review, quarterly business review, qbr, wbr, dashboard design, dashboard layout, status indicators, on track at risk, trend analysis, spike, drop, anomaly, bright spots, recommended actions, 지표 리뷰, 성과 리뷰, 스코어카드, 주간 지표, 월간 리뷰, 분기 리뷰, 대시보드 설계, 지표 급락, 지표 급등

## When to open this

- A recurring metrics review is due, or someone asks "how are we doing this month".
- A metric spiked or dropped and needs an explanation before a meeting.
- Numbers need to be compared against targets and turned into a scorecard with actions.
- A product or business dashboard needs designing or a review of what is on it.

Metric choice is in [metric-frameworks.md](metric-frameworks.md). Explaining a single rise or drop in depth is in [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md). Small business pulse checks with thresholds are in [business-pulse.md](business-pulse.md) and [growth-pulse.md](growth-pulse.md). Marketing channel reports are in [campaign-performance-report.md](campaign-performance-report.md).

## Procedure

1. Gather. The metrics for the period, the comparison values (prior period, same period last year, target) and segment splits. When nothing is connected, ask once for a pasted table or export, plus known events in the period (launches, outages, campaigns, holidays). Headless with no data, stop and say what is needed rather than inventing values.
2. Settle the period and the comparison. Default to the last closed week or month against the prior one, plus the same period last year where seasons matter. Never compare a partial period to a full one without saying so.
3. Organize by hierarchy. North star first, then the five to seven health metrics, then diagnostics only where they explain a movement. If no hierarchy exists, propose one from [metric-frameworks.md](metric-frameworks.md) and state it.
4. For each key metric, record current value, direction against prior period, distance to target, whether the change is speeding up or slowing down, and any sudden jump or fall.
5. Separate signal from noise. Small moves inside the normal week-to-week range are noise. Look at at least 8 to 12 points of history before calling a trend, and compare a move to its usual size (see [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md)).
6. Explain meaningful moves. Check known events, correlated metrics, leading indicators that moved earlier, and segment splits. An aggregate move driven by one cohort or one channel is the most common story. Say how sure you are. A metric that moved at the same time as an event did not necessarily move because of it.
7. Write the review in the shape below. Lead with the "so what".
8. End with at least one action. A review that leads to no decision was not useful.

## Review shape

```
## [Product or area] metrics review, [period]

Summary
[Two or three sentences. Overall health, the most notable change, the key callout.
The reader gets the story in thirty seconds.]

Scorecard
| Metric | Current | Previous | Change | Target | Status |
|--------|---------|----------|--------|--------|--------|
| [north star] | | | +x% | | On track / At risk / Miss |

Trends worth discussing
- [Metric]: what happened, how big, likely why (known event, correlated metric,
  segment), and whether it looks like a one-off or a sustained trend.

Bright spots
- Metrics beating target, positive trends to sustain, segments or features doing well.

Areas of concern
- Metrics missing target or trending down, early warnings, places we cannot see well.

Recommended actions
- Investigate: [what, owner, by when]
- Experiment: [hypothesis to test]
- Invest: [what is working and deserves more]
- Monitor: [alert to set, threshold]

Context and caveats
- Known data quality issues, events that hurt comparability, metrics we should
  track but do not yet.
```

Status words. On track means meeting or beating target. At risk means below target but within an agreed tolerance. Miss or off track means clearly below. Write the tolerance down, such as "at risk within 5 percent of target", so status is computed, not felt. If colors are used, never rely on color alone. Put the word in the cell.

When a metric misses, recommend what to do about it. Reporting the miss alone hands the work back to the reader.

## Cadences

| Review | Length | Who | What to cover | Typical outcome |
|---|---|---|---|---|
| Weekly check | 15 to 30 minutes | Product manager, maybe the engineering lead | North star week over week, notable health metric moves, running experiments and their significance, anomalies, alerts that fired | Investigate what looks off, otherwise note and move on |
| Monthly review | 30 to 60 minutes | Product team and key stakeholders | Full scorecard with month over month trends, progress to quarterly targets, cohort comparison, adoption of recent launches, segment divergence | One to three areas to investigate or invest in, priorities updated |
| Quarterly business review | 60 to 90 minutes | Product, engineering, design, leadership | Goal or OKR scoring, quarter trends for all health metrics, year over year, competitive and market context, what worked and what did not | Next quarter's goals and strategy changes |

Match the update cadence of each dashboard to the decision cadence. Paid spend may need daily checks. Content and retention change slowly enough for weekly or monthly.

## Dashboard design

Start from the question the dashboard answers and the decisions it supports, then work back to the data.

Principles.

1. Hierarchy. The most important metric is the most prominent. North star at the top, health metrics next, diagnostics on drill-down.
2. Context on every number. Current value, a comparison (prior period, target or benchmark) and the trend direction.
3. Few metrics. Five to ten. Everything else goes in a detailed report. If it needs scrolling, cut.
4. One time period for the whole view. Mixing daily and monthly figures confuses.
5. Status at a glance, as a word and a color.
6. Only metrics the audience can act on.
7. One audience per dashboard. Executives, product managers and engineers need different views.
8. Definitions beside the charts, releases annotated on time series, threshold bands where risk matters, and a short "what changed" note.
9. Group by funnel stage or by business question.

Layout, top to bottom.

1. North star with its trend line and target.
2. Health metric scorecard with current value, change, target and status.
3. The key funnel, showing drop-off at each stage.
4. Running experiments and recent launches with early numbers.
5. Drill-down area with diagnostics, segment splits and detailed time series.

Anti-patterns.

- Vanity metrics that only rise, such as all-time signups.
- No comparison, a number alone.
- Stale dashboards nobody has checked in months. Remove or refresh them.
- Output metrics, such as tickets closed, in place of user and business outcomes.
- One dashboard for every audience.

For chart choice and drawing, see [charts-and-visualization.md](charts-and-visualization.md).

## Writing rules

- Numbers lead and words follow. Not "engagement is healthy" but "WAU 12,400, up 6 percent on last month".
- Every number carries its comparison. If there is no baseline, write "no prior baseline" instead of leaving it out.
- Name the specific segment, feature or channel that drove a move.
- Attribution is uncertain. Write "likely" and give the evidence, or say the cause is unknown.
- If nothing moved, say it is steady. Do not manufacture drama.

## Cases to cover

- A release, outage, holiday or campaign in the period. Note it in caveats and avoid reading its effect as a trend.
- A metric definition changed in the period. Mark the break and do not compare across it.
- Tracking broke for some days. Exclude or flag those days.
- Targets were never set. Show prior period and trend, and propose a target with its baseline.
- A flat total hides one segment up and another down. Show the split.
- The period is not over. Compare like with like, such as month to date against the same days last month.
- Too little history for a trend. Say so and treat any forecast as low confidence.

## Check

- The summary gives the story in under thirty seconds and leads with the most important change.
- Every scorecard row has current, previous, change, target and status, with status computed from a written rule.
- Each explained move names its evidence and how sure you are.
- At least one action with an owner.
- Caveats list data issues and events that hurt comparability.

## Related

- [metric-frameworks.md](metric-frameworks.md) shares "kpi" and "north star". What belongs on the scorecard.
- [product-analytics.md](product-analytics.md) shares "dashboard" and "cohort". Product health views.
- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md) shares "trend analysis" and "anomaly". Telling a real move from noise.
- [answering-data-questions.md](answering-data-questions.md) shares "why did it drop". Deeper investigation of one movement.
- [campaign-performance-report.md](campaign-performance-report.md) shares "qbr". The marketing version of the review.
- [business-pulse.md](business-pulse.md) shares "scorecard". The small business snapshot with thresholds.
- [charts-and-visualization.md](charts-and-visualization.md) shares "dashboard". Drawing the charts.
- [status-updates.md](../work-writing/status-updates.md) shares "status report". Writing the update that carries these numbers.
