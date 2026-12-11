# Demand generation program for a growth-stage company

An acquisition playbook for a funded software company with a mixed self-serve and sales motion expanding across the United States, Europe and Canada, covering funnel tactics, link tagging, channel choice and starting budgets, campaign briefs and structures, attribution and dashboards, lead scoring and handoff, nurture flows, partnerships and regional playbooks.

Keywords: demand generation, demand gen, acquisition plan, cac by channel, blended cac, mql to sql, lead handoff, utm structure, campaign brief, w shaped attribution, regional expansion, localization, nurture workflow, 수요 창출, 고객 획득 계획, 채널별 CAC, 리드 이관, 캠페인 브리프, 지역 확장, 현지화

Numbers below are the source's planning ranges for business software companies after a first institutional round; they are unverified, so replace them with your own data as soon as it exists. Search engine optimization tactics from the same source live in the SEO card and are not repeated here.

## Core measures

- Demand generation: marketing and sales qualified lead volume, cost per opportunity, marketing-sourced pipeline, qualified lead conversion rate.
- Paid media: acquisition cost, return on ad spend, cost per lead and per acquisition, channel efficiency.
- Partnerships: partner-sourced pipeline, partner acquisition cost, co-marketing return.

## Funnel tactics

| Stage | Tactics | Target |
|---|---|---|
| Top | Paid social, display, content syndication, organic search | Awareness, traffic |
| Middle | Paid search, retargeting, gated content, email nurture | Qualified leads, demo requests |
| Bottom | Brand search, direct outreach, case studies, trials | Sales-qualified leads, pipeline |

Campaign workflow: define objective, budget, duration and audience; pick channels by stage; create the campaign in the customer database with consistent tagging; configure scoring and assignment; launch on a test budget; validate that tags appear on contact records.

Link tags. Source is the channel (linkedin, google, meta), medium is the type (cpc, display, email), campaign is an ID such as quarter-year-channel-segment, content is the variant, and term is the keyword for paid search only. Name campaigns as quarter, year, channel and type, and tag every asset with the campaign ID ([tracking-conversion-setup.md](tracking-conversion-setup.md)).

## Channels and starting budget

| Channel | Best for | Reported acquisition cost |
|---|---|---|
| LinkedIn | Business, enterprise, named accounts | 150 to 400 dollars |
| Google search | High intent, bottom funnel | 80 to 250 |
| Google display | Retargeting | 50 to 150 |
| Meta | Smaller businesses, visual products | 60 to 200 |

LinkedIn setup: a campaign group per initiative with awareness, consideration and conversion campaigns; director level and above at companies of 50 to 5,000 people in relevant industries; about 50 dollars a day per campaign to start; scale about 20 percent a week while cost is under target, and pause, fix and relaunch when over. Native forms convert two to three times better but with lower quality, so use them at the top and middle and landing pages for demos ([ads-linkedin-b2b.md](ads-linkedin-b2b.md)).

Google setup: prioritize brand, then competitor, then solution, then category keywords; ad groups of 5 to 10 tight keywords; three responsive ads per group; a negative list that grows past 100 terms; manual bids first and a cost target after about 50 conversions. Older templates mention the broad match modifier, which Google retired in 2021, so use phrase match instead ([ads-google-search.md](ads-google-search.md)). The source suggests bidding 15 to 20 percent higher in European markets for similar quality (unverified).

Meta suits deals under about 10,000 a year, visual products and smaller businesses; LinkedIn suits enterprise. A starting structure is a 1 percent lookalike of converters, an interest set, and 30-day site retargeting, with three to five creative variants ([ads-meta.md](ads-meta.md)).

Example allocation of 40,000 a month (source figures): LinkedIn 15,000 for about 10 sales-qualified leads, search 12,000 for 20, display 5,000 for 5, Meta 5,000 for 8, partnerships 3,000 for 5. Lab arithmetic gives about 1,500, 600, 1,000, 625 and 600 dollars per sales-qualified lead, and about 833 blended (40,000 over 48), which is how to compare channels.

Acquisition cost calculation, done by hand. Blended cost is total spend divided by total new customers; channel cost is that channel's spend divided by its customers. Include creative and management cost in spend, and compare against the payback gate in [ads-payback-and-budget.md](ads-payback-and-budget.md).

## Campaign brief

Every campaign gets a brief with name, objective (for example 50 sales-qualified leads from enterprise accounts), budget, duration, channels, audience, offer, primary and secondary success measures (such as cost per opportunity under 300 and a 10 percent lead conversion rate), database setup (campaign ID, scoring points per action, attribution), and the handoff protocol (qualification criteria, routing, response time).

Structure examples. LinkedIn: one group with awareness (thought leadership carousels and video), consideration (retargeting with forms) and conversion (demo calls to action for visitors and downloaders). Search: groups per solution theme with tightly related phrase keywords and three responsive ads each, brand on exact match. Responsive headline slots can follow a pattern of three value propositions, three features, three proof points (rating, notable customer), three calls to action and up to three keyword-insertion headlines, with descriptions covering main value plus call to action, features plus differentiator, proof plus urgency, and a general backup ([ads-copy-templates.md](ads-copy-templates.md)).

LinkedIn post patterns: a thought leadership shape (an insight or contrarian take, a supporting data point, an invitation to discuss) and a proof shape (a customer result with numbers, a quote with name and title, a soft call to action).

## Attribution and dashboards

Model choices: first touch for awareness, last touch for direct response, linear for a simple full view, time decay for long cycles, and W-shaped (40 percent first touch, 20 percent spread across the middle, 40 percent last) for mixed self-serve and sales motions, with a conversion event of deal created and a 90-day lookback. Report revenue attribution monthly, content attribution weekly and campaign attribution per campaign, by channel, campaign, region and stage. Full treatment is in [../data-analysis/attribution-models.md](../data-analysis/attribution-models.md).

Track engagement events (page views, 75 percent scroll, demo video plays, downloads) and conversion events (signup, demo request, contact form, pricing page view), with custom dimensions for user type, plan, lead status and campaign ID synced from the database.

Weekly dashboard: visits, unique visitors, bounce rate, qualified leads, sales-qualified leads, conversion rate. Monthly executive dashboard: marketing-sourced pipeline and revenue, blended acquisition cost, lead conversion rate (above about 15 percent), pipeline velocity (under about 60 days) and return on marketing spend (above about 3 to 1). Reported channel benchmarks: LinkedIn click rate 0.4 to 0.9 percent with conversion 1 to 3; search 2 to 5 and 3 to 7; email 15 to 25 percent click-to-open with 2 to 5 conversion.

Testing. The source scores ideas by impact, confidence and ease from 1 to 10 each and averages them (its written formula multiplies then divides by three, which is not a meaningful average, so use the plain mean). It suggests four to six tests a month with a 30 to 40 percent win rate. Its fixed minimums of 1,000 visitors per variant and two weeks are rough; size each test properly with [measure-sample-size.md](measure-sample-size.md) and [measure-ab-testing.md](measure-ab-testing.md). The free testing tool it names was shut down in 2023.

## Scoring and handoff

Example points: content download 10 to 20, demo request 30, pricing page visit 15, webinar attendance 20, email open 2, email click 5. Source modifiers: LinkedIn plus 5, search plus 10, organic plus 15, referral plus 20. At a threshold (the source uses 75), notify a development rep and create a qualification task; if qualified, move to sales-qualified and assign an account executive; if not, move to nurture and subtract 30 points. Note that email opens are unreliable since mail privacy features inflate them.

Sales-qualified criteria in the example: director or budget authority, 50 to 5,000 employees, at least 10,000 a year in budget, buying within 90 days, and a demo request or high-intent action. Response targets: rep responds to a qualified lead within 4 hours, executive books the demo within 24 hours, first demo within three business days, each with an escalation if missed. Partner leads get a partner source property and referral tags, route to a partner manager, and report pipeline by partner. Full scoring and routing design is in [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md) and [revops-routing.md](revops-routing.md).

Nurture flows. Closed-lost recycle: remove from active campaigns, then education at day 30, industry insight at day 60, a re-engagement offer at day 90 and a rep re-qualification task at six months. Top-to-middle progression after two downloads: related content at once, a case study at day 3, a webinar invite at day 7, a soft demo offer at day 14. Capture closed-lost reasons (price, missing features, chose competitor, no budget, timing, champion left) to inform product, pricing and positioning ([../research/battlecards-and-win-loss.md](../research/battlecards-and-win-loss.md)).

## Partnerships

Tiers by effort and return: strategic integrations (high effort, very high return), affiliates (medium, medium-high), customer referrals (low, medium), marketplace listings (medium, low-medium). Find partners with overlapping buyers and no competition, propose a specific integration or co-marketing idea, agree metrics, revenue model and term, build co-branded assets and tracking, and train the partner's sellers. Affiliates often earn 20 to 30 percent recurring commission. See [partners-programs.md](partners-programs.md) and [lifecycle-affiliates.md](lifecycle-affiliates.md).

## Regional playbooks

| Region | Budget share | Reported acquisition cost | Channel mix (LinkedIn, Google, organic, partners) |
|---|---|---|---|
| United States | 50 percent | 150 to 300 | 30, 35, 20, 15 |
| Europe | 35 percent | 200 to 400 | 40, 25, 20, 15 |
| Canada | 15 percent | 175 to 350 | 30, 35, 20, 15 |

Europe: consent-based email (double opt-in is a common safe practice), explicit cookie consent, an EU data storage option and EU-specific privacy language; a more formal tone, emphasis on security and compliance, local references and presence, and euro prices. Localize first for German and French, then Spanish and Dutch, then Italian. United States: direct, return-focused messaging, dollar impact over features, faster calls to action, video testimonials, comparison pages, review site presence and integration partners. Canada: English plus French for Quebec, the federal privacy law, a tone between the two, and Canadian dollar prices.

Expand a region when its cost has stayed under 80 percent of target for four weeks, lead conversion beats the regional benchmark and sales has capacity there. Localization means translating and adapting navigation, prices, case studies, screenshots, dates, number formats and spelling, setting up language tags and regional search consoles, regional pages, tags, routing and sales hours, legal updates, and a native speaker review before launch. See [positioning-international-gtm.md](positioning-international-gtm.md).

Flags: reliance on one channel, no lead scoring, acquisition cost above lifetime value, and no nurture for the large share of leads not ready to buy.

## Related

- [ads-strategy.md](ads-strategy.md), demand gen, the paid playbook.
- [ads-b2b-playbook.md](ads-b2b-playbook.md), cac by channel, lifecycle stages and kill rules.
- [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md), mql to sql, stage definitions and scoring.
- [positioning-international-gtm.md](positioning-international-gtm.md), regional expansion, going to new markets.
- [../data-analysis/attribution-models.md](../data-analysis/attribution-models.md), w shaped attribution, model choice.
