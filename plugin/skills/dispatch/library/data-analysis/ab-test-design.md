# A/B test design

Plans an A/B, A/B/n or multivariate test before launch, with a written hypothesis, frozen metrics, a sample size and duration, a stopping rule and a pre-launch check, so the result can be trusted.

Keywords: a/b test, ab test, split test, experiment design, multivariate test, mvt, a/b/n, hypothesis, primary metric, guardrail metric, sample size, minimum detectable effect, mde, test duration, traffic allocation, holdout, stopping rule, pre-registration, experiment prioritization, AB 테스트, 실험 설계, 가설, 표본 크기, 최소 검출 효과, 테스트 기간, 트래픽 배분, 가드레일 지표

## When to open this

- Someone wants to test a change, asks how long to run a test, or asks what to test first.
- A debate about two headlines, layouts or prices could be settled by a test instead of opinion.
- A conversion rate is shared with a question about how to improve it.

The statistics of reading a finished test (p-value, interval, sample ratio mismatch, peeking, multiple comparisons) are in [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md). Writing up and logging the result is in [ab-test-readout-and-records.md](ab-test-readout-and-records.md). Running many tuning rounds on a number is `experiment-loop`.

## Procedure

1. Gather context. What should improve, the change being considered and why, the baseline rate of the exact metric on the exact page or flow, eligible traffic per day, earlier tests in the area, tools and constraints.
2. Write the hypothesis (formats below). Reject "let us see what happens".
3. Choose the test type.
4. Freeze the metrics. One primary, a few guardrails, secondary for diagnosis only.
5. Set the minimum detectable effect from business value, not hope.
6. Compute sample size and duration. If the duration is too long, use the options under "When traffic is too low".
7. Decide allocation, randomization unit and exposure.
8. Write the stopping rule.
9. Run the pre-launch check.
10. Launch, monitor only for breakage and guardrails, and do not read the primary metric early.

## Hypothesis

Two equivalent formats. Use either, and include every part.

```
If we [change], then [metric] will [direction and size], because [mechanism].
```

```
Because [observation or data], we believe [change] will cause [outcome]
for [audience]. We will know it is true when [metric moves by at least X].
```

Weak. "Changing the button color might increase clicks."

Strong. "Because heat maps and feedback show users miss the signup button, we believe a larger button in a contrasting color will raise clicks from page view to signup start by at least 15 percent for new visitors."

Hypothesis checklist.
- Names the change and the audience.
- Names a measurable metric and the expected direction and minimum size.
- Gives a plausible reason grounded in evidence.
- Says what result would count as failure.

## Test types

| Type | What it is | Traffic needed | Use when |
|---|---|---|---|
| A/B | Control and one variant, one change | Moderate | Most decisions |
| A/B/n | Control and several variants | Higher, each extra arm needs its own sample | Comparing a few strong options |
| Multivariate | Several changes in all combinations | Very high | Interactions matter and traffic is plentiful |
| Split URL | Variants on different URLs | Moderate | Whole page redesigns |
| Holdout | A share of users never gets the change | Depends on effect | Measuring the lift of a broad change, a feature or a channel over time |

Test one change at a time where possible. Several changes in one variant tell you the bundle won, not which part. Make the change bold enough to have a chance of a detectable effect.

What to vary. Headlines and copy (angle, value, specificity, tone), visual design (layout, hierarchy, images), call to action (wording, size, placement, number), content (what is included, order, amount, proof).

## Metrics

- Primary. One metric that decides ship or not, tied to the hypothesis and to user and business value.
- Guardrails. Things that must not get worse, such as error rate, latency, refunds, support tickets, unsubscribes, a churn proxy. Write the breach threshold that pauses the test.
- Secondary or diagnostic. Explain why the primary moved. Never the decision gate unless named in advance.
- Pricing page example. Primary is plan selection rate. Secondary are time on page and plan mix. Guardrails are support tickets and refund rate.
- For activation or onboarding tests, judge on retention as well as the activation rate.

## Sample size

Inputs. Baseline rate of the exact metric, the minimum detectable effect (absolute points or relative lift), alpha (usually 0.05, two-sided) and power (usually 0.80).

Per variant, for two proportions, alpha 0.05 two-sided, power 0.80, relative lift. Computed in Python with the pooled normal approximation (no continuity correction). The simpler unpooled formula in [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md) gives numbers within a few users of these.

| Baseline | 5 percent lift | 10 percent lift | 20 percent lift | 50 percent lift | 100 percent lift |
|---|---|---|---|---|---|
| 1 percent | 637,010 | 163,095 | 42,693 | 7,750 | 2,319 |
| 3 percent | 207,938 | 53,211 | 13,914 | 2,518 | 749 |
| 5 percent | 122,124 | 31,234 | 8,158 | 1,471 | 435 |
| 10 percent | 57,763 | 14,751 | 3,841 | 686 | 199 |
| 20 percent | 25,583 | 6,510 | 1,683 | 294 | 82 |

Disagreement noted. One source table listed figures about two to two and a half times larger (for example 380,000 per variant for 1 percent baseline and a 10 percent lift). Those do not match the standard formula, its own source's other table, or common online calculators, so the computed values above are used.

Other checks from the same calculation. Baseline 12 percent, detect plus 2 points absolute, needs 4,438 per variant. Baseline 10 percent, plus 1.5 points, needs 6,693. Raising power to 0.90 at 5 percent baseline and 10 percent lift needs 41,813 instead of 31,234. Loosening alpha to 0.10 needs 24,603, at the cost of more false positives, so document it.

```python
from statistics import NormalDist
from math import sqrt, ceil

def n_per_variant(p1, rel_lift=None, abs_lift=None, alpha=0.05, power=0.80):
    p2 = p1 * (1 + rel_lift) if rel_lift is not None else p1 + abs_lift
    za = NormalDist().inv_cdf(1 - alpha / 2)
    zb = NormalDist().inv_cdf(power)
    pbar = (p1 + p2) / 2
    num = (za * sqrt(2 * pbar * (1 - pbar)) + zb * sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2
    return ceil(num / (p2 - p1) ** 2)

print(n_per_variant(0.05, rel_lift=0.10))   # 31234
```

More than two arms. Each arm needs its own sample, and comparing several variants to control needs a stricter alpha. With a Bonferroni split of alpha across the comparisons, at 5 percent baseline and 10 percent lift, the total sample against a plain A/B is about 1.8 times for three arms, 2.7 times for four and 3.6 times for five. With five or more arms, cut variants.

Segments. If you plan to read a segment, such as mobile only, size the test for the smallest planned segment.

## Duration

```
days = sample per variant x number of variants / (eligible daily traffic x share exposed)
```

Examples. 31,234 per variant, two variants, 2,000 eligible visitors a day, all exposed, gives about 31 days. 15,000 per variant, two variants, 500 a day with half exposed, gives 120 days, too long.

Rules.
- Run at least one full week to cover weekday patterns, even if the sample arrives sooner. Two full business cycles for business audiences, and through a payday cycle for consumer purchases.
- Avoid running beyond about four to eight weeks. Cookies churn, outside events pile up, and the slot blocks other tests.
- Feasibility. Under 14 days is usually easy. Up to 30 days is fine for high-impact tests. Over 60 days, consider the options below.

## When traffic is too low

1. Accept a larger minimum effect, such as 20 percent or more, and make the change bolder.
2. Loosen alpha to 0.10, and document the higher false positive risk.
3. Cut to the single most promising variant.
4. Pool similar pages into one test.
5. Test higher in the funnel, where traffic is larger, with a metric that leads the outcome.
6. Run longer, within the limits above.
7. Do not test. Decide from qualitative evidence and monitor after release.

## Allocation and randomization

| Split | When |
|---|---|
| 50/50 | Default for A/B |
| 90/10 or 80/20 | Limit exposure to a risky variant, at the cost of a longer test |
| Ramp up | Start small for technical safety, then move to the planned split before counting |

- Randomize by user, not session, so a person sees one version on every return.
- Keep exposure balanced across time of day and week.
- Do not add new traffic sources mid-test.
- When users affect each other (team features, marketplaces), randomize by cluster such as team or city.
- Client-side tools change the page after load and can flicker. Server-side assignment avoids flicker but needs engineering work.

## Stopping rule

Write before launch. Fixed sample size per group, minimum duration, and guardrail breach thresholds that pause the test. No peeking with fixed-horizon statistics. If early looks are a must (risky changes, time pressure), use a sequential method designed for repeated looks and accept a somewhat larger sample. Never change the success metric, the variants or the targeting mid-test.

## Pre-launch check

- Hypothesis written and reviewed.
- Primary, guardrail and secondary metrics frozen, each trackable.
- Sample size and duration computed and approved.
- Variants built as specified and checked on all target devices and browsers.
- Tracking verified in every variant, see [event-tracking-plan.md](event-tracking-plan.md).
- Assignment checked. Users land in the right arm and stay there.
- Rollback plan written.
- Stakeholders told and an analysis date booked.

During the test, watch only for breakage, sample ratio and guardrails. Note outside events such as holidays, outages and promotions.

## Prioritizing tests

Score candidates with `ICE` (impact, confidence, ease, each 1 to 10). Sources combine the three as an average or as the product divided by 10. Pick one, use it for the whole backlog, and say which. A weighted scorecard is the alternative, for example impact 30 percent, confidence 25, ease 20, risk if wrong 15, strategic fit 10, each scored 1 to 5.

Keep a hypothesis bank with id, page or area, observation, hypothesis, potential impact and status, so ideas wait in one place.

## Common mistakes

- No hypothesis, or a change too small to detect.
- Several changes in one variant.
- Stopping early on a spike, or changing anything mid-test.
- Underpowered tests read as "no effect".
- Baseline taken from a site-wide average instead of the tested page.
- Cherry-picking segments afterwards.
- Ignoring sample ratio mismatch or tracking drift.

## Cases to cover

- Pricing tests. Add refund and support guardrails, and check legal limits on showing different prices.
- Novelty effects in interface tests. Plan a longer run or a re-check of returning users.
- Email tests. Randomize recipients, keep send time equal, and avoid open rate as the primary metric because machine opens inflate it.
- Holdouts for features or channels that cannot be split per page view.
- Nobody to approve the plan in a headless run. Use the defaults above (alpha 0.05, power 0.80, 50/50, at least one week) and state them.

## Check

- Hypothesis has change, audience, metric, size, reason and failure condition.
- One primary metric, guardrails with pause thresholds.
- Sample size and duration computed from the right baseline and shown.
- Stopping rule written before launch.
- Pre-launch check complete.

## Related

- [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md) shares "sample size" and "power". The statistics behind this plan.
- [ab-test-readout-and-records.md](ab-test-readout-and-records.md) shares "a/b test". Reading and recording the result.
- [modeling-and-causal-inference.md](modeling-and-causal-inference.md) shares "holdout". Causal estimates when a test is not possible.
- [funnel-analysis.md](funnel-analysis.md) shares "prioritization". Choosing which stage to test.
- [metric-frameworks.md](metric-frameworks.md) shares "guardrail metric". Choosing metrics that resist gaming.
- [event-tracking-plan.md](event-tracking-plan.md) shares "tracking". Making sure the test is measured.
