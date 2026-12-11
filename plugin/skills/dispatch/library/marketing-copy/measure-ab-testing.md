# Marketing A/B tests and the experiment program

Plan, run and read marketing A/B tests and keep a steady experiment program, covering the hypothesis, metrics, opt-in elements, variants, allocation, client or server testing, the run rules, honest reading of p-values and intervals, prioritization, velocity, the pattern playbook and the review rhythm.

Keywords: a/b test, ab test, split test, experiment program, growth experiments, hypothesis, primary metric, guardrail metric, peeking, p-value, confidence interval, ice score, experiment backlog, experiment velocity, triggered analysis, AB 테스트, 실험 설계, 실험 프로그램, 가설, 가드레일 지표, 실험 백로그, 그로스 실험

Sample size and duration are in [measure-sample-size.md](measure-sample-size.md). The analyst's full design and readout method, with code, is in `data-analysis` ([../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md), [../data-analysis/ab-test-readout-and-records.md](../data-analysis/ab-test-readout-and-records.md)); this file is the marketer's working version. Page-level fixes to test are in [cro-experiments.md](cro-experiments.md).

## First understand

What are you trying to improve and what change is proposed? The baseline rate and traffic. Technical limits, timeline and tools. The smallest improvement worth detecting. Whether this area was tested before.

Headless default: write the plan with a hypothesis, one primary metric, guardrails, a sample size from the tables and a fixed run length, and say the test is not launched until someone approves it.

## Principles

1. Start from a hypothesis, a specific prediction based on data or reasoning, never "let's see".
2. Change one thing, or you will not know what worked.
3. Decide the sample size first, do not peek and stop early, and stick to the method.
4. Measure what matters: one primary metric tied to business value, secondary metrics for context, guardrails to catch harm.

## The hypothesis

Shape: "Because [observation or data], we believe [change] will cause [outcome] for [audience]. We will know when [metric moves]."

Weak: "Changing the button color might increase clicks." Strong: "Because heatmaps and feedback show visitors miss the signup button, we believe a larger, high-contrast button will raise clicks from page view to signup start by 15 percent or more for new visitors."

## Test types

| Type | What | Traffic |
|---|---|---|
| A/B | Two versions, one change | Moderate |
| A/B/n | Several variants | Higher |
| Multivariate | Several changes in combinations | Very high |
| Split URL | Different pages | Moderate |

## Metrics

Primary: one metric, tied to the hypothesis, used to call the test. Secondary: explains how the change worked. Guardrails: must not get worse, and stop the test if they fall significantly. Pricing page example: primary plan selection rate; secondary time on page and plan mix; guardrails support tickets and refunds.

Opt-in elements need care. When a change only reaches people who interact with it (a hero video, a calculator, a chat widget), a test on overall conversion is underpowered: if 10 percent press play, the other 90 percent add noise and no signal. Either run a triggered analysis, logging the same trigger point in both arms (such as the play button coming into view) and comparing only visitors who reached it (never filter on clicks, since the variant can change who clicks), or skip the test, ship the better version and compare versions on engagement and viewer conversion tagged by version. The second is directional, not controlled.

## Variants

Vary headlines and copy (angle, value, specificity, tone), design (layout, color, images, hierarchy), the call to action (wording, size, placement, number), or content (what information, order, amount, proof). One meaningful change, bold enough to matter, true to the hypothesis.

## Allocation and implementation

| Approach | Split | When |
|---|---|---|
| Standard | 50/50 | Default |
| Conservative | 90/10 or 80/20 | Limit exposure to a risky variant; it takes longer ([measure-sample-size.md](measure-sample-size.md)) |
| Ramping | Start small and increase | Technical risk |

Returning users must see the same variant, and exposure should be balanced across days and hours. Client-side testing changes the page after load: quick to build, can flicker. Server-side decides before rendering: no flicker, needs developers. Experimentation platforms and feature-flag tools support one or both.

## Running it

Before launch: hypothesis written, primary metric defined, sample size calculated, variants built and checked, tracking verified, QA done on every variant and device.

During: watch for technical problems, check segment quality, log outside events (a sale, a press hit, an outage). Do not stop early on a promising number, change variants mid-test, or add new traffic sources.

Peeking is the classic failure. Looking repeatedly and stopping at the first significant reading inflates false positives far above the planned rate. Commit to the sample size, or use a sequential method designed for repeated looks.

## Reading results honestly

- For a pre-planned fixed-horizon test, compare the p-value with the chosen significance level (commonly 0.05).
- A p-value is the probability, assuming the null model and its assumptions, of data at least as extreme as observed. It is not the chance the result is random, the chance the null is true, or the chance the variant wins again.
- A 95 percent confidence interval comes from a procedure that covers the true value 95 percent of the time over repeated samples. It is not a 95 percent probability that this interval holds the true effect. Report the interval and effect size beside the p-value.
- Use the planned analysis and stopping rule. Sequential and Bayesian analyses have their own meaning; do not read a platform's "confidence" score as a fixed-horizon p-value.

These distinctions follow the American Statistical Association's 2016 statement on p-values. Significance alone does not prove business value or justify shipping.

Checklist: was the sample size reached (if not, the result is preliminary)? Is it significant, and what does the interval say? Is the effect big enough to matter against the minimum you planned for? Do secondary metrics agree? Did any guardrail worsen? Do planned segments (phone and desktop, new and returning) differ?

| Result | Conclusion |
|---|---|
| Significant winner | Check effect size, uncertainty and guardrails before shipping |
| Significant loser | Keep the control and learn why |
| No significant difference | Report the interval; it may still allow meaningful gain and harm, or may rule out effects worth chasing. Do not extend a finished fixed-horizon test until it turns significant. Plan a new test if needed |
| Mixed signals | Check data quality and the planned metrics; label unplanned segment findings exploratory and confirm them in a new test |

Document every test: hypothesis, variants with screenshots, sample, metrics, significance, decision and learnings. The full results template is in [../data-analysis/ab-test-readout-and-records.md](../data-analysis/ab-test-readout-and-records.md).

## The experiment program

One test is useful; a steady program compounds. The loop: generate hypotheses, prioritize, design and run, analyze rigorously, promote winners to a playbook, generate new hypotheses from what you learned, repeat.

Feed the backlog from analytics (drop-off points, weak pages and segments), customer research (pain, confusion, unmet expectations), competitors (patterns you lack), support tickets (repeated questions about conversion flows), heatmaps and recordings (hesitation, rage clicks, abandonment) and past tests (losers often reveal new angles).

Hypothesis bank format:

| ID | Area | Observation | Hypothesis | Potential impact | Status |
|---|---|---|---|---|---|
| H1 | Homepage | Few visitors scroll past the hero | A shorter hero raises scroll depth | High | Testing |
| H2 | Pricing | Visitors compare plans side by side | A comparison table raises plan selection | Medium | Backlog |
| H3 | Signup | Drop-off at the email field | Social sign-in raises completion | Medium | Backlog |

Prioritize with ICE: impact, confidence (from data, not gut) and ease, each 1 to 10, averaged. Run the highest first and re-score monthly. A weighted alternative scores 1 to 5 on impact (30 percent), confidence (25), ease (20), risk if wrong (15) and strategic fit (10). Either way, state the method.

Velocity to watch: four to eight experiments a month for most teams, a win rate of 20 to 30 percent in mature programs (a sustained higher rate may mean timid hypotheses), two to four weeks per test, 20 or more hypotheses queued, and cumulative lift from winners. These are rules of thumb.

When a test wins, record the pattern, not just the change:

```markdown
## [Experiment name]
Date: [date]. Hypothesis: [text]. Sample: [n per variant]
Result: [winner, loser or inconclusive], [primary metric] changed [x percent] (95% interval [range], p = [value])
Guardrails: [outcomes]. Segment differences: [device, segment, cohort]
Why it worked or failed: [analysis]
Pattern: [reusable insight, such as "proof near pricing buttons raises plan selection"]
Apply to: [other pages and flows]. Status: [implemented, parked, follow-up test]
```

A one-line repository row per test (ID, name, page, dates, metric, result, lift, link) keeps the history searchable. Short briefs suffice for small tests: what, why, metric, duration, result, learning.

Rhythm:
- Weekly, 30 minutes: check running tests for technical problems and guardrails. Do not call winners early, but stop tests with significantly negative guardrails.
- Every two weeks: conclude finished tests, update the playbook, launch the next from the backlog.
- Monthly, one hour: velocity, win rate, cumulative lift; refill and re-score the backlog.
- Quarterly: audit the playbook. Which patterns spread, which winners were never scaled, which parts of the funnel are under-tested?

Stakeholder updates while a test runs: status, days left, share of target sample, preliminary observations with no decisions, next steps and dates.

## Common mistakes

Design: changes too small to detect, too many changes at once, no clear hypothesis. Running: stopping early, changing things mid-test, not checking the implementation. Analysis: ignoring intervals, cherry-picking segments, over-reading inconclusive results.

## Related

- [measure-sample-size.md](measure-sample-size.md), ab test, how much traffic and how long.
- [cro-experiments.md](cro-experiments.md), experiment backlog, page test ideas.
- [../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md), hypothesis, the analyst's design method.
- [../data-analysis/hypothesis-tests-and-power.md](../data-analysis/hypothesis-tests-and-power.md), p-value, the statistics behind the call.
- [../experiment-loop/vet-the-number.md](../experiment-loop/vet-the-number.md), confidence interval, vetting a headline number.
