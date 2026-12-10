# Funnel analysis

Measures conversion between each stage of a marketing, sales or product funnel, finds the stage that loses the most, diagnoses why, and ranks fixes by what they are worth.

Keywords: funnel, funnel analysis, conversion funnel, drop-off, bottleneck, stage conversion, step conversion, funnel math, awareness interest consideration intent purchase, cart abandonment, form abandonment, lead to opportunity, win rate, ice score, prioritization, segment comparison, 퍼널, 퍼널 분석, 전환 퍼널, 이탈 구간, 병목, 단계별 전환율, 장바구니 이탈, 우선순위

## When to open this

- Conversions dropped and nobody knows at which step.
- A funnel report needs building, by stage and by segment.
- Someone wants to know whether to fix a stage or buy more traffic.

Product funnels with cohorts are also touched in [product-analytics.md](product-analytics.md). Sales pipeline stage reliability is in [sales-pipeline-forecast.md](sales-pipeline-forecast.md).

## Procedure

1. Define the stages in order, each as an event or state with a written rule. A common marketing chain is awareness (impressions, reach), interest (clicks, engagement), consideration (leads, signups), intent (demos, trials, cart adds), purchase (customers, revenue), then retention (repeat, upsell, referral). A product chain might be visit, signup, activate, pay.
2. Decide the counting model. Users who reached each stage in order within a window (a strict, closed funnel) is the default. Say whether a user who skipped a stage counts.
3. Fix the window. Every stage count comes from the same entry cohort, followed long enough for the slowest normal path. A business funnel may need weeks or months. Users still inside the window are pending.
4. Count users per stage (code below). Compute step conversion, drop-off and share of the top.
5. Find the bottleneck. Both the largest absolute loss and the lowest step rate. They can be different stages.
6. Compare to your own history first, then to rough ranges.
7. Segment the weak stage by channel, device, region, cohort and campaign.
8. Diagnose the cause with the symptom table.
9. Rank fixes, estimate what each is worth, and propose a test.

## Code

```python
import pandas as pd

stages = ["visit", "signup", "activate", "pay"]
counts = pd.Series([10000, 1200, 480, 120], index=stages)
step = (counts / counts.shift(1)).round(3)
out = pd.DataFrame({
    "users": counts,
    "step_conversion": step,
    "lost": counts.shift(1) - counts,
    "from_top": (counts / counts.iloc[0]).round(4),
})
print(out)
print("biggest absolute loss:", out["lost"].idxmax(), "lowest step rate:", step.idxmin())
```

Tested with pandas 2.2. To build `counts` from raw events, count distinct users per stage among users who also reached every earlier stage, for example by keeping, for each user, the furthest stage reached in order.

## Rough stage ranges

Typical step rates seen in marketing funnels, rough and from industry summaries, varying hugely by channel and offer. Use them only to ask questions.

| Step | Rough healthy range |
|---|---|
| Awareness to interest | 2 to 8 percent |
| Interest to consideration | 10 to 30 percent |
| Consideration to intent | 15 to 40 percent |
| Intent to purchase | 20 to 50 percent |
| Annual customer retention | 70 to 95 percent, by model |

Thresholds used in small business pulse checks. Any single stage losing more than 70 percent of what enters it is red and usually the most valuable finding of the whole report. Losing 50 to 70 percent is yellow. See [growth-pulse.md](growth-pulse.md).

## Diagnosis

1. Quantify. The step rate now, against history, against a rough range, and the absolute number of people lost.
2. Segment. Channel, device (mobile against desktop), region, cohort over time, campaign. A drop in one segment points at that segment.
3. Read the symptom.

| Symptom | Likely cause | Check |
|---|---|---|
| High bounce on the landing page | Message mismatch with the ad, or a slow or broken page | Compare ad and page side by side, test page speed on mobile |
| Long time on page, low conversion | Confusion or a missing call to action | Heat map or session recordings |
| Drop at the form | Too many fields or unclear value | Field-level form analytics |
| Long gaps between stages | Weak follow-up or nurture | Lead response time, nurture email engagement |
| Drop after the pricing page | Price concern or unclear plans | Test price presentation |
| High cart abandonment | Checkout friction, surprise costs, few payment options | Step-by-step checkout analysis |
| Strong lead volume, falling win rate | Lead quality or slow response, not marketing reach | Win rate by source, median first response time |

4. Rank fixes (below), then test the top one.

Common causes per stage.

- Awareness to interest. Wrong audience, weak creative, message not matching the market, low brand familiarity.
- Interest to consideration. Landing page that does not match the ad, slow or confusing page, missing proof, unclear value, form friction.
- Consideration to intent. Leads go cold without nurture, no clear difference from alternatives, missing price or comparison information, sales and marketing disagree on lead quality, follow-up too slow or too pushy.
- Intent to purchase. Complex checkout, no reason to act now, objections not handled, inconsistent sales follow-up, payment friction.
- Purchase to retention. Weak onboarding, no ongoing contact, product falls short, no path to upgrade or refer, competitor offers.

Typical fixes, with usual impact and effort.

| Stage | Fix | Impact | Effort |
|---|---|---|---|
| Awareness to interest | Audience refinement, testing 3 to 5 creative variants | High | Medium |
| | Clear value headline, retargeting past engagers | Medium | Low |
| Interest to consideration | Ad copy matching the page headline, fewer form fields | High | Low |
| | Landing page tests | High | Medium |
| | Social proof, page under about 3 seconds, mobile fixes | Medium | Low to medium |
| Consideration to intent | Nurture sequence of 5 to 7 touches, free trial or demo offer | High | Medium |
| | Lead scoring | High | High |
| | Comparison content, price transparency, relevant case studies | Medium | Low to medium |
| Intent to purchase | Simpler checkout, cart abandonment emails (about three) | High | Low to medium |
| | Guarantees, objection handling, chat at checkout, more payment options | Medium | Low to medium |
| Retention | Structured first 30, 60, 90 days, health scoring, proactive support | High | Medium to high |
| | Referral incentives, upsell sequences, loyalty, community | Medium | Low to high |

## Ranking fixes

`ICE` scoring rates each fix 1 to 10 on impact, confidence and ease. Sources combine the three differently, either as the average or as the product divided by 10. This file uses the average, because it keeps the 1 to 10 scale readable. Switch to the product when you want one weak factor to sink an idea, and say which you used.

A weighted scorecard is the alternative when the team wants more factors. For example impact 30 percent, confidence 25, ease 20, risk if wrong 15, strategic fit 10, each scored 1 to 5.

## What a fix is worth

If every other stage stays the same, raising one step rate from r to r plus d raises final conversions by d divided by r. So one extra point is worth the most at the stage with the lowest rate.

| Step | Current | Plus one point | Final conversions |
|---|---|---|---|
| Awareness to interest | 5 percent | 6 percent | up 20 percent |
| Interest to consideration | 25 percent | 26 percent | up 4 percent |
| Consideration to intent | 30 percent | 31 percent | up 3.3 percent |
| Intent to purchase | 40 percent | 41 percent | up 2.5 percent |

Money value of a fix is the extra final conversions times value per conversion. Example from a small business check. 68 quotes produced 12 wins, so 56 quotes were lost. At an average deal of 740, recovering a quarter of them is about 14 deals and roughly 10,000 in revenue.

Fixes near the bottom reach revenue faster. Fixes near the top take longer to show, and a narrower, higher-intent top can raise the rate while cutting total volume.

## Anti-patterns

- Fixing the bottom when the real problem is too little volume at the top, or the reverse. Look at the whole funnel first.
- Reading only the blended funnel. One segment can be fine while another is broken.
- Chasing rate alone. Stricter targeting lifts conversion and can shrink results. Watch rate and volume together.
- Watching one metric. Track `CTR` with `CPA`, `CPA` with volume.
- Measuring a slow funnel too early. Business funnels take weeks or months, so young cohorts look worse than they are.
- Comparing segments of very different size, such as 100 against 10,000. Show the counts.

## Review cadence

| Review | When | Focus |
|---|---|---|
| Campaign funnel check | Weekly | Step rates of active campaigns |
| Full funnel audit | Monthly | Overall health, where the bottleneck moved |
| Segment deep dive | Monthly | Channels and cohorts |
| Strategic review | Quarterly | Stage definitions, ranges, measurement |
| Redesign | Yearly | Stage definitions, method, tools |

## Cases to cover

- Users who skip a stage, such as buying without a demo. Decide and state whether they count.
- Users entering mid-funnel from another source.
- Repeat attempts. Count people, not attempts, unless attempts are the question.
- Tracking gaps at one stage that look like a drop. Check the events fire, see [tracking-debugging.md](tracking-debugging.md).
- A stage definition change mid-period.
- Bots inflating the top.

## Check

- Stages, counting model and window are written down.
- Both the largest absolute loss and the lowest step rate are named.
- The weak stage is segmented before a cause is claimed.
- Each proposed fix has a value estimate and a test.

## Related

- [product-analytics.md](product-analytics.md) shares "activation" and "conversion". Product funnels and cohorts.
- [campaign-performance-report.md](campaign-performance-report.md) shares "funnel by channel". The funnel section of a marketing report.
- [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md) shares "conversion rate". Metric definitions.
- [growth-pulse.md](growth-pulse.md) shares "stage drop-off". The thresholds used in owner reports.
- [sales-pipeline-forecast.md](sales-pipeline-forecast.md) shares "stage conversion" and "win rate". Sales stages.
- [ab-test-design.md](ab-test-design.md) shares "prioritization". Testing the chosen fix.
- [idea-evaluation.md](../brainstorm/idea-evaluation.md) shares "value vs feasibility". Weighing ideas before choosing one to test.
