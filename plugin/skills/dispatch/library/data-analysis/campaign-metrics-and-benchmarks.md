# Campaign metrics and benchmarks

Defines every common marketing metric by channel with its exact formula, computes return and cost figures correctly, and uses rough industry benchmarks only as context after your own history.

Keywords: campaign metrics, marketing metrics, roas, roi, cpa, cpl, cac, cpc, cpm, ctr, conversion rate, open rate, click-to-open rate, unsubscribe rate, bounce rate, engagement rate, mql, sql, pipeline, breakeven roas, benchmarks, 캠페인 지표, 마케팅 지표, 광고 수익률, 전환율, 클릭률, 오픈율, 획득 비용, 리드당 비용, 벤치마크

## When to open this

- A question about whether a campaign or channel is efficient, or what a metric means.
- A report needs metric definitions that everyone computes the same way.
- Someone asks if a number is "good" for the industry.

Building the report itself is in [campaign-performance-report.md](campaign-performance-report.md). Splitting credit across channels is in [attribution-models.md](attribution-models.md). Funnel stage rates are in [funnel-analysis.md](funnel-analysis.md). Unit economics such as `CAC` payback and `LTV` are in [saas-metrics.md](saas-metrics.md).

## Core formulas

| Metric | Formula | Notes |
|---|---|---|
| `ROAS` | Revenue divided by ad spend | A ratio, written as 3.2x |
| `ROI` | (Revenue minus total cost) divided by total cost | A percentage. Include creative, tools and labor in total cost when you call it true `ROI`. |
| `CPA` | Spend divided by customers acquired (or by the defined conversion) | Name the conversion |
| `CPL` | Spend divided by leads | |
| `CAC` | Total sales and marketing cost divided by new customers | Broader than `CPA`, includes salaries and tools |
| `CPC` | Spend divided by clicks | |
| `CPM` | Spend divided by impressions, times 1,000 | |
| `CTR` | Clicks divided by impressions | For email, clicks divided by delivered |
| Conversion rate | Conversions divided by the step before it | Always say which step, such as clicks, sessions or leads |
| Breakeven `ROAS` | 1 divided by gross margin | 25 percent margin needs 4x just to break even |

Worked example. Spend 5,000, revenue 25,000, impressions 50,000, clicks 2,500, leads 300, customers 45. `ROAS` 5.0x. `ROI` on media only 400 percent. `CTR` 5 percent. `CPC` 2.00. `CPL` 16.67. `CPA` 111.11. Lead to customer rate 15 percent. If gross margin is 40 percent, breakeven `ROAS` is 2.5x, so the campaign clears it with room. A common rule is to aim for at least twice breakeven for sustainable growth.

Rules that keep these honest.

- Numerator and denominator come from the same window and the same attribution setting.
- Revenue is the revenue you will recognize, not pipeline value. CRM deal value is a forecast.
- State whether cost is media only or fully loaded.
- One currency per report. Convert with a stated rate and date.
- Different sources define "conversion rate" differently. Some mean conversions over clicks, others leads to customers. Write the definition beside the number.

## Email

| Metric | Formula | What it tells you |
|---|---|---|
| Delivery rate | Delivered divided by sent | List health and sender reputation |
| Bounce rate | Bounces divided by sent | List quality |
| Open rate | Unique opens divided by delivered | Subject and sender. Unreliable since privacy features started preloading images (Apple Mail Privacy Protection, 2021), which counts machine opens. Trend it, do not judge on it. |
| Click rate (`CTR`) | Unique clicks divided by delivered | Content and call to action |
| Click-to-open rate | Unique clicks divided by unique opens | Content quality among openers, inflated by machine opens too |
| Unsubscribe rate | Unsubscribes divided by delivered | Fit and frequency |
| Conversion rate | Conversions divided by delivered | End to end effect |
| Revenue per email | Revenue divided by sent | Direct return |
| List growth rate | (New subscribers minus unsubscribes and bounces) divided by list size, per month | Audience building |

## Social

| Metric | Formula | What it tells you |
|---|---|---|
| Impressions | Times content was shown | Distribution |
| Reach | Unique people who saw it | Breadth |
| Engagement rate | (Likes plus comments plus shares) divided by reach | Resonance. Some tools divide by impressions or followers, so state the denominator. |
| `CTR` | Link clicks divided by impressions | Traffic driving |
| Follower growth rate | Net new followers divided by followers at start | Audience building |
| Share rate | Shares divided by reach | Advocacy |
| Video view rate | Views divided by impressions | Hook strength |
| Video completion rate | Completed views divided by views | Content and length fit |
| Share of voice | Your mentions divided by all category mentions | Visibility against competitors |

## Paid search and paid social

| Metric | Formula | What it tells you |
|---|---|---|
| Impressions | Times the ad was shown | Budget use and targeting breadth |
| `CTR` | Clicks divided by impressions | Creative and targeting relevance |
| `CPC` | Spend divided by clicks | Traffic cost |
| `CPM` | Spend per 1,000 impressions | Awareness cost |
| Conversion rate | Conversions divided by clicks | Landing page and offer |
| `CPA` | Spend divided by conversions | Full funnel cost |
| `ROAS` | Revenue divided by spend | Revenue efficiency |
| Quality score (search) | The search platform's 1 to 10 relevance rating | Ad, keyword and page alignment |
| Frequency | Average times one person saw the ad | Fatigue risk |
| View-through conversions | Conversions from people who saw but did not click | Display influence, easy to overclaim |

## Organic search and content

| Metric | Formula | What it tells you |
|---|---|---|
| Organic sessions | Visits from unpaid search | Reach of search content |
| Rankings | Position for target terms, as movement | Visibility |
| Organic `CTR` | Clicks divided by search impressions | Title and description strength |
| Pages indexed | Pages in the search index | Crawl health |
| Backlinks | External sites linking in | Authority |
| Organic conversion rate | Organic conversions divided by organic sessions | Intent match |
| Pageviews and unique visitors | Views and distinct people on content pages | Reach |
| Time on page, scroll depth | Time and share of page scrolled | Depth of reading |
| Bounce rate | Single-page sessions divided by sessions (newer analytics tools report engaged sessions instead, so check which) | Fit and experience |
| Content `ROI` | Attributed revenue divided by production cost | Return on content |

Search work itself belongs to `seo`.

## Pipeline and overall marketing

| Metric | Formula | What it tells you |
|---|---|---|
| `MQL` | Leads meeting the written marketing qualification rule | Top of funnel quality |
| `SQL` | `MQL`s accepted by sales | Lead quality |
| `MQL` to `SQL` rate | `SQL`s divided by `MQL`s | Marketing and sales alignment |
| Pipeline generated | Value of opportunities created | Influence on future revenue, a forecast |
| Pipeline velocity | Opportunities times win rate times average deal size, divided by cycle length in days | Speed of revenue creation |
| `CAC` | Sales and marketing cost divided by new customers | Acquisition efficiency |
| `CAC` payback | Months of gross margin to recover `CAC` | Unit economics, see [saas-metrics.md](saas-metrics.md) |
| Marketing-sourced revenue | Revenue from deals marketing originated | Direct contribution |
| Marketing-influenced revenue | Revenue from deals marketing touched | Broad contribution, always larger, easy to overclaim |

## Benchmarks

Use your own history first. Industry figures below are rough ranges gathered from published industry summaries in early 2026. They vary widely by vertical, audience, offer, country, season and tool, and change every year. Treat them as context for a conversation, never as a target or a pass mark, and say so when you quote one. They were not verified against primary data.

Disagreement noted. Two sources gave different email ranges (open rate 15 to 30 percent against 15 to 35, click-to-open 10 to 20 against 8 to 20). The wider ranges are kept, since machine opens make tight ranges misleading.

### By channel, cross-industry, rough

| Channel | `CTR` low to high | `CPC` (USD) | `CPM` (USD) | `CPA` (USD) | `ROAS` |
|---|---|---|---|---|---|
| Email | 1 to 5 percent (of delivered) | not applicable | not applicable | 5 to 40 | often 30x or more on a healthy list |
| Paid search | 1.5 to 7 percent. Brand terms often 5 to 10, generic 1 to 3 | 0.50 to 8, legal and finance far higher | not typical | 20 to 150 | brand terms 8x to 30x, generic 2x to 8x |
| Paid social, consumer platforms | 0.5 to 3 percent | 0.30 to 3.50 | 3 to 18 | 15 to 100 | 1.5x to 6x, retargeting higher |
| Paid social, professional network | 0.3 to 2 percent | 2 to 12 | 8 to 50 | higher than other social | varies |
| Display | 0.05 to 0.5 percent, retargeting 0.5 to 1 | 0.10 to 2 | 0.50 to 8 | 30 to 200 | 0.5x to 3x, mostly an awareness channel |
| Video platforms | not typical | not typical | 4 to 20 | varies | varies |

### Email engagement, rough

| Metric | Low | Typical | High |
|---|---|---|---|
| Delivery rate | 95 percent | 97 percent | 99 percent |
| Open rate | 15 percent | about 22 percent | 35 percent |
| Click rate | 1 percent | 2.5 percent | 5 percent |
| Click-to-open | 8 percent | 12 percent | 20 percent |
| Unsubscribe | under 0.1 percent | 0.2 percent | 0.5 percent is a warning |
| Bounce | | | above 2 percent is a list problem |
| List growth | | 2 to 5 percent a month | |

### Landing page conversion, rough

Low near 1.5 to 3 percent, typical 3 to 5.5 percent, high 6 to 13 percent depending on vertical. Lead forms for legal, finance and education tend to sit higher, e-commerce purchase pages lower.

### Industry spreads, rough

- Search `CPC` averages run from about 1 dollar in e-commerce to 3 to 4 dollars in business software and finance, and above 6 dollars in legal, where single clicks can pass 50 dollars.
- `CPA` across channels runs from tens of dollars in retail and e-commerce to several hundred in business software and legal.
- `CPL` runs from about 10 to 30 dollars in e-commerce to 50 to 150 in business software.
- Minimum viable `ROAS` depends on margin. Low margin e-commerce needs about 4x, high margin about 2x. Compute it from breakeven instead of borrowing a number.

### Seasonality, rough

| Quarter | Ad costs | Conversion |
|---|---|---|
| Q1 | Lowest competition, costs often 10 to 20 percent below Q2 | Baseline. January suits testing. |
| Q2 | Baseline | Baseline |
| Q3 | Slightly up | Slightly down, back-to-school spikes for education and retail |
| Q4 | Highest, often 15 to 40 percent above Q2, and around the late November shopping weekend much higher | Up for retail |

Tax season lifts finance. Compare a period to the same period last year before blaming a campaign.

### How to use a benchmark

Grade your number against your own trend first, then against the range. Below the low end means look closer. Between low and typical means below target. Above high means strong, or a tracking error, so check that too. Do not compare across industries without adjustment, do not judge small campaigns (high variance), and do not cut an awareness channel because it misses a conversion benchmark.

## Cases to cover

- Platform-reported conversions and CRM leads disagree. Report both and say which you used, see [attribution-models.md](attribution-models.md).
- Spend and revenue in different currencies or with different date cutoffs.
- Refunds and cancellations not yet netted out of revenue.
- View-through conversions inflating display results.
- A metric computed on a different denominator than last report.
- A tiny campaign with a spectacular rate. Show the count.

## Check

- Each metric in the report has its formula written once, with its denominator.
- `ROI` states whether costs are media only or fully loaded.
- Revenue is booked revenue, never pipeline.
- Benchmarks are labeled rough and dated, and own history comes first.
- Breakeven `ROAS` is computed from the real margin.

## Related

- [campaign-performance-report.md](campaign-performance-report.md) shares "campaign" and "roas". Turning these metrics into a report.
- [attribution-models.md](attribution-models.md) shares "conversion". Who gets credit for each conversion.
- [funnel-analysis.md](funnel-analysis.md) shares "conversion rate". Stage rates and bottlenecks.
- [saas-metrics.md](saas-metrics.md) shares "cac". Payback and lifetime value.
- [growth-pulse.md](growth-pulse.md) shares "cost per lead". The small business growth check.
- [rankings-push.md](../seo/rankings-push.md) shares "rankings". Improving the organic numbers this file defines.
- [content-distribution.md](../marketing-copy/content-distribution.md) shares "channel". Planning the channels these metrics measure.
