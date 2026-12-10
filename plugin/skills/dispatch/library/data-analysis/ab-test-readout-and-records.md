# A/B test readout and records

Reads a finished test into a ship, iterate or reject decision with its effect size and interval, and records it in templates that build a team's memory of what was tried.

Keywords: a/b test results, test readout, experiment readout, did the test win, statistical significance, practical significance, lift, confidence interval, inconclusive test, novelty effect, primacy effect, segment analysis, test documentation, experiment log, test repository, stakeholder update, AB 테스트 결과, 실험 결과 해석, 유의미한 차이, 리프트, 실험 기록, 실험 보고서, 신뢰구간

## When to open this

- A test finished, or someone asks "did it win".
- A result must be written up for stakeholders or logged.
- An inconclusive or mixed result needs a decision anyway.

The test math (choosing the test, sample ratio mismatch, peeking, corrections for many metrics) is in [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md). Planning is in [ab-test-design.md](ab-test-design.md).

## Readout procedure

1. Did it reach the planned sample and duration? If not, label every number preliminary.
2. Check quality before results. Sample ratio matches the planned split, assignment was stable, tracking worked in every arm, no outside event (holiday, outage, promotion) hit one arm, segments are balanced between arms.
3. Primary metric. Rate per arm with counts, absolute and relative difference, the confidence interval of the difference, and the p-value.
4. Practical significance. Compare the interval to the minimum effect that was worth detecting and to the cost of shipping.
5. Guardrails. Did any get worse beyond its threshold?
6. Secondary metrics. Do they tell a consistent story about why?
7. Segments. Only those planned in advance count as evidence. Others are leads for new tests.
8. Novelty and primacy. Compare early and late weeks, and new against returning users.
9. Decide with the table below and write it up.

## Quick computation

Standard library only, tested with Python 3.12.

```python
from statistics import NormalDist
from math import sqrt

def readout(n_a, x_a, n_b, x_b, alpha=0.05):
    pa, pb = x_a / n_a, x_b / n_b
    diff = pb - pa
    p = (x_a + x_b) / (n_a + n_b)                      # pooled rate for the test
    z = diff / sqrt(p * (1 - p) * (1 / n_a + 1 / n_b))
    p_value = 2 * (1 - NormalDist().cdf(abs(z)))
    se = sqrt(pa * (1 - pa) / n_a + pb * (1 - pb) / n_b)  # unpooled for the interval
    zc = NormalDist().inv_cdf(1 - alpha / 2)
    return dict(rate_a=pa, rate_b=pb, abs_diff=diff, rel_lift=diff / pa,
                p_value=p_value, ci=(diff - zc * se, diff + zc * se))

print(readout(10000, 500, 10000, 560))
```

Output. Control 5.0 percent, variant 5.6 percent, a 12 percent relative lift, p about 0.058, interval for the difference from about minus 0.02 to plus 1.22 points. The interval crosses zero, so this is inconclusive at alpha 0.05 even though the lift looks large. Report it that way.

## Interpreting

- A p-value is the chance of data at least this extreme if there were no real effect. It is not the chance the variant is better, and not the chance the result is random. A source that described 95 percent confidence as "under 5 percent chance the result is random" was corrected here.
- An interval that crosses zero means the direction is not established.
- A wide interval means low precision even when significant.
- Significant is not the same as worth it. Ask whether the effect pays for building and maintaining the change, and whether it moves a strategic metric.
- A non-significant result from an underpowered test says little. Report the effect sizes the test could and could not rule out.

| Result | Decision |
|---|---|
| Significant win, interval clears the minimum worthwhile effect, guardrails fine | Ship |
| Significant win but small, or a guardrail got worse | Iterate, or ship only if the trade is stated and accepted |
| Significant loss | Keep control and learn why |
| No significant difference, adequately powered | The change does not matter at the size you care about. Keep the simpler version. |
| No significant difference, underpowered | Inconclusive. More traffic, a bolder change, or decide on other evidence. |
| Mixed signals across metrics | Dig deeper, check segments planned in advance, consider a follow-up test |

Never present an inconclusive result as a win. Every test should still produce a learning.

## Novelty and primacy

A novelty effect is a short-lived lift because something is new. A primacy effect is the opposite, early resistance from users used to the old version. Run long enough for behavior to settle, look at returning users and later cohorts separately, and re-run high-stakes tests.

## Revenue impact estimate

Projected extra conversions equal the absolute lift times the yearly eligible traffic. Projected revenue equals that times value per conversion. Use the lower end of the interval for a cautious figure, state the confidence as high, medium or low, and expect real-world lift to be smaller than the test showed, because winners are selected partly on luck.

## Results template

```markdown
# A/B test results: [name]

| Item | Value |
|---|---|
| Test id | |
| Dates and duration | |
| Result | Win / Loss / Inconclusive |
| Decision | Ship / Keep control / Iterate / Re-test |

## Hypothesis
[copied from the plan]

## Sample
| Arm | Target | Actual | Percent of target |
|---|---|---|---|

## Primary metric: [name]
| Arm | Rate | 95% interval | Change vs control |
|---|---|---|---|
p = [ ], practical significance: [does the lift matter for the business]

## Secondary and guardrail metrics
| Metric | Control | Variant | Change | Significant or concern |
|---|---|---|---|---|

## Segments (planned in advance)
| Segment | Control | Variant | Lift |
|---|---|---|---|

## Interpretation
What happened, why we think it happened, caveats.

## Decision and timeline
## Learnings and next tests
## Impact estimate
Projected lift, projected business impact, confidence.

## Quality checks
- [ ] Planned sample reached
- [ ] At least one full business cycle
- [ ] No outside event distorted results
- [ ] Arms balanced, no sample ratio mismatch
- [ ] Reviewed by a second person
```

## Test log

One table for every test the team has run, so nobody re-runs a dead idea.

```markdown
| Id | Name | Page | Dates | Primary metric | Result | Lift | Link |
|---|---|---|---|---|---|---|---|
| 001 | Hero headline | Home | 1 to 15 Jan | CTR | Win | +12% | |
| 002 | Pricing table layout | Pricing | 10 to 31 Jan | Plan selection | Loss | -5% | |
| 003 | Signup form fields | Signup | 1 to 14 Feb | Completion | Inconclusive | +2% | |
```

## Short formats

Quick brief, for small tests.

```markdown
## [Test name]
What: [one sentence]
Why: [one sentence hypothesis]
Metric: [primary]
Duration: [weeks]
Result: [pending / win / loss / inconclusive]
Learning: [one line]
```

Stakeholder update while running. Status, days remaining, current sample as a share of target, observations described without any decision, next steps and dates for analysis, decision and rollout. Say plainly that early numbers are not results.

## Cases to cover

- The test was stopped early by someone. Report it as preliminary and say why it stopped.
- Sample ratio mismatch. Do not read the result, fix assignment or logging and re-run.
- A segment shows a big effect that was not planned. Log it as a new hypothesis.
- The winning variant hurts a guardrail. State the trade and leave the call to the owner.
- Results differ between the testing tool and the warehouse. Reconcile definitions before deciding.

## Check

- Quality checks done before the primary metric was read.
- Effect size and interval reported, not only the p-value.
- Decision matches the table, and inconclusive is called inconclusive.
- Result logged in the test log with a link.

## Related

- [ab-test-design.md](ab-test-design.md) shares "a/b test" and "hypothesis". Planning the test this reads.
- [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md) shares "confidence interval" and "statistical significance". The math.
- [validating-an-analysis.md](validating-an-analysis.md) shares "check". Reviewing a result before it is shared.
- [campaign-performance-report.md](campaign-performance-report.md) shares "test". Where test results land in a marketing report.
