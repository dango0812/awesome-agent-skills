# Marketing loop catalog, part 3 (retention, revenue, advocacy and operations)

Twenty-three ready loop specs for retention, revenue, referral and advocacy, and the operations loops that hold the system together, each with cadence, trigger, body, self-check, memory, stop rule and output.

Keywords: marketing loops, churn signal loop, lifecycle email refresh, re-engagement, email deliverability, voice of customer, trial conversion, pql loop, pricing page experiment, paywall optimization, upsell loop, dunning loop, referral nudge, review harvest, weekly marketing review, analytics anomaly, tracking qa, claim drift, campaign postmortem, launch reaction, 마케팅 루프, 이탈 방지, 결제 실패 회수, 리뷰 수집, 주간 마케팅 리뷰, 트래킹 점검

## How to read an entry

Same format and shared rules as [loops-catalog-1.md](loops-catalog-1.md). Most runs do nothing, every loop remembers what it did, and anything that sends, publishes or spends follows [loops-operating.md](loops-operating.md).

## Retention

### Churn signal loop
Intervenes in the short window before an at-risk account leaves. Daily or on trigger. Acts when an account newly crosses a risk threshold and is not already in an intervention. Body: score accounts on risk signals (usage decline, seat drop, payment failures, support escalations), segment the newly at-risk, match each to an intervention (re-engagement email, success outreach, offer) and stage it ([lifecycle-churn.md](lifecycle-churn.md)). Self-check: real trend or a weekend or holiday dip against the account's own baseline? Never re-triggers an account in an active intervention, with a cooldown between attempts. High-value accounts go to a person rather than automatic email. Output, a prioritized at-risk list with staged interventions.

### Lifecycle email refresh loop
Keeps automated sequences working as product and audience change. Monthly. Acts when an email underperforms on real engagement or has stale content. Body: pull per-email clicks, conversions, replies, unsubscribes, complaints and bounces (not opens, which privacy features make unreliable), flag weak performers and stale references (old features, dates, prices), draft rewrites or subject tests ([lifecycle-email-sequences.md](lifecycle-email-sequences.md)). Self-check: enough sends per email? Remembers last revision per email with a cooldown. A sequence with rising complaints or bounces is paused and escalated as a deliverability emergency, not a copy tweak. Output, staged rewrites and tests.

### Re-engagement loop
Wins back dormant users before they are gone. Weekly. Acts when a user newly crosses the inactivity threshold. Body: find them, choose the angle (new feature, offer, "we miss you", a sunset warning), draft the message and suppress them so they are not hit again next week. Self-check: dormant, or low-frequency by design? Do not nag healthy accounts. Remembers attempts per user with suppression windows. After a set number of failed attempts, move to sunset rather than another email. Output, a staged message and an updated suppression list.

### Email deliverability loop
Protects sender reputation for marketing and lifecycle email. Weekly. Acts when bounce, complaint or unsubscribe rates rise or list hygiene decays. Body: monitor bounces, complaints, unsubscribes, domain authentication health (`SPF`, `DKIM`, `DMARC`) and placement signals, flag problems, recommend suppressing hard bounces, sunsetting the chronically unengaged, fixing authentication and throttling ([lifecycle-email-strategy.md](lifecycle-email-strategy.md)). Self-check: one send or a trend, correlated with recent campaigns? Remembers suppressed addresses and the last hygiene sweep. Escalates a complaint spike immediately, since reputation damage compounds. Output, a report and an action list.

### Voice of customer loop
Routes feedback to action and mines it for marketing. Weekly. Acts when new feedback arrives (survey scores, surveys, tickets, reviews, calls). Body: collect it, route detractors and at-risk customers to a save motion, promoters to a referral or review ask, and recurring pains or wishes to experiments and copy, and extract verbatim customer language for copy, FAQs and objection handling ([../research/customer-voice.md](../research/customer-voice.md)). Self-check: real pattern or one loud voice? Require a minimum count. Remembers processed feedback IDs. Escalates sensitive or legal complaints. Output, routed actions and a language digest.

## Revenue

### Trial conversion loop
Moves more trials to paid with well-timed nudges. Daily. Acts when a trial user reaches a relevant moment (mid-trial, near expiry, activated but not paid). Body: segment trials by stage and activation, match each to a nudge (value recap, use-case tip, near-expiry push, offer), stage it. Self-check: activated enough for a paid push to land, or do they need value first? Remembers nudges per trial, keeps a cadence and suppresses converters. Never over-messages one trial. Output, staged nudges.

### Product-qualified lead loop
Catches high-intent free and trial users at the right moment. Daily. Acts when a user shows buying intent (usage limits, key feature use, team invites). Body: score users on the signals, surface the newly qualified, stage the right motion (in-app prompt, sales assist for high value, targeted email). Self-check: buying intent or incidental usage, with a calibrated threshold to avoid false positives? Remembers actioned users with a cooldown. Routes high-value accounts to a person. Output, a prioritized list with staged motions ([revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md)).

### Pricing page experiment loop
Improves pricing page conversion and revenue quality continuously. Monthly. Acts when no test is running and there is a worthwhile hypothesis, or a test has concluded. Body: review conversion, plan mix and revenue per visitor, form one pricing, packaging or copy hypothesis or read the finished test, hand design and analysis to testing, promote a clean winner ([pricing-page.md](pricing-page.md)). Self-check: judge on revenue per visitor, plan mix, refunds, downgrades, churn and support load, not conversion alone, and only call a test that is statistically finished. Remembers the running test and a results log, never starting a conflicting test. Never promotes a variant that lifts conversion but lowers revenue per visitor or raises refunds or churn. Output, a result and the next hypothesis.

### Paywall optimization loop
Improves in-app upgrades without hurting revenue quality. Monthly. Acts when no paywall test is running and there is a hypothesis, or one has concluded. Body: pull paywall view to upgrade conversion and drop points, form one hypothesis (trigger timing, framing, plan anchor) or read the result, hand execution to testing ([cro-paywalls.md](cro-paywalls.md)). Self-check: segment by plan and cohort, since an average can hide a segment that is collapsing, and watch refunds and downgrades. No conflicting tests, and no promoting a win that raises refunds or churn. Output, a result and the next hypothesis.

### Expansion and upsell loop
Grows revenue from existing customers. Weekly. Acts when a paid account hits an expansion signal (usage near limits, added seats, a new use case). Body: score accounts, surface the newly ready, stage the motion (usage-based upgrade prompt, success outreach, cross-sell). Self-check: healthy enough that an upsell will not sour things? Never upsell an at-risk account, that belongs to the churn loop. Remembers upsell touches with a cadence. Strategic accounts go to a person. Output, a prioritized list with staged motions ([../research/account-research.md](../research/account-research.md) for account context).

### Failed payment and dunning loop
Recovers involuntary churn, often the highest-return retention work. Daily. Acts when a payment fails or a card is about to expire. Body: detect failures and upcoming expirations, run the retry schedule with escalating update-card messages, route persistent failures to a person ([lifecycle-dunning.md](lifecycle-dunning.md)). Self-check: involuntary (card problem) or a deliberate cancel? Never chase someone who chose to leave. Remembers the dunning stage per account and stops on recovery. After the final retry, escalates or deactivates per policy rather than looping forever. Output, the dunning queue and recovery status.

## Referral and advocacy

### Referral nudge loop
Asks for referrals when users are happiest. Weekly. Acts when a user hits a happy moment (a milestone, a high survey score) and has not been asked recently. Body: find them, match the ask (share link, incentive, review request), stage it ([lifecycle-referrals.md](lifecycle-referrals.md)). Self-check: really a happy moment, or any event? A badly timed ask erodes goodwill. Enforces a cooldown so nobody is asked twice in the window. Output, a staged ask.

### Review and user content harvest loop
Keeps social proof flowing into marketing. Weekly. Acts when new reviews, testimonials, user content or mentions appear. Body: collect them, sort by strength and relevance, propose where each goes (site proof section, ad, post, sales deck), and flag negatives for a person. Self-check: strong and on-message, rather than weak proof forced into prime placement? Remembers harvested items and never reuses one twice. Before public reuse, verify consent and platform terms and add any required disclosure for incentivized content. Without verifiable consent, or where a platform forbids reuse, do not use it. Output, routed proof assets ([lifecycle-reviews.md](lifecycle-reviews.md)).

### Review site management loop
Maintains reputation and conversion on review platforms. Weekly. Acts when new reviews land on software review sites or app stores, or listings drift out of date. Body: track new reviews, draft responses (thank promoters, address detractors constructively), list needed listing updates (screenshots, features, pricing). Self-check: specific and non-defensive? Never argue publicly with a reviewer. Remembers responded reviews. People approve responses to negative or legally sensitive reviews. Output, drafted responses and an update checklist.

### Case study sourcing loop
Keeps a pipeline of customer stories. Monthly. Acts when a customer reaches story-worthy success (strong results, a milestone, enthusiastic feedback). Body: find standouts, qualify on results, willingness and logo value, draft outreach and interview questions ([sales-enablement.md](sales-enablement.md)). Self-check: are the results real and attributable to the product? Remembers approached customers with a no-repeat cooldown. People approve outreach. Output, candidates with drafted outreach.

## Operations

### Weekly marketing review loop
The standing full-funnel pulse, and the router for every other loop. Weekly (for example Monday morning). Always runs, and acts by flagging the week's notable movers. Body: pull top-line funnel stage metrics (`AARRR`) against last week and plan, flag the biggest mover up and down per stage, tie each to the loop or topic that should act, and add one or two experiment ideas ([strategy-aarrr-and-measurement.md](strategy-aarrr-and-measurement.md)). Self-check: trend or noise? Stores weekly snapshots for accurate deltas. Its stop rule is a manual off switch plus halting on errors, and on a data outage it reports "stale data", never invented movement. Output, a one-page digest with owners and next actions ([../data-analysis/growth-pulse.md](../data-analysis/growth-pulse.md)).

### Experiment backlog loop
Keeps the test pipeline full and ranked, as a thin wrapper that leaves test design and analysis to testing. Weekly. Acts when there are new hypotheses, the backlog needs re-ranking or a test slot is free. Body: harvest hypotheses from data, research, competitors, support and other loops, re-rank with an impact, confidence and ease score, hand the top idea to testing when a slot frees, and log learnings from finished tests ([cro-experiments.md](cro-experiments.md)). Self-check: is the top idea testable with current traffic, or inflated by its score? Dedupes incoming hypotheses and tracks live tests. When full with a test running, it only logs ideas. Output, an updated ranked backlog.

### Analytics anomaly loop
Catches anything breaking, good or bad, before it runs for days. Daily. Acts when a metric leaves its expected band. Body: check traffic, sign-ups, conversion, revenue and spend against normal ranges, separate real events from tracking artifacts, route each to its owner. Self-check: look for known causes (holiday, launch, deploy) before alarming. Remembers alerted anomalies so an ongoing one is not re-alerted daily. Silence means all is in band. Revenue or spend anomalies escalate immediately. Output, an alert or nothing.

### Brand mention and reputation loop
Protects reputation wherever the brand is mentioned. Daily. Acts on a meaningful mention anywhere. Body: scan the open web, social and forums, classify sentiment, reach and risk, route positives to thank or amplify, negative or risky ones to a drafted response for review, and unlinked mentions to link prospecting. Self-check: does a negative mention need a response, or would engaging amplify it? Dedupes on mention ID. Never auto-replies to a complaint or crisis. Output, a mention digest with routed actions ([pr-crisis.md](pr-crisis.md)).

### Tracking QA loop
Keeps measurement trustworthy, since every other loop depends on it. Weekly and on every deploy or campaign launch. Acts when analytics, pixels, `UTM` tags or conversion events are missing, misfiring or misconfigured. Body: verify key events fire, pixels are present, tags are consistent and conversions attribute, flag what is broken, missing or duplicated (especially after deploys), recommend fixes ([tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md)). Self-check: truly broken or an expected change, against a known-good baseline? Remembers open issues. A broken revenue or conversion event escalates immediately, since everything downstream is blind until it is fixed. Output, a prioritized QA report.

### Claim drift loop
Stops the site, docs, comparison pages and ads describing a product that no longer exists. On every product deploy or merge, or daily. Acts when a product change (price, plan limit, feature, integration, platform) makes a marketing statement false. Body: read product changes since the last run (merged changes, release notes, pricing configuration), pick out the ones that change a customer-facing fact, search every surface for the old fact (pages, docs, comparison tables, FAQ, structured data, ad copy, email templates) and stage corrections, and for new capabilities add a backlog item for the queries or comparisons the product can now win. Self-check: has it shipped to customers, or is it behind a flag or in beta? Only correct live facts. Remembers a claims ledger (claim, source of truth, pages stating it) and the last processed change as the watermark. Pricing and legal claims always go to a person. Output, corrections by page and new backlog items.

### Campaign postmortem loop
Makes each campaign compound. On campaign end. Acts when a launch, promotion or seasonal push concludes. Body: pull final results against goals, capture what worked, what did not and why, save reusable assets (copy, creative, workflows), feed learnings into the backlog and next plan, and propose lasting lessons for the learnings table in the context file ([positioning-context-doc.md](positioning-context-doc.md)). Self-check: supported by data, or hindsight story, with correlation kept apart from cause? One postmortem per campaign. Output, a postmortem and plan inputs ([../retro.md](../retro.md)).

### Launch reaction loop
Hears real reactions while there is still time to adjust. Hourly to every few hours for 24 hours after a launch, pricing change or major announcement. Body: pull posts, replies and threads across X, LinkedIn, Reddit, Hacker News and launch sites, group reactions (praise, confusion, objections, bugs, pricing pushback), draft replies and messaging fixes (a clearer headline, an FAQ entry) for the top themes, and send bugs to the product team ([launch-week.md](launch-week.md)). Self-check: pattern or one loud thread, weighted by count and by who is speaking? One run log per launch, tracking answered threads. Stops after 24 hours and hands off to the postmortem, escalating any crisis or security report at once. Output, a reaction digest with drafts and fixes.

## Adapting a loop

Keep all nine parts, swap topics and thresholds for the user's stack, and retune cadence to how fast the signal moves. Write new ones with the template in [loops-growth-loops.md](loops-growth-loops.md). Never ship a loop without its memory, self-check and stop rule, or it will do the wrong thing on a schedule, repeatedly, to the same people.

## Related

- [loops-catalog-1.md](loops-catalog-1.md), loop catalog, search, content and paid loops.
- [loops-catalog-2.md](loops-catalog-2.md), loop catalog, earned, social, partner, outbound and activation loops.
- [loops-operating.md](loops-operating.md), loop guardrails, rollout order and how loops compose.
- [lifecycle-churn.md](lifecycle-churn.md), churn signal, the retention work these loops automate.
- [../data-analysis/growth-pulse.md](../data-analysis/growth-pulse.md), weekly marketing review, the weekly metrics pulse.
