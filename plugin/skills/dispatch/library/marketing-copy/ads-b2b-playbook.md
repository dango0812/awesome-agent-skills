# Business-to-business paid playbook

Operating rules for paid acquisition when sales cycles run months, platform conversions mislead and lead quality beats lead cost, covering the five-stage demand lifecycle, budgets by stage, leading and lagging signals, break-even math, kill rules, the offline conversion loop, lead quality scoring and scaling.

Keywords: b2b paid ads, demand lifecycle, breakeven cpl, kill rules, offline conversion, lead quality, pipeline, cost per opportunity, scaling quadrant, measurement maturity, review site ads, closed lost, 비투비 광고, 리드 품질, 손익분기 리드 단가, 광고 중단 기준, 오프라인 전환, 파이프라인, 리드 점수

## The five-stage demand lifecycle

The top, middle and bottom funnel stops at conversion, but business revenue does not. Closed-lost deals, open pipeline and existing customers can all be reached with ads.

| Stage | Outcome | Buyer awareness | Offers | Measures |
|---|---|---|---|---|
| Create | Affinity and trust | Unaware, problem aware | Education, a point of view | Cost per consumption, blended cost per opportunity |
| Capture | Convert buyers in market | Solution and product aware | Demos, trials | Pipeline to spend, direct cost per opportunity |
| Accelerate (sales-led) or Activate (product-led) | Close open deals faster or convert free users | Product and offer aware | Case studies, webinars, events | Pipeline speed, paid signups |
| Revive | Restart closed-lost deals | Offer aware | Incentivized demos, guided trials | Qualified opportunities created, cost per one |
| Expand | Grow existing accounts | Most aware | Referral programs, new feature content | Expansion revenue, influenced opportunities |

Build from the bottom up for the fastest return, Expand, then Revive, then Accelerate or Activate, then Capture, then Create. Bottom stages are cheap, small and quick to pay back; Create is the largest and slowest. Most teams build top-down and wait months.

| Stage | Budget | Time to return | Difficulty |
|---|---|---|---|
| Create | High | 90 days or more | High, needs strong content and a point of view |
| Capture | Moderate | Under 45 days | High, expensive and competitive |
| Accelerate or Activate | Low | Follows the sales cycle | Low |
| Revive | Low | Under 45 days | Low |
| Expand | Low | Under 60 days | Medium, small audiences |

Product-led motions lean budget to Create and Capture; sales-led with a small market leans to Create and Accelerate. The stage with the most pipeline does not automatically deserve the most budget. Fund where pipeline share exceeds budget share and the audience is under-reached.

## Leading and lagging signals

You cannot optimize on closed revenue when deals take six months.

- Leading, moving within a month, optimize on these: click rate, engagement, cost per lead, cost per qualified lead, accounts reached.
- Lagging, the truth, reviewed monthly or quarterly: pipeline to spend, influenced revenue, time to close, expansion revenue.

A proxy is worth optimizing only if it tracks the lagging measure and is measurable, movable, not an average and hard to game. If cost per lead falls while pipeline stays flat, the proxy broke; fix the proxy, not the ads.

## Break-even math

Derive targets from deal math, not platform benchmarks (lab-checked).

- Break-even cost per lead is average deal size times lead-to-close rate. A 3,000 annual deal at 10 percent close gives 300.
- Break-even cost per click is target cost per lead times landing page conversion rate. 300 at 5 percent gives 15.

Set the real target below break-even by your required margin. Every kill and scale decision keys off it.

## Kill rules

Two repeatable rules that take mood out of pausing. They are not statistically rigorous, just cheap and consistent.

- New ads, any time. Pause once an ad spends two to three times the target cost per lead with zero conversions. At a 300 target that is 600 to 900 spent.
- Ads past roughly 7 to 14 days. Pause when cost per lead runs 1.5 to 2 times over target, so 450 to 600.

Never pause a producer without a replacement staged ([ads-meta.md](ads-meta.md)). Check sample size, conversion lag and learning phase first, as in [ads-audit.md](ads-audit.md).

## The optimize-to-quality trap

Automated bidding chases whatever you call a conversion. Feed it raw form fills and it buys cheap junk form fills; cost per lead improves while pipeline dies. Fix it in order.

1. Close the offline conversion loop. Send stage changes from your customer database (marketing qualified, sales qualified, opportunity, won) back to each platform through its click ID import or conversions interface. This is the single highest-impact move in a business ad account, because the algorithm starts buying pipeline. See [tracking-server-side.md](tracking-server-side.md).
2. Value conversions differently; a demo request is not an ebook download.
3. Until offline data flows, have a person review lead quality weekly by title and company, not just cost.

Reconcile platform conversions with the customer database monthly. When they disagree, the database wins.

## Lead quality scoring

The platform cannot see quality, so score it yourself. Whoever runs sales calls scores each lead 0 to 3 on Urgency (browsing to burning need with a timeline), Budget (none or no authority to approved) and Fit (not your customer to perfect), for a maximum of 9, logged against the ad that produced it. After about 20 scored calls, rank ads by average quality, not cost per lead or click rate; the cheapest ad often produces 3 out of 9 leads. Scale high scorers and kill variations averaging below about 5. The same idea in a broader scoring model lives in [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md).

## The scaling quadrant

| | Low effort | High effort |
|---|---|---|
| High budget | Audiences, more segments, more frequency | Geography, new regions with localization |
| Low budget | Ads, new creative, angles, formats | Objectives and bids, buy cheaper |

Budget but no time, work the top row. Need scale on a capped budget, work the bottom row, since better creative and cheaper bidding free up money.

## Measurement maturity

Before scaling, score 1 to 3 on each of five: a blended pipeline dashboard, a per-channel dashboard, conversion tracking (1 none, 2 pixel only, 3 offline conversions flowing), web analytics, and an agreed written attribution process. Under about 6 of 15, fix visibility before adding budget, starting with the lowest score.

## Channel selection

Five families: paid social, paid search, paid review-site listings (often skipped, high intent), programmatic (display, audio, connected television, native) and sponsorships (newsletters, podcasts, events, creators). Judge each on whether you can target your buyer, media cost, reach at that targeting, and policy for your industry. Before committing, run a small test of about 100 dollars to learn real click and impression costs, since published benchmarks are often wrong for a specific audience.

Thresholds here are practitioner starting points; recalibrate on your account's first 30 days.

## Related

- [ads-strategy.md](ads-strategy.md), b2b paid ads, the wider paid plan.
- [ads-payback-and-budget.md](ads-payback-and-budget.md), unit economics, payback alongside break-even.
- [ads-linkedin-b2b.md](ads-linkedin-b2b.md), pipeline, the main business platform.
- [ads-abm.md](ads-abm.md), closed lost, named-account and revival campaigns.
- [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md), lead quality, stages and scoring.
