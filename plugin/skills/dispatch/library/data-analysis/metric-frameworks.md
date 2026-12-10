# Metric frameworks and definitions

Picks the metrics that matter for a product or business, arranges them into a north star, health metrics and diagnostics, writes each one down precisely, and sets targets and alerts that lead to action.

Keywords: north star metric, input metrics, kpi, key performance indicator, metric hierarchy, aarrr, pirate metrics, heart framework, goals signals metrics, okr, objectives and key results, metric definition, target setting, vanity metrics, guardrail metric, leading indicator, lagging indicator, alerting, 핵심 지표, 북극성 지표, 노스스타 지표, KPI 설정, 지표 체계, 해적 지표, OKR, 목표 설정, 허영 지표, 선행 지표

## When to open this

- Someone asks what to measure, wants KPIs for a product or a team, or wants a dashboard and nobody has agreed on the metrics yet.
- A metric is argued about because two people compute it differently.
- Targets or OKRs need numbers, or alerts need thresholds.
- A review shows numbers moving with no one able to say which one matters.

For how to read the numbers once they exist, open [product-analytics.md](product-analytics.md) and [metrics-review.md](metrics-review.md). Subscription revenue metrics such as MRR, churn, LTV and CAC payback live in [saas-metrics.md](saas-metrics.md).

## Procedure

1. Name the decision. Write down who will look at these metrics, how often, and what they will do differently when a number moves. A metric with no decision attached is decoration.
2. Find the product's stage and model. Pre product-market fit, growth, or mature. Subscription, marketplace, transaction, content, or tool. The stage changes which metrics lead.
3. Pick a framework from the selection table below. Default to a north star with `AARRR` stages under it when nobody has stated a preference, and say so in the report.
4. Choose one north star, then five to seven health metrics, then the diagnostics you drill into. Stop there. More metrics mean less attention per metric.
5. Write a definition card for every metric (template below). Agree it with the owner before computing anything.
6. Get a baseline from at least a few closed periods before setting a target.
7. Set targets, owners, thresholds and a decision rule for each metric.
8. Decide alerts only for metrics where someone will act within a day.
9. Record the whole set in one place, with the date it was agreed, so the next run reuses it.

## The metric hierarchy

Three layers keep a metric set readable.

| Layer | How many | Purpose | Example |
|---|---|---|---|
| North star | One | The value the product delivers, in one number | Weekly active teams with three or more contributing members |
| Health metrics (L1) | Five to seven | One or two per lifecycle stage, so the whole journey is covered | Signup conversion, activation rate, week 4 retention, paid conversion, NPS |
| Diagnostics (L2) | As many as needed, off the main view | Explain why a health metric moved | Funnel step rates, feature adoption, segment splits, page load time, error rate |

### Choosing the north star

A good north star passes four tests.

- It rises when users get more value, not just when they show up.
- It predicts the business result that matters later, such as retention or revenue.
- The team can move it with its own work.
- Anyone in the company can say what it means and why it matters.

Examples by product type, to adapt, not to copy.

| Product type | North star example |
|---|---|
| Collaboration tool | Weekly active teams with three or more contributing members |
| Marketplace | Weekly completed transactions, or transactions per active buyer |
| Workflow software | Weekly active users or accounts completing the core workflow |
| Content product | Weekly engaged reading or viewing time, or hours of qualified consumption |
| Developer tool | Weekly deployments that use the tool |

Revenue is rarely a good north star for a product team. It lags value by months and moves for reasons the team does not control.

### Input metrics

The north star is an output. Under it sit the inputs the team can push directly. Typical inputs are acquisition quality, activation quality, depth of engagement and durability of retention. Write the tree out, for example "weekly active teams = new teams activated + returning teams retained + teams resurrected", so every input has an arithmetic link to the top.

### Health metrics by lifecycle stage

| Stage | Question | Metrics to pick from |
|---|---|---|
| Acquisition | Are new users finding us? | Signups or trial starts, visitor to signup rate, channel mix, cost per acquisition on paid channels |
| Activation | Do new users reach the value moment? | Activation rate, time to activate, setup completion, time to first value |
| Engagement | Do active users get value? | DAU, WAU, MAU, DAU to MAU ratio, core action frequency, session depth, feature adoption |
| Retention | Do they come back? | Day 1, 7, 30 and 90 retention, cohort curves, churn rate, resurrection rate |
| Monetization | Does value turn into revenue? | Free to paid conversion, MRR or ARR, ARPU or ARPA, expansion revenue, net revenue retention |
| Satisfaction | How do they feel? | NPS, CSAT, support ticket volume and resolution time, app store rating and review themes |

## Frameworks

### `AARRR` (pirate metrics)

Five stages of the journey, each with its own metrics.

1. Acquisition. How people discover the product. Signups, cost to acquire, conversion by channel.
2. Activation. The first meaningful value. Activation rate, time to first value.
3. Retention. Coming back. Day 7 or week 4 retention, rolling retained users.
4. Revenue. Capturing value. Paid conversion, ARPU, expansion revenue.
5. Referral. Growth from existing users. Referral rate, invite conversion, viral coefficient (K factor, the average number of new users each user brings in).

Best for growth loops and finding the stage that leaks.

### North star with inputs

One outcome number, its input tree, and health metrics as guardrails. Best for aligning several teams on one direction.

### `HEART`

A user experience framework with five dimensions.

| Dimension | What it captures | Example metrics |
|---|---|---|
| Happiness | Attitude and satisfaction | Survey satisfaction, NPS, perceived quality |
| Engagement | Depth and frequency of use | Actions per user per week, sessions per user |
| Adoption | New use of a product or feature | Share of eligible users who tried the feature |
| Retention | Return over time | Share still using after N weeks |
| Task success | Doing the job well | Completion rate, error rate, time on task |

Pair `HEART` with goals, signals and metrics. For each dimension that matters, write the goal (the outcome you want for the user), the signal (behavior or attitude that shows progress), then the metric (a number you can compute from that signal). Skip dimensions that do not apply.

### Picking one

| Situation | Framework |
|---|---|
| Early growth, finding the leaky stage | `AARRR` |
| Company-wide alignment on one outcome | North star with inputs |
| Improving the quality of an experience or a feature | `HEART` with goals, signals and metrics |
| An organization with teams at different maturity | North star at the top, `AARRR` as the operating layer |

### Worked example, a B2B workflow product

- North star. Weekly active accounts completing the core workflow.
- Acquisition. Qualified signups per week.
- Activation. Share of new accounts that complete setup within 7 days.
- Retention. Accounts still active in week 8.
- Revenue. Paid conversion and expansion rate.
- Referral. Share of invited teammates who activate.
- `HEART` for an onboarding redesign. Task success is onboarding completion rate, happiness is onboarding CSAT.

## Metrics by product stage

| Stage | Lead with | Why |
|---|---|---|
| Before product-market fit | Activation rate, week 1 retention, time to first value, interview evidence that the problem is solved | Retention tells you whether the product works. Growth spend before this wastes money. |
| Growth | Conversion at each funnel stage, monthly retained users, adoption among new cohorts, expansion or upsell signals | Efficiency of growth matters once the core retains. |
| Mature | Revenue retention, share of power users and depth of use, churn risk by segment, reliability and support deflection | Protecting and deepening the base. |

## Writing a metric definition

Every metric gets a card before anyone computes it. Two people with the same card must get the same number.

```
Metric:          Activation rate
Question:        Do new accounts reach first value fast enough?
Formula:         accounts that completed [activation event] within 7 days of signup
                 / accounts that signed up in the period
Unit and grain:  percent, per weekly signup cohort
Inclusions:      self-serve and sales-led accounts; excludes internal, test and bot accounts
Time zone:       UTC, signup timestamp decides the cohort
Source:          events table [name], accounts table [name]
Owner:           [person]
Target:          45 percent by end of Q3 (commit), 55 percent (stretch)
Threshold:       below 35 percent for two weekly cohorts in a row
Decision rule:   if below threshold, review onboarding funnel and recent releases within 2 days
Caveats:         cohorts younger than 7 days are pending, not zero
Agreed on:       [date], by [names]
```

Rules for the card.

- Spell out "active". A login, a page view and a core action tell different stories. Prefer the core action.
- Match the activity window to natural use. DAU for daily products such as messaging, WAU for weekly work tools, MAU for occasional products such as travel booking or tax software.
- A rate names its numerator and its denominator, and both come from the same population and the same closed window.
- Pair every count with a rate and every rate with its count.
- Write the date the definition was agreed. If it changes, note the change date, because trends across the change are not comparable.

## Defining activation

The activation event is the action that best separates users who stay from users who leave.

1. Take users who signed up long enough ago to judge retention, such as 60 to 90 days.
2. Split them into retained and churned at a fixed point, such as week 8.
3. List early actions (first session, first few days) and compare how often each group did them.
4. Pick an action that is far more common among retained users, that a new user can reach in the first session or first few days, and that the team can design toward. Examples are creating a first project, inviting a teammate, completing a first workflow, connecting an integration.
5. Treat it as a hypothesis. Users who chose to do the action may differ from those who did not, so confirm with an experiment that pushing more users to it lifts retention. See [ab-test-design.md](ab-test-design.md).

## Setting targets

Set each target from five inputs, and write them down next to the number.

- Baseline. The current value over several closed periods. No reliable baseline, no target yet.
- Benchmark. What comparable products reach, treated as rough context only.
- Trajectory. The current trend. If the metric already improves 5 percent a month, a 6 percent target asks for almost nothing.
- Effort. Bigger investment behind a metric justifies a bigger target.
- Confidence. Set two numbers, a commit you expect to hit and a stretch you might.

## OKRs

- An objective is qualitative, memorable and time-bound, usually a quarter.
- Two to four key results per objective. Each is a number with a target and a date, and measures an outcome (user behavior, business result), not an output (features shipped, tickets closed).
- Two or three objectives are plenty.
- For stretch OKRs, about 70 percent achievement counts as success. If you are sure to hit all of them, they are not ambitious.
- Check at mid-period and move effort if a key result is clearly off.
- Grade honestly at the end on a 0 to 1 scale. Roughly 0 to 0.3 missed, 0.4 to 0.6 progress, 0.7 to 1.0 achieved.

Example.

```
Objective: Make the product part of the daily workflow
  KR1: DAU to MAU ratio from 0.35 to 0.50
  KR2: Day 30 retention of new users from 40% to 55%
  KR3: Three core workflows above 80% task completion
```

## Decision rules and ownership

Every metric that sits on a dashboard gets four things. A target, a threshold, one owner, and an "if below X, then Y" rule. A KPI without a decision rule is tracked and ignored.

## Alerts

- Threshold alerts fire when a value crosses a line, such as error rate above 1 percent or conversion below 5 percent.
- Trend alerts fire on a sustained decline over several days or weeks.
- Anomaly alerts fire when a value leaves its expected range for that weekday and season.

Alert hygiene.

- Alert only on what someone can act on.
- Give each alert one owner and a severity. Not every alert is urgent.
- Review alert history monthly. Too many false alarms and people ignore all of them.

## Vanity metrics and other traps

| Trap | Why it misleads | Do instead |
|---|---|---|
| Cumulative totals such as total signups ever or total page views | They only go up | Use rates and counts per period |
| Acquisition without activation | Many signups can hide that nobody gets value | Pair acquisition with activation and retention |
| Output metrics such as tickets closed or PRs merged | They measure activity, not results | Measure user and business outcomes |
| Blended averages across segments | One segment growing can hide another shrinking | Segment by cohort, plan, channel, region |
| Week over week only | Seasonality and holidays look like trends | Add the same period last year where seasons matter |
| Too many metrics | Nobody knows which one matters | One north star, five to seven health metrics |
| A metric no one owns | Nobody acts when it moves | One owner per metric |

## Cases to cover

- Two teams use the same metric name with different formulas. Write both cards, pick one, rename the other.
- The definition changed mid-period. Mark the break on charts and do not compare across it without restating history.
- A metric can be gamed, such as activation counted on a trivial action. Add a guardrail metric that would catch gaming.
- Low volume. A weekly rate over 30 users swings wildly. Use a longer window or show counts.
- A north star that a marketing push can inflate without more value. Add a quality condition, such as "with three or more contributing members".
- Nobody is available to agree definitions. Use the standard definitions above, state them in the report, and flag them for confirmation.

## Check

- One north star, five to seven health metrics, diagnostics off the main view.
- Every metric has a written card with formula, grain, window, inclusions, time zone, source and owner.
- Every target has a baseline and states commit and stretch.
- Every dashboard metric has a threshold and a decision rule.
- No cumulative or output metric sits where an outcome metric should.

## Related

- [product-analytics.md](product-analytics.md) shares "activation" and "retention". How to compute and read them.
- [metrics-review.md](metrics-review.md) shares "kpi" and "dashboard". Running the recurring review on these metrics.
- [saas-metrics.md](saas-metrics.md) shares "arr" and "nrr". Subscription revenue formulas.
- [ab-test-design.md](ab-test-design.md) shares "guardrail metric". Proving a lever moves a metric.
- [event-tracking-plan.md](event-tracking-plan.md) shares "activation event". Making sure the events behind a metric exist.
- [measurable-goal.md](../brainstorm/measurable-goal.md) shares "set a goal" and "목표 설정". Turning a vague goal into a number.
