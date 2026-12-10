# Product analytics

Computes and reads activation, engagement, retention, cohorts and feature adoption from event data, and turns the curves into one product action per risk or opportunity.

Keywords: product analytics, cohort analysis, retention curve, retention matrix, cohort table, activation rate, time to value, dau, wau, mau, stickiness, dau/mau, feature adoption, engagement, churn, resurrection, power users, event data, 코호트 분석, 리텐션, 잔존율, 재방문율, 활성 사용자, 활성화율, 기능 채택률, 고착도, 이탈률, 제품 분석

## When to open this

- A question about whether users stay, come back, or use a feature.
- A new release needs an adoption readout.
- Someone quotes one retention number and wants to know if it is good.
- Activation or engagement dropped and the cause is unknown.

Metric choice and definitions are in [metric-frameworks.md](metric-frameworks.md). Stage-by-stage funnel work is in [funnel-analysis.md](funnel-analysis.md). Subscription revenue retention (`NRR`, `GRR`) is in [saas-metrics.md](saas-metrics.md).

## Procedure

1. Frame the question and the decision. "Is the new onboarding working?" needs cohorts split at the release date. "Which plan retains best?" needs cohorts split by plan.
2. Confirm the event data. One row per user per event with a user id, an event name and a timestamp, plus the anchor date per user (signup, activation or first purchase). Check the events you need actually exist and fire once per action, see [event-tracking-plan.md](event-tracking-plan.md).
3. Write the definitions. Anchor event, what counts as retained (any activity, a core action, a repeat purchase), the period grain (day, week, month) and the time zone. Default when nobody says otherwise: anchor is signup, retained means did the core action in that period, grain is weekly, UTC. State the defaults in the report.
4. Exclude internal, test and bot users, and log how many rows that removed.
5. Build the cohort matrix (code below). Rows are cohorts, columns are age in periods, cells are the share of the cohort retained.
6. Blank the cells a cohort has not fully reached yet. A young cohort's empty future is pending, not churn.
7. Read curve shapes, not single cells (guide below). Compare cohorts before and after releases.
8. Segment. Plan, channel, region, platform, company size, and whether users did the activation action. Check each segment's count before trusting its curve.
9. Connect movements to the release and campaign timeline. Mark releases on the charts.
10. Propose one product action per major risk or opportunity, with the number behind it.

## Engagement metrics

- DAU, WAU and MAU count unique users who did a qualifying action in a day, a rolling 7 days or a rolling 28 to 30 days. Write which window you used.
- Stickiness is DAU divided by MAU, the share of monthly users who show up on an average day. As a rough rule, above 0.5 suggests a daily habit and below 0.2 suggests occasional use. Judge it against how often the product is meant to be used, since a tax tool should not be daily.
- Core action frequency counts how often the action that delivers value happens per active user.
- Session depth counts what users do per session.
- Power users. Plot the distribution of active days per user over the last 28 or 30 days (often called an L28 or L30 histogram). A bump at the high end means a group of committed users. A curve that only falls means use is shallow.
- The trend matters more than the level. Split by user type, because power users and casual users behave differently.

## Retention

Of the users who started in period X, the share still active in period Y.

| Checkpoint | What it tells you |
|---|---|
| Day 1 | Was the first experience good enough to return |
| Day 7 | Did a habit start |
| Day 30 | Is the user retained beyond the first month |
| Day 90 | Is this a durable user |

Choose the kind of retention on purpose.

- Classic (on day N or in week N). Active in exactly that period. The default for cohort matrices.
- Range (in week N). Active at any time during that period.
- Rolling or unbounded (on or after day N). Active on that day or any later day. Always higher than classic, so never compare the two.

Churn is the share of users or revenue lost per period. Resurrection is the share of churned users who come back. Both need a written rule for when a user counts as churned, such as 30 days with no core action.

## Building the cohort matrix

Input is a CSV with one row per user per active date.

```csv
user_id,signup_date,activity_date
u1,2026-01-05,2026-01-05
u1,2026-01-05,2026-01-13
u2,2026-01-06,2026-01-06
```

```python
import sys
import pandas as pd

df = pd.read_csv(sys.argv[1], parse_dates=["signup_date", "activity_date"], dtype={"user_id": str})
# weekly cohorts anchored on Monday, age in whole weeks since signup
df["cohort"] = df["signup_date"].dt.to_period("W-SUN").dt.start_time
df["age_week"] = (df["activity_date"] - df["signup_date"]).dt.days // 7
size = df.groupby("cohort")["user_id"].nunique()
active = df.groupby(["cohort", "age_week"])["user_id"].nunique().unstack(fill_value=0)
retention = active.div(size, axis=0).round(3)
# blank out cells that not every member of the cohort has reached yet
as_of = df["activity_date"].max()   # better, the date the data was extracted
last_signup = df.groupby("cohort")["signup_date"].max()
max_age = (as_of - last_signup).dt.days // 7
for c in retention.index:
    retention.loc[c, retention.columns > max_age[c]] = float("nan")
print(size)
print(retention)
```

Tested with pandas 2.2 on a small sample. Notes on it.

- IDs are read as text so leading zeros survive.
- Users with no activity row at all after signup still need a signup row, or the cohort size undercounts them. Build `size` from the user table when you have one.
- Week 0 is the signup week and is near 100 percent by construction. Read from week 1 on.
- Show cohort size beside each row. A cohort of 40 users swings 2.5 points per user.
- A heat map of the matrix reads well. See [charts-and-visualization.md](charts-and-visualization.md).

## Reading the curves

| Shape | Likely meaning | Where to look |
|---|---|---|
| Sharp early drop, then a low plateau | Onboarding mismatch or weak first value | First session, setup steps, the activation event |
| Moderate drop, then a stable plateau | A healthy core with predictable churn | Grow the top, protect the plateau |
| Steady decline with no plateau | Engagement problem, value fades | Depth of use, repeat triggers, missing features |
| Flattening at a very low level | Occasional use, or the wrong value metric | Check whether "retained" matches natural use frequency |
| Newer cohorts above older ones | Recent product or positioning changes are working | Confirm the timing matches the change |
| Newer cohorts below older ones | Acquisition quality fell, or a release hurt | Split by channel, then by release date |
| A smile (curve rises later) | Users return after a gap, often seasonal or resurrection campaigns | Check resurrection rate and campaigns |

Compare curves, not a single point. "30 day retention is 20 percent" means little without the shape and the comparison.

## Activation analysis

- Track activation rate and median time to activate for every signup cohort.
- Compare retention of users who activated against those who did not. A big gap supports the activation definition, but it is selection, not proof. Users who chose to activate may differ in ways that also drive retention.
- Test activation changes with an experiment and judge them on retention, not only on the activation rate, see [ab-test-design.md](ab-test-design.md).

## Feature adoption

| Metric | Definition |
|---|---|
| Exposure | Users who could see or use the feature (eligible) |
| First-use adoption | Users who used it at least once, divided by eligible users |
| Repeat adoption | Users with two or more uses, divided by users with a first use |
| Sustained adoption | Users who used it in 3 of the last 4 weeks, divided by eligible users |
| Time to adoption | Median days from eligibility to first use |
| Outcome link | Retention or conversion of adopters against comparable non-adopters |

Rules.

- Use eligible users as the denominator, never all users. A feature limited to one plan cannot reach users on other plans.
- First use alone is curiosity. Repeat and sustained use show value.
- The outcome link is correlation. Heavy users adopt more features, so adopters retain better even if the feature does nothing. Compare within similar users, or test.

## Product dashboards, three layers

| Layer | Holds |
|---|---|
| Executive | Five to seven directional metrics led by the north star, each with target and trend |
| Product health | Acquisition funnel by channel, activation funnel with drop-off, cohort retention heat map and curves, adoption spread, reliability tied to user outcomes |
| Feature | Exposure, first use, repeat use, time to adoption, impact on retention or conversion |

Useful views. Weekly cohort retention heat map, funnel step waterfall, segment comparison (such as small business against enterprise), new against returning users. Annotate releases on every time chart, show the metric definition beside each chart, add a short "what changed" note, and keep one decision horizon per dashboard. More on dashboard layout in [metrics-review.md](metrics-review.md).

Example executive block.

| KPI | Current | Target | Delta | Owner | Action |
|---|---:|---:|---:|---|---|
| North star | | | | | |
| Activation rate | | | | | |
| Week 8 retention | | | | | |
| Paid conversion | | | | | |

## Anti-patterns

| Anti-pattern | Fix |
|---|---|
| Vanity metrics, such as page views or total signups with no activation context | Pair acquisition with activation and retention |
| One retention number with no curve | Show curves across cohorts |
| Thirty metrics on one screen | Five to seven at the executive layer, feature metrics on feature views |
| A KPI with no threshold or action | Target, threshold, owner and an "if below X, then Y" rule |
| Blended averages across segments | Segment by cohort, plan, channel or region |
| This week against last week only | Add the same period last year when seasons matter |
| Defining a segment by the outcome, such as "users who stayed 90 days use feature X more" | Survivors have had more time to use everything. Compare at equal age. |

## Cases to cover

- Users who signed up but never did anything are missing from the activity table. Take cohort sizes from the user table.
- Time zones move late-night activity into the next day. State the zone.
- Reactivated accounts, merged accounts and shared logins distort user counts. Decide whether you count people or accounts.
- Tracking changed or broke in the window. Find the date and do not read a trend across it.
- Bot or internal traffic inflates early cohorts. Exclude and log.
- Mobile and web counted as separate users when identity is not joined. Say so if it cannot be fixed.
- Seasonal cohorts, such as holiday signups, retain differently. Compare to the same season last year.

## Check

- The definitions of anchor, retained, grain and time zone are in the report.
- Cohort sizes are shown and young cells are blank, not zero.
- Curves are compared across cohorts and segments, with releases marked.
- Every adoption rate uses eligible users as its denominator.
- Each finding ends in one proposed action with its number.

## Related

- [metric-frameworks.md](metric-frameworks.md) shares "activation rate" and "north star". Choosing and defining the metrics.
- [funnel-analysis.md](funnel-analysis.md) shares "funnel". Stage conversion and bottlenecks.
- [metrics-review.md](metrics-review.md) shares "dashboard". The recurring review and dashboard layout.
- [saas-metrics.md](saas-metrics.md) shares "churn" and "retention". Revenue retention and churn formulas.
- [sales-pipeline-forecast.md](sales-pipeline-forecast.md) shares "cohort". Leaking revenue cohorts.
- [charts-and-visualization.md](charts-and-visualization.md) shares "heatmap". Drawing the cohort heat map.
- [people-analytics.md](people-analytics.md) shares "retention". The same cohort logic applied to employees.
