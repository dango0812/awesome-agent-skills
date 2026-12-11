# Growth models, product-led, sales-led, community-led and hybrids

Choose and run the motion that acquires, keeps and expands customers (product-led, sales-led, community-led or a hybrid), with funnel stages, benchmarks to sanity-check, loops, and a safe way to switch models.

Keywords: growth model, gtm motion, product led growth, plg, sales led growth, community led growth, product led sales, pql, mql definition, funnel benchmarks, pipeline coverage, abm tiers, viral coefficient, growth loops, switching growth model, 성장 모델, 제품 주도 성장, 영업 주도 성장, 커뮤니티 주도 성장, 그로스 루프, 파이프라인 커버리지

## When to open this

- "How should we grow?", "which go-to-market fits us?", "should we add a free plan or a sales team?"
- A plan needs its primary motion stated ([positioning-gtm-pmm.md](positioning-gtm-pmm.md), [strategy-marketing-plan.md](strategy-marketing-plan.md)).
- Growth stalls and the question is whether the motion itself is wrong.

Pick the motion from the product, contract size and buyer, never because a competitor uses it. The benchmarks below are rough rules of thumb from practitioner sources for business software, not verified standards. Use them to spot something badly off, then compare with the user's own history and with [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md). Headless, recommend one primary motion with one line of reasoning and name what evidence would change it.

## Product-led growth

The product is the main distribution mechanism. It creates acquisition, retention and expansion at a cost no sales team can match. A free trial alone is not product-led.

All four must hold.
1. Fast time to value, a meaningful outcome within one session (ideally under 30 minutes).
2. Low friction to start, no sales call, no implementation project, often no card at the top of the funnel.
3. Built-in spread, usage exposes the product to others or gets more valuable with more users.
4. A self-serve path to money, free to paid or individual to team to company.

If one is missing, you have a website with a trial.

### The four stages

| Stage | What happens | Metric | Rough benchmark |
|---|---|---|---|
| Acquisition | Users find and sign up without sales (search on jobs to be done, launches, invites, developer communities, open source) | Visitor to sign-up | 2 to 8 percent, varies with complexity |
| Activation | The first real outcome, not account creation | Share of sign-ups reaching the key action within 7 days | 25 to 40 percent strong, under 15 percent means onboarding is broken |
| Retention | Habitual return, read through cohort curves at day 1, 7, 30, 90 and features used by retained versus churned users | Day 30 retention | Above 40 percent strong for business products |
| Revenue | Self-serve upgrades and team expansion | Product-qualified lead conversion within 30 days | 15 to 30 percent in well-built products |

Find the activation moment by comparing what users who stay did in their first 30 days with what churned users did. It is completing a first outcome (a message sent in a real channel, a file synced from a second device, a form that captured a real lead).

Product-qualified lead signals. Hitting a usage limit (invites, storage, seats), using a premium feature in trial, team size passing a threshold, usage frequency above a set level.

### Bottom-up expansion

An individual finds the product, invites teammates, the team adopts it, it spreads across the department, finance or IT gets involved, and an enterprise contract follows. When many people already use it individually, cancelling it is hard. Levers are seat pricing, usage pricing, visible but gated team features, and usage reports that show managers a champion exists.

### Diagnostic

| Question | Healthy | Unhealthy |
|---|---|---|
| Time to value | Under 30 minutes | Over 2 hours |
| Activation | Above 30 percent | Below 15 percent |
| Day 30 retention | Above 40 percent | Below 20 percent |
| Product-qualified conversion | Above 15 percent | Below 5 percent |
| Self-serve `NPS` | Above 40 | Below 20 |
| Viral coefficient | Above 0.3 | Below 0.1 |

Team shape. A head of growth (often from product or marketing) with a growth product manager owning activation and retention loops, two or three growth engineers for experiments, a data analyst for funnels and cohorts, and a growth marketer for acquisition and referral. It sits between product and marketing on purpose.

Detailed work lives in [cro-signup.md](cro-signup.md), [cro-onboarding.md](cro-onboarding.md), [cro-paywalls.md](cro-paywalls.md) and [../data-analysis/product-analytics.md](../data-analysis/product-analytics.md).

## Sales-led growth

Marketing fills the pipeline and sales converts it. It works only when both agree on definitions, response commitments and shared numbers.

Funnel. Awareness, lead (contact captured), marketing qualified lead, sales accepted lead, sales qualified lead (budget, authority, need, timing confirmed), opportunity with a close date, closed won.

### Define the marketing qualified lead so a system can score it

Most marketing and sales friction comes from a vague definition. It needs fit plus intent, never just an email address and a newsletter sign-up. An example that can be scored without human judgment: company of 50 to 500 people, business software, role is head of engineering, technology or security, and two or more of these actions, attended a webinar, visited pricing, requested a demo, downloaded the security report, attended an event. If a `CRM` cannot score it automatically, it is a guideline, not a definition. Scoring models are in [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md).

### Stage conversion, rough ranges

| Stage | Typical | Top quartile |
|---|---|---|
| Lead to marketing qualified | 5 to 15 percent | Above 20 percent |
| Marketing qualified to sales accepted | 50 to 70 percent | Above 75 percent |
| Sales accepted to sales qualified | 30 to 50 percent | Above 60 percent |
| Sales qualified to opportunity | 60 to 80 percent | Above 85 percent |
| Opportunity to won | 20 to 30 percent | Above 40 percent |

End to end, lead to won lands around 1 to 5 percent, widely varying with contract size and fit.

### Pipeline coverage

Aim for three to four times quota in active pipeline. A rep with a $500K quarterly quota needs $1.5M to $2M, spread across stages (about 30 percent early, 40 percent middle, 30 percent late). Coverage below three times is a lagging sign of a miss, and by the time it shows it is usually too late in that quarter, so track it weekly. Forecast mechanics are in [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md).

### Channels by intent

- High intent. Paid search on buying terms ("[competitor] alternative", "best [category] software"), review site presence (buyers read them before vendor sites), outbound to named accounts.
- Middle. Webinars and virtual events, gated guides, benchmarks and templates for the ideal customer, retargeting.
- Awareness. Content and search, podcast and industry media sponsorships, conference speaking and sponsorship, paid social.

### Account-based tiers

| Tier | Accounts | Treatment |
|---|---|---|
| One to one | 5 to 20 strategic | Fully custom campaigns, dedicated rep pairs, executive outreach |
| One to few | 50 to 200 | Programmatic personalization, sequences, targeted events |
| One to many | 500 and more | Standard campaigns, light personalization |

If sales does not work the accounts marketing targets, account-based work produces nothing. Detail is in [ads-abm.md](ads-abm.md).

## Community-led growth

Works when buyers want to learn from peers rather than vendors, there is a strong practitioner identity (developers, data, security, cloud cost), the category needs education before purchase, and the company commits to a real community rather than a disguised channel. The rule is that the community must give members value whether or not they ever buy.

Stages.
1. Find where practitioners already gather (chat groups, subreddits, professional groups, conference hallways, open-source repositories). Participate and earn trust before building.
2. Become the knowledge hub. The benchmark everyone cites, the defining event, a certification people want, open-source tools the community needs.
3. Build the space, practitioner first, with community managers who care about member value, member-made content and events that build relationships, not demos.
4. Convert through trust. Members see peers succeed, product signals from members who try it, permissioned outreach with context, and enterprise deals from companies whose staff are active.

| Metric | Healthy signal |
|---|---|
| Monthly active members (post, comment, engage) | Above 15 percent of members |
| Community-sourced pipeline (community was first touch) | Tracked and trending |
| Community-influenced pipeline (any touch) | Above 30 percent of pipeline |
| Member versus non-member `NPS` | Members 20 or more points higher |
| Member-made share of content | Above 60 percent |
| Time from joining to trying the product | Shortening over time |

Anti-patterns. A list with no member interaction is a newsletter, not a community. Sales announcements inside the community destroy trust. Communities left without a manager go quiet or toxic. Member count is noise, active engagement is the signal. Running it is in [community-marketing.md](community-marketing.md).

## Hybrids

- Product-led sales. Self-serve handles small customers and sales closes enterprise. Define the handoff triggers (an account with 10 or more users, usage above a threshold in 30 days, a named target account, an explicit demo or upgrade request). The risk is sales ignoring smaller self-serve pipeline, fixed with separate quotas and pay for self-serve expansion and new enterprise logos. The upside is pre-qualified champions inside accounts, so reps convert interest rather than create it (practitioner sources report notably higher win rates than cold outbound, unverified).
- Sales-led plus community. For long cycles (6 to 18 months) where buyers research heavily, community builds credibility before sales talks. Feed community insights to demand generation, put event attendees into priority sequences, give active members context-rich outreach, and include community touches in win and loss reviews.
- Product-led plus community. The developer and open-source pattern. Members learn from community content, find the free tier, get value in the first session, share it, and new members find the product through that content.

## Loops versus funnels

A funnel is linear and stops producing when you stop feeding the top. A loop feeds its own output back in and compounds.

| Loop | How it cycles |
|---|---|
| Viral | User gets value, invites a colleague, colleague signs up and invites another |
| Search content | Content ranks, drives sign-ups, users share it, links accrue, rankings rise (often 12 to 24 months to start, very defensible once running) |
| User-made content | Users publish their work (templates, analyses, portfolios), others find it and the product, then publish their own |
| Data network effect | More users, more data, a better product, more users |
| Integration | Integrating with a platform exposes you to its users, enabling more integrations and discovery |

Viral coefficient `K` equals average invites per user times the conversion rate of those invites. Above 1 means exponential growth (rare), 0.5 to 1 a strong assist, below 0.3 not a meaningful driver. Worked check: 4 invites per user at a 10 percent acceptance gives `K` = 0.4.

To build a loop, map the current funnel, find what a successful customer produces (invites, shared content, public work, reviews), design how that output becomes tomorrow's acquisition (a landing page for shared links, a frictionless invite, work that ranks or appears in communities), then measure cycle time, conversion at each step, and new users generated per existing user. Recurring agent jobs that watch these metrics on a schedule are in [loops-growth-loops.md](loops-growth-loops.md), and referral mechanics are in [lifecycle-referrals.md](lifecycle-referrals.md).

## When to switch models

Signs to move from product-led toward sales assist. Enterprise accounts sign up but do not expand without people, enterprise deals are 10 to 20 times small-customer deals, adoption needs configuration or integration help, and self-serve accounts churn faster than sales-assisted ones.

Signs to move from sales-led toward self-serve. Acquisition cost rising year over year, smaller rivals winning with self-serve, customers asking to try it themselves, contract values falling as the market commoditizes, revenue per rep declining.

Signs to add community. Long cycles where trust is the barrier, content traffic with low conversion, competitors building community, and customer success seeing user-group members retain better.

### Transition plan

1. Prove it first (months 1 to 6). Pilot without restructuring, for example a few reps using product signals as outreach triggers, or a beta community of 100 core customers, and measure the new model's own metrics.
2. Run both in parallel (months 6 to 12). Set clear rules for which accounts go where, give each model its own team, and judge the new one on its own metrics.
3. Rebalance (months 12 to 18). Shift headcount and budget to the model with better unit economics, keep the old model where it still works, and document what the new one needs.

The anti-pattern is announcing a shift without proof, restructuring, and finding a year later that it fails, by which time the old model's momentum is gone.

## Comparing the models

| Dimension | Product-led | Sales-led | Community-led |
|---|---|---|---|
| Time to first results | 3 to 6 months | 1 to 3 months | 12 to 18 months |
| Up-front product investment | High | Low | Medium |
| Scales without linear headcount | Yes | No | Yes |
| Pipeline predictability | Low early | High | Low early |
| Acquisition cost over time | Falls | Flat or rising | Falls |
| Contracts above $50K a year | Only with sales assist | Yes | Yes |
| Contracts below $5K a year | Yes | No | Only with product-led |
| Defensibility once established | High | Low | Very high |

## Related

- [positioning-cmo-leadership.md](positioning-cmo-leadership.md), cmo, the leadership questions that sit above the motion choice.
- [positioning-gtm-pmm.md](positioning-gtm-pmm.md), gtm motion, the plan that states the chosen motion.
- [loops-growth-loops.md](loops-growth-loops.md), marketing loops, recurring agent jobs that watch and act on these metrics.
- [community-marketing.md](community-marketing.md), community led growth, running the community itself.
- [../data-analysis/funnel-analysis.md](../data-analysis/funnel-analysis.md), funnel, measuring stage conversion properly.
