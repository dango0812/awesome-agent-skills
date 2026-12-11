# Funnel stages (`AARRR`) and plan measurement

How to tag every move to a funnel stage, find the stage that limits growth, and measure a plan with a north star, leading indicators, targets, kill criteria and guardrails.

Keywords: aarrr, pirate metrics, acquisition, activation, retention, referral, revenue, funnel stage, binding constraint, north star metric, leading indicators, kpi targets, kill criteria, guardrail metrics, review cadence, channel evaluation, conversion audit, viral coefficient, 해적 지표, 퍼널, 퍼널 단계, 북극성 지표, 선행 지표, 핵심 성과 지표, 활성화, 리텐션, 추천, 전환 진단

## The five stages

The stages come from the "pirate metrics" model popularized by the investor Dave McClure.

| Stage | Question | Common metrics |
|---|---|---|
| Acquisition | How do strangers become aware of us? | Visits, leads, sessions on the signup page, store page visits, acquisition cost by channel |
| Activation | Once they try us, do they have an experience that converts? | Signup completion, time to value, share completing the first key action, trial to paid |
| Retention | Do they stay and deepen? | Daily, weekly and monthly actives, week 1, 4 and 12 retention, churn |
| Referral | Do retained users bring others? | Viral coefficient, NPS, ambassador-attributed signups |
| Revenue | What do they pay, who pays, how does it compound? | Revenue per user, lifetime value, expansion revenue, recurring revenue |

**The signup boundary.** Signup intent (a stranger arriving at the signup page) is acquisition. Signup completion and everything after (first key action, trial to paid) is activation. Apply this the same way everywhere in a plan.

**Closed windows only.** Every stage rate divides matching closed windows. An activation rate counts only cohorts whose observation window has ended. A trial still inside its window is pending, not failed. Leave it out of the denominator and label it pending.

## Why plans are organized by stage

1. **Stage tags force priority.** A plan organized by channel ("the search plan, the social plan, the paid plan") hides the real question. Channels touch several stages. Tagging by stage asks which stage limits growth right now.
2. **Fix the leak before pouring in water.** Whether the funnel converts at acceptable rates is usually a bigger lever than getting more exposure. Stage ordering surfaces this.
3. **It makes revenue and referral honest.** Most plans bury pricing under "growth" and treat referral as a wish. Here both get their own section.

**Brand and content are not a stage.** They serve every stage. Voice governs all copy. Content feeds acquisition (search, social), activation (onboarding copy), retention (lifecycle email), referral (ambassador talking points) and revenue (pricing pages, sales material). In a plan they live in the strategic frame and the operations stack, never as a sixth funnel section.

## Find the binding constraint

One or two stages limit growth for any company. Sequence moves there first.

| Situation | Start with | Signals | The lever |
|---|---|---|---|
| No users yet | Acquisition | Pre-launch, waitlist, no funnel data | The first 100 users |
| Users arrive but bounce | Activation | Low activation, weak store conversion, broken onboarding, day-1 paid conversion far below day-30 | Bridging signup to the first felt value |
| They activate, then churn | Retention | Month-1 retention below category norms, usage stops within 7 to 14 days, short lifetime value | Lifecycle, deeper engagement, churn prevention |
| They stay, but growth is slow | Referral and revenue | Users love it but do not share, referrals arrive unstructured, pricing never tested, revenue per user low for the value | Word-of-mouth mechanics and pricing, which often travel together |
| Everything works at small scale | Acquisition, scaling | Healthy funnel, the question is only "more" | Post-fit scaling |

A day-1 to paid rate far below the day-30 to paid rate means the product converts given time and contact, but onboarding does not bridge to it.

## Each stage in practice

### Acquisition
Diagnostic question. Where is the gap between total possible awareness and current funnel volume? Which channels are crowded by competitors and which are open?

Common moves. Search content (organic compounding). Founder-led channels (LinkedIn, X or a newsletter for B2B, Instagram or TikTok for consumer). Paid, once budget exists. App store and marketplace listing optimization. PR and amplifying a credibility anchor. Events, webinars, talks. Partnerships (newsletter swaps, integration co-marketing, resellers and agencies). A commerce surface for hybrid businesses. B2B sales support (case studies, partner pages, vertical content).

Sequencing. Build the organic base first (search, founder-led, content, PR amplification, ambassadors). Add paid only on top of a working organic baseline. Early paid amplifies whatever is broken.

### Activation
Diagnostic question. Where in the first session does the user decide "this works for me" or not, and what stops them reaching that moment?

Common moves. Bedrock fixes (broken gates, signup steps, paywall). Onboarding tests or rebuild, often the most leveraged single move. Store listing rewrite. The order in which onboarding emails ship. Paywall structure and trial length. Free to paid bridges (in-app upsells, soft paywalls).

Sequencing. Reach first felt value as fast as possible. Anything adding friction between opening the product and the converting experience is a candidate to cut. Detail in [cro-onboarding.md](cro-onboarding.md).

### Retention
Diagnostic question. Why do users churn, what would have kept them, and what is the second moment of value after the first?

Common moves. Lifecycle flows (onboarding, lapsed re-engagement, post-purchase, win-back). Preference centers. Reconciling churn definitions that disagree across dashboards. Hardware to software activation paths. Annual plan defaults. Support moments that become stories. Community and practitioner networks.

Sequencing. Ship lifecycle flows in the order their content is most stable. Hardware post-purchase flows go first, since they do not reference app screens that may change. Onboarding emails go last, since they describe interface that is still moving. Win-back is a recurring quarterly campaign, not a one-time flow. Detail in [lifecycle-email-sequences.md](lifecycle-email-sequences.md) and [lifecycle-churn.md](lifecycle-churn.md).

### Referral
Diagnostic question. Is there referral interest arriving that nobody captures? What is the natural moment to share after value is felt?

Common moves. An ambassador or affiliate program, seeded from people already asking. Share prompts after value (reflection prompts, milestone celebrations). The founder as the first referrer. A long-game expert or certified host network for category creators. Gifting flows. Two-sided rewards.

Sequencing. Start with whoever is already raising a hand. If five people have asked to be ambassadors, launch with those five instead of waiting for a complete program, and iterate on what they tell you. Detail in [lifecycle-referrals.md](lifecycle-referrals.md).

### Revenue
Diagnostic question. Is the company underpricing, underpackaging, or missing an upsell? What price discipline fits lifetime value and the brand?

Common moves. A pricing audit. Annual plan defaults. Formal hardware and software bundles. Storefront optimization. B2B case studies and sales material. Long-term value pools (data, expansion, enterprise) flagged but not executed.

Sequencing. Audit pricing before testing changes. Surprisingly often the price implied by the dashboard does not match the list price, because discounts, trials or plan mix distort it. Establish the ground truth first. Detail in [pricing-strategy.md](pricing-strategy.md).

## Assigning a move to a stage

Assign each move to the stage where its main measurable impact lands, and mention the crossover.

- A store listing rewrite touches acquisition (being found) and activation (the doorway to a trial). Its main measure is trial conversion, so it is activation.
- A product page rewrite for a physical item touches acquisition (search) and revenue (the sale). The sale is the measure, so it is revenue.
- A founder's posting cadence is acquisition.
- A post-purchase email flow for hardware buyers is retention, with crossover to activation (it leads buyers into the app).

When unsure, ask where removing the move would hurt most, and put it there.

## Uneven sections are a diagnosis

Plans rarely have equal weight across stages, and the imbalance says something.

- **Heavy acquisition.** Product-market fit exists, the top of the funnel is the bottleneck. Common in early companies with strong retention.
- **Heavy activation.** Traffic exists, conversion is broken. Common in beta products.
- **Heavy retention.** A churn problem. Common after scaling past fit without lifecycle infrastructure.
- **Heavy referral.** Loyal users, no word-of-mouth mechanics. Common in consumer products with passionate users.
- **Heavy revenue.** Underpricing or missing monetization layers. Common when moving from free to paid.

If a plan comes out evenly spread across all five, the diagnosis was probably weak. Go back to the funnel intake and find the constraint.

**Order of presentation.** Always present the stages in funnel order, whatever the priority. Readers expect the funnel to flow top to bottom. Signal priority in the executive summary and by making the highest-leverage section the longest.

## Two diagnostic procedures

### Conversion audit
Use when there is traffic but few signups, or the funnel leaks.

1. Map the funnel from landing page to signup, activation, retention and revenue, with a number at each step.
2. Find the biggest drop. Fix that first and ignore the rest for now.
3. Check whether the landing page makes the value clear in about five seconds.
4. Check technical problems. Page speed, phone experience, broken flows.
5. Design two or three tests aimed at the biggest drop ([measure-ab-testing.md](measure-ab-testing.md)).
6. Set the significance threshold and the sample size before starting ([measure-sample-size.md](measure-sample-size.md)). A common default run is about two weeks, longer if the sample needs it.

### Channel evaluation
Use when someone asks where to spend the marketing budget or time.

1. List every channel where the target users already spend time.
2. Score each on reach, cost, time to results and compounding potential.
3. Pick one primary channel and one secondary. No more.
4. Run a 30-day experiment on the primary with a small fixed stake (for example about $500 or about 20 hours).
5. Measure cost per lead, lead quality and conversion to paid.
6. Decide. Double down or stop. No "give it another month" without a new hypothesis.

## Measurement for a plan

### The north star
One metric that captures the business-model thesis. It should follow from the funnel and the revenue model, move slowly enough to be a compass rather than weekly noise, and trade off correctly, so that improving it generally improves the business. Do not default to plain recurring revenue. That is an outcome, not a compass.

| Business model | North star | Alternative | Why |
|---|---|---|---|
| B2B subscription software | Net revenue retention | Logo retention times expansion revenue | Revenue alone hides churn and lets new sales mask a fit problem. |
| Consumer subscription app | Blended lifetime value over blended acquisition cost | Paid users at day 35 from a cohort times lifetime value | Monthly figures swing. Cohorts times value smooth them. |
| Hardware plus software | Blended lifetime value over blended acquisition cost across both | Hardware buyers converting to subscribers times blended margin | Hardware revenue costs money to make. Subscriptions are cheap to acquire when hardware pays for them. |
| Two-sided marketplace | Liquidity ratio times take rate | Monthly transacting users times take rate times repeat frequency | Gross volume alone does not show whether the marketplace is becoming a habit. |
| Developer tool or open source | Weekly active developers times paid conversion | Weekly active organizations times seats per organization times revenue per user | Captures adoption and monetization together. |
| Content or media | Daily active readers or listeners times ad revenue per session | Subscribers times retention times revenue per user | Captures reach and money together. |
| Commerce, not subscription | Repeat purchase rate times order value times frequency | Lifetime value over acquisition cost, with payback period | Captures quality of customer as well as revenue. |

The north star also reflects the growth phase. Phase 1 companies usually track new signups. Phase 3 companies usually track expansion revenue or net revenue retention ([strategy-growth-stages.md](strategy-growth-stages.md)). If a single team-level number is easier to rally around, pick the leading metric the long-game strategy depends on, for example new subscribers per month from non-paid channels.

### Leading indicators by stage
These move faster than the north star and trigger investigation.

- **Acquisition.** Organic visits per month, total and per content pillar. Store page visit to install rate. Founder-channel growth and its conversion to email subscribers. Event to app conversion. Ambassador-attributed visits. Paid acquisition cost by channel once paid runs.
- **Activation.** Day 1, day 7 and day 35 conversion to paid. Onboarding completion. First key action completion. Install to trial to paid. Trial to paid.
- **Retention.** Day 30, 60 and 90 retention. Monthly churn, gross and net. Lifecycle engagement by flow (clicks and unsubscribes are more reliable than opens, since some mail clients preload images and inflate open counts). Hardware to app activation for hybrids. Win-back and reactivation rate.
- **Referral.** Ambassador-attributed new customers. Share-after-value rate. Two-sided referral completion. Expert or host network referrals. NPS if surveyed. Viral coefficient, which is invitations sent per user times the conversion rate of those invitations. Above 1 means each user brings more than one new user on their own, which is rare and usually not sustained.
- **Revenue.** Revenue per user by cohort. Annual plan share. Cohort lifetime value by source. Plan mix shifts. Hardware attach rate for hybrids. Expansion revenue for B2B.

### Review rhythm

| Rhythm | Who | Length | Format | Output |
|---|---|---|---|---|
| Weekly operating sync | Planner and the founder or CEO | 30 minutes | Funnel scoreboard (this week against last week across leading indicators), what shipped, blockers | Actions and decisions |
| Monthly metrics review | Planner, founders, wider team (product lead, designer) | 60 to 90 minutes | Full metrics against quarterly targets, qualitative learnings, idea bank reprioritization | Plan adjustments, hiring decisions |
| Quarterly recalibration | Planner, founders, key advisors | 2 to 3 hours | Whole plan against 90-day and 12-month outcomes, channel analysis, funding-stage check, next 90 days | An updated plan version |

For a Tier 1 company, a short weekly metrics email with a Markdown table costs nothing and builds discipline. From Tier 2, a real dashboard is worth it ([../data-analysis/campaign-performance-report.md](../data-analysis/campaign-performance-report.md)).

### Setting KPI targets
Each quarter in section 10 carries three to five targets.

- **Specific.** Not "improve retention" but "day-30 retention from 22 to 30 percent".
- **Measurable.** Pulled from a connected data source.
- **Stretching but plausible.** Grounded in the funnel state and history.
- **Decision-triggering.** Say what a miss means (change the strategy, cut a channel).

Typical target mix by quarter.
1. **First quarter, foundation.** Mostly bedrock metrics, fixing leaks (a conversion drop reversed, day-1 paid conversion up 25 to 50 percent), plus foundation metrics (content pillars started, store rewrite shipped). Avoid bold growth targets before the foundations exist.
2. **Second quarter, validation.** Does what we built work? (paid acquisition cost under a set figure, an organic traffic range). Plus cohort metrics (does the new cohort's day-7 retention beat the last one?).
3. **Third quarter, scaling.** How far does it go? (paid scaled to a set monthly spend with cost steady, a first B2B reference case live). Plus capability metrics (a new program piloted).
4. **Fourth quarter, compounding.** Is the flywheel turning? (half or more of new customers from non-paid channels, a target share from ambassadors). Plus narrative metrics for the next round (blended lifetime value over acquisition cost above 3).

### Forecasting, honestly
A plan derives a budget and an annual goal. It does not produce a month-by-month forecast that holds to the dollar. Outside public companies, forecasts are educated guesses, and young companies rarely hit monthly forecasts.

- The annual goal is a defensible direction.
- The budget is the commitment that makes the goal plausible.
- The 90-day roadmap is what can be acted on now.
- Month-by-month numbers are illustrative. Variance is expected, and the quarterly review is when the plan changes.

Teams that over-engineer the forecast spend the year explaining variance instead of executing. Name the annual target, the quarterly KPIs and the kill criteria. Do not promise the month.

### Kill criteria
Every channel or initiative says when it stops. Examples.
- A paid channel with acquisition cost above twice target after 30 days at meaningful spend gets paused.
- An onboarding variant that shows no significant lift (or directional lift with matching qualitative signal) after four weeks gives way to the next variant.
- A lifecycle flow with weak engagement after six weeks gets new subject lines and new segmentation. Set the threshold from the client's own baseline rather than an industry average.

### Guardrail metrics
Some metrics get a floor that must hold during aggressive growth, to protect brand or unit economics. Examples.
- Voice complaints above 1 percent of customer feedback trigger a content review.
- Paid acquisition cost above a set figure for two months in a row pauses paid scaling pending an audit.
- A store rating below a set level (for example 4.5) triggers a product review.

### Where each number comes from
Name the source of every metric so the plan can be audited.

| Metric | Typical source |
|---|---|
| Organic traffic | Web analytics, search tool |
| Store conversion | The app store console |
| Day N to paid | Product analytics, or the store's cohort export |
| Retention | Email platform segments plus product analytics |
| Recurring revenue, plan mix | Billing system |
| Lifecycle email metrics | Email platform |
| Ambassador attribution | Link tracking or affiliate tool |
| Hardware to app activation | Storefront plus store console plus an internal join |
| NPS | Survey tool |

### When data is not connected
A metric you cannot measure yet goes into the open decisions with the work needed, for example "hardware to app activation is not visible in the store dashboard. Needs a join between storefront orders and app accounts. First-quarter task." A goal you cannot measure is a goal you cannot validate, so make the instrumentation work explicit ([measure-analytics-plan.md](measure-analytics-plan.md)).

### Reference figures for early-stage growth teams
Practitioner rules of thumb, unverified and highly dependent on audience and list quality. Use your own baseline when you have one.
- Organic traffic growing 20 percent or more month over month in the first year of a content program.
- Email click rate above about 3 percent. Open rate above about 25 percent was a common bar, but opens are now unreliable as a measure.
- Four or more experiments per month with written learnings.
- Acquisition cost falling over time as organic channels mature.
- At least one channel with a proven, repeatable playbook for scaling spend.

## Related

- [strategy-marketing-plan.md](strategy-marketing-plan.md), `AARRR`, the plan that is organized by these stages.
- [strategy-plan-template.md](strategy-plan-template.md), north star, sections 4 to 8 and 13.
- [strategy-growth-stages.md](strategy-growth-stages.md), plateau, review rhythm and plateau alerts.
- [strategy-budget-team-stack.md](strategy-budget-team-stack.md), acquisition cost, how blended cost is computed.
- [measure-analytics-plan.md](measure-analytics-plan.md), tracking, instrumenting the indicators.
- [measure-ab-testing.md](measure-ab-testing.md), experiment, running the tests the plan calls for.
- [loops-growth-loops.md](loops-growth-loops.md), viral coefficient, loops that drive referral.
- [cro-onboarding.md](cro-onboarding.md), activation, onboarding detail.
- [../data-analysis.md](../data-analysis.md), cohort analysis, computing retention and rates correctly.
