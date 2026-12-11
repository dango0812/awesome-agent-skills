# Measuring content performance

Which content metrics to track from reach to revenue, how each is calculated, rough benchmarks to sanity-check against, weekly, monthly and quarterly report templates, attribution choices for content, and the tracking setup behind it.

Keywords: content metrics, content analytics, content kpi, content roi, engagement rate, scroll depth, content attributed leads, monthly content report, weekly content report, quarterly content review, content attribution, 콘텐츠 성과 측정, 콘텐츠 지표, 콘텐츠 ROI, 참여율, 월간 콘텐츠 리포트, 콘텐츠 기여도

## Principles

Connect content to business outcomes, not only views. Compare each metric with its own history first. The benchmarks below are practitioner rules of thumb that vary widely by industry, audience and platform, so treat them as unverified sanity checks. Statistics and dashboards beyond content are in [../data-analysis/campaign-metrics-and-benchmarks.md](../data-analysis/campaign-metrics-and-benchmarks.md).

## Reach and consumption

| Metric | What it tells you | Rough target |
|---|---|---|
| Organic traffic | Search effectiveness | Growing month over month |
| Unique visitors | Audience growth | Growing |
| Sessions per user | Stickiness | About 1.5 or more |
| Average time on page | Depth of engagement | Several minutes for long pieces |
| Bounce or engagement rate | Relevance | Judge against the page type |
| Scroll depth | Whether it holds attention | Most readers past two thirds |
| Pages per session | Internal linking | About 2 or more |
| Rankings, links earned, featured answers | Search visibility and authority | Trend, method in `seo` |

## Engagement

| Metric | Calculation | Rough range |
|---|---|---|
| Social engagement rate | (likes + comments + shares) divided by impressions, times 100 | Often 1 to 3 percent on LinkedIn |
| Share rate | shares divided by reach, times 100 | Often 0.5 to 1 percent |
| Save rate | saves divided by reach, times 100 | Often 1 to 2 percent on Instagram |
| Comment rate | comments divided by reach, times 100 | Often 0.1 to 0.5 percent |
| Email click rate | clicks divided by delivered | Often 2 to 5 percent |
| Unsubscribe rate | unsubscribes divided by delivered | Below about 0.5 percent |

Email opens are inflated by mail privacy features, so judge emails on clicks, replies and conversions. Community health is comment volume and sentiment, member-made content, new members per week and the share of members active. Platform specifics are in [social-analytics.md](social-analytics.md).

## Business outcomes

| Metric | Calculation |
|---|---|
| Content-attributed leads | Leads from content calls to action, tracked per piece |
| Lead quality | Qualified leads divided by all leads |
| Cost per lead | Content spend divided by leads |
| Conversion rate | Conversions divided by visitors, times 100 |
| Revenue attributed | Revenue tied to content, per piece |
| Content `ROI` | (revenue minus cost) divided by cost, times 100 |
| Retention and support deflection | Retention of content readers, fewer support tickets from educational pieces |

Worked check. A guide cost $3,000 to produce and promote and is credited with $13,500 in first-year revenue, so `ROI` is (13,500 minus 3,000) divided by 3,000, which is 350 percent. State the attribution model used, since the number depends on it.

## Attribution for content

- First touch credits the piece that brought someone in. Use for awareness, search and social reach.
- Last touch credits the final piece before conversion. Use for product pages, case studies and demo pages.
- Multi-touch spreads credit. Linear gives equal credit (simple, may over-credit weak touches), time decay favors recent touches (short cycles), position-based gives 40 percent each to first and last and 20 percent to the middle.

For posts, map each piece to a funnel stage and track assisted conversions. For social, use `UTM` tags consistently and watch assisted conversions. For email, track revenue per send and nurture and reactivation performance. Model choice and its trade-offs are in [../data-analysis/attribution-models.md](../data-analysis/attribution-models.md).

## Reports

```text
Weekly content report, [date range]
Top performers: three pieces with their key metric
Traffic: sessions, organic and social with change on last week
Engagement: average rate, comments, shares
Leads: content-attributed count, top converting piece
Next week: two priorities
```

```text
Monthly content report, [month]
Summary: two or three sentences
Production: pieces published by type, on schedule or not
Dashboard: traffic, organic traffic, engagement rate, leads, conversion rate (this month, last month, change)
Top five pieces by the primary metric
What worked, what did not, opportunities
Next month: strategic priority, content initiative, optimization goal
```

```text
Quarterly content review, [quarter]
Business goal and how content supported it
KPIs against target: traffic growth, leads, conversion, revenue attributed
Audit: pieces published, high performers, needing work, to retire
ROI: investment, attributed revenue, ROI
Competitive view and next quarter's roadmap
```

The monthly review sits inside the content calendar routine in [content-calendar-and-audit.md](content-calendar-and-audit.md).

## Tracking setup

Essential. Analytics with conversion events defined, a documented `UTM` naming system, social pixels where consent allows, email tracking, and the `CRM` connected for lead tracking ([tracking-conversion-setup.md](tracking-conversion-setup.md)). Advanced. Ecommerce tracking, custom dimensions for content attributes (type, topic, funnel stage, author), automated dashboards, testing infrastructure, heat maps and a configured attribution model. Governance. Documented naming, retention policies, privacy compliance, access controls and regular data audits.

## Related

- [content-calendar-and-audit.md](content-calendar-and-audit.md), monthly content review, the routine these reports feed.
- [social-analytics.md](social-analytics.md), engagement rate, platform-level social metrics.
- [../data-analysis/attribution-models.md](../data-analysis/attribution-models.md), attribution, choosing and computing models.
- [measure-analytics-plan.md](measure-analytics-plan.md), tracking plan, events and properties to collect.
