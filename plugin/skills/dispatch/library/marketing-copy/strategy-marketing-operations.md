# Marketing operations

How a small team runs marketing with good tooling: which work serves which funnel stage, how to sequence work that spans several kinds of marketing, the weekly growth brief, and which AI outputs need a human before they go out.

Keywords: marketing operations, marketing ops, ops stack, tool stack, campaign orchestration, weekly growth brief, monday brief, raci, ai governance, human review, approval gate, agent autonomy, capability unlock, 마케팅 운영, 마케팅 옵스, 툴 스택, 주간 성장 브리핑, 승인 절차, 사람 검토, 업무 분장

## When to open this

- Section 11 of a plan (the operations stack) needs writing. See [strategy-plan-template.md](strategy-plan-template.md).
- A request spans several kinds of marketing work and you need the order.
- Someone wants a recurring weekly growth check.
- Someone asks which marketing work an AI agent may do on its own and what a person must approve.

## The operating thesis

A small team plus a strategic lead plus agent tooling can produce the output of a much larger traditional team, because the workflows that once needed a person per channel are written down and repeatable. A plan that claims this must prove it. Section 11 does that in four parts.

1. Map the kinds of work to funnel stages so the founder sees what executes what.
2. Map the tools to stages so the founder sees the tooling layer.
3. Give one concrete example that shows the stack works.
4. Show what new capability each funding stage unlocks.

## Work mapped to funnel stages

Use this to fill the "what executes it" column. The topic files named are where the method lives.

| Stage | Main work | Topic files |
|---|---|---|
| Acquisition | Search and content, comparison pages, paid ads and creative, social, outbound, free tools, launches, analytics setup | `seo`, [content-strategy.md](content-strategy.md), [competitors-comparison-pages.md](competitors-comparison-pages.md), [ads-strategy.md](ads-strategy.md), [adcreative-process.md](adcreative-process.md), [social-strategy.md](social-strategy.md), [outbound-cold-email.md](outbound-cold-email.md), [cro-free-tools.md](cro-free-tools.md), [launch-strategy.md](launch-strategy.md) |
| Activation | Onboarding, signup, page and form conversion, paywalls, popups, copy and editing, tests, persuasion | [cro-onboarding.md](cro-onboarding.md), [cro-signup.md](cro-signup.md), [cro-page.md](cro-page.md), [cro-paywalls.md](cro-paywalls.md), [cro-popups.md](cro-popups.md), [copy-frameworks.md](copy-frameworks.md), [measure-ab-testing.md](measure-ab-testing.md), [psychology-principles.md](psychology-principles.md) |
| Retention | Lifecycle email, churn and cancel flows, failed payments, email tests | [lifecycle-email-strategy.md](lifecycle-email-strategy.md), [lifecycle-churn.md](lifecycle-churn.md) |
| Referral | Referral, affiliate and ambassador programs, shareable content, partner pages | [lifecycle-referrals.md](lifecycle-referrals.md), [lifecycle-affiliates.md](lifecycle-affiliates.md) |
| Revenue | Pricing and packaging, paywalls, sales material, lead handoff to sales, pricing tests | [pricing-strategy.md](pricing-strategy.md), [sales-enablement.md](sales-enablement.md), [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md) |
| Foundation | Product context and positioning, customer research, behavior science, the idea library | [positioning-context-doc.md](positioning-context-doc.md), [research-customers.md](research-customers.md), [ideas-library.md](ideas-library.md) |

## Tools mapped to stages

Name tool categories, then the client's actual tools. Typical categories.

| Stage | Tool categories |
|---|---|
| Acquisition | Search data (keyword and link data, results-page data), web analytics, the code repository for the marketing site, social scheduling, ad accounts, browser automation and page-to-text extraction for research, the internal knowledge base, billing data for lifetime value and paid `CAC` math |
| Activation | App store console, product repository, design files, in-app and lifecycle messaging, billing data for paywall logic, product analytics events |
| Retention | Lifecycle messaging platform (flows, segments, sending), store events as triggers, billing data for churn cohorts, retention curves |
| Referral | Link and attribution tracking per partner, commission and payout handling, per-partner landing pages, partner lifecycle email |
| Revenue | Billing (pricing tests, subscription analytics, churn cohorts), store transactions, revenue events, commercial knowledge base |

For each tool, note whether it is actually connected and who can use it. Do not claim the stack thesis for tools that are not wired. If they are not, list the work that does apply with current tools, name which missing connection would unlock which plan section, and make the setup a first-quarter priority next to the bedrock fixes.

## Capability unlocks by funding stage

Section 11 needs this table for the client's current and next stages.

| Stage | People | Tooling | Channels live |
|---|---|---|---|
| Pre-seed or bootstrapped | Strategic lead plus founders | Current tools plus the method library and agent tooling | Organic only (search, content, app store, founder social, events, word of mouth, ambassadors) |
| Seed close | First marketing hire, often lifecycle and content | Paid ad accounts opened | A paid pilot, often about $5,000 to $15,000 a month |
| Seed deployment | A designer, possibly part-time | Deeper product analytics if needed | Paid scaling, often $20,000 to $50,000 a month, first launches |
| Series A | Performance lead and content lead | A dedicated software budget, event budget | Paid at $50,000 to $150,000 a month, international and new verticals considered |
| Series B and later | A full marketing team of ten or more | Agency partners, a press firm | Brand campaigns, acquisitions, category sponsorships |

The canonical tiers are in [strategy-growth-stages.md](strategy-growth-stages.md). The dollar ranges are typical, not rules.

## The concrete-example test

Section 11 must include at least one concrete operating example that proves the thesis.

- A specific event, not an abstract claim.
- From the client's own history if possible, since that is the most credible.
- Done by a non-technical person through the stack, which proves it needs no dedicated engineer.

Good shapes. "On the kickoff call the founder built a working abandoned-cart email flow live through the messaging tool's agent connection." "In two weeks the team went from no ranking pages to fourteen with template pages built from search data and the site repository, without a search hire." With no such moment yet, frame it as the first move. "In week one the team will run this demonstration to validate the stack."

## Who owns and who executes

Write a responsibility table for every move in the 90-day roadmap.

| Move | Owner (internal strategic role) | Executes (employee, contractor, agency or agent) | Approves | Informed |
|---|---|---|---|---|

The owner is always internal. Execution can sit anywhere (see [strategy-budget-team-stack.md](strategy-budget-team-stack.md)).

## Sequencing work that spans several areas

When a request covers several kinds of marketing, do them in an order where each step feeds the next. Read or create the product context first in every case.

A new product or feature launch.

1. Product context ([positioning-context-doc.md](positioning-context-doc.md)).
2. Launch plan ([launch-strategy.md](launch-strategy.md)).
3. Content around the launch ([content-strategy.md](content-strategy.md)).
4. Landing page copy ([copy-landing-pages.md](copy-landing-pages.md)).
5. Launch emails ([lifecycle-email-sequences.md](lifecycle-email-sequences.md)).
6. Social posts ([social-post-formats.md](social-post-formats.md)).
7. Paid promotion and creative ([ads-strategy.md](ads-strategy.md), [adcreative-process.md](adcreative-process.md)).
8. Tracking ([measure-analytics-plan.md](measure-analytics-plan.md)).
9. Results ([../data-analysis/campaign-performance-report.md](../data-analysis/campaign-performance-report.md)).

A content campaign.

1. Topics and calendar ([content-strategy.md](content-strategy.md)).
2. Search opportunities (`seo`).
3. Research, write, optimize ([content-production.md](content-production.md)).
4. Voice pass ([content-voice-check.md](content-voice-check.md)).
5. Structured data (`seo`).
6. Social promotion and email distribution ([content-distribution.md](content-distribution.md)).

A conversion sprint.

1. Page audit ([cro-page.md](cro-page.md)).
2. Rewrite weak copy ([copy-editing.md](copy-editing.md)).
3. Forms or signup ([cro-forms.md](cro-forms.md), [cro-signup.md](cro-signup.md)).
4. Test design ([measure-ab-testing.md](measure-ab-testing.md)).
5. Tracking check, then measurement.

Track each step as a task with an owner, a deadline and a status, and flag anything overdue or ownerless at every check-in. A simple table is enough.

Routing hints when the request is ambiguous. Planning content is not writing page copy. Writing new copy is not editing existing copy. Individual posts are not social strategy. Lifecycle email is not cold outbound. Ad strategy is not ad creative. Signup flow (before the account exists) is not onboarding (after). Campaign analysis is not tracking setup. A pricing question is pricing, not page conversion.

Before any marketing output goes to the requester, check these.

- The product context was used, so the advice is not generic.
- The answer comes first, then the reasons.
- Every action has an owner and a deadline.
- Next steps point to the right topic.
- If tracking is missing, say to set it up before optimizing.
- If content will be published to rank, say it needs the `seo` pass.

## The weekly growth brief

A one-page Monday read on whether growth is working, what customers say, what competitors changed, and three actions. Default windows are the last 7 days for performance, the last 90 days for reviews, and since the last run for competitors.

1. Is the engine working. Run the growth pulse in [../data-analysis/growth-pulse.md](../data-analysis/growth-pulse.md). Carry forward one sentence that explains the week, the biggest funnel drop, and any product carrying the whole trend. Do not paste the whole dashboard. Report each platform's own claim (for example an ad platform's results or an email tool's attributed revenue) next to the `CRM` count, never blended into one figure.
2. What customers say. Public reviews, disputes, support tickets, complaint emails. Three to five themes with verbatim quotes, reviews needing a reply, customers who went quiet. Drafted replies go into a separate approval queue. Nothing posts publicly until the owner reads it, one review at a time. See [../research/customer-voice.md](../research/customer-voice.md).
3. What competitors did. Check a saved watchlist of three or four competitors (ask once, then save it). Scan their site and pricing pages, social and ad activity, job posts and press. Label observed facts apart from inferences and date everything. Report only material changes. A quiet week is three lines.
4. Merge into one page, not three reports stapled together. Find where the inputs explain each other. Sentiment sliding while revenue holds is an early warning that reaches revenue in a couple of months. A competitor's price move on a thin-margin product is a decision, not a note. Falling win rate with strong lead volume plus complaints about response time is one story. A growing quiet-customer list next to a new competitor nearby is churn with a cause.
5. Structure. Headline (one sentence). How growth did (each number with its comparison). What customers said (themes with quotes). What changed around you (dated, observed versus inferred). Do these three things this week, ranked by impact, each with what to do, the number that justifies it, and roughly what it is worth.

Rules. Exactly three actions at most, and if nothing needs to change, say so. Do not invent attribution or a competitor move. Do not report forecast deal value as revenue. Do not act on competitor intel; recommend and stop. If a data source fails, name it and continue. Offer a weekly schedule once and set it only on a clear yes. Each scheduled run compares against the last one.

## Which AI outputs need a person

Sort each marketing decision by stakes, not by who usually does it. Ask three questions in this order, because reversibility matters most.

1. If it is wrong, can it be quietly fixed, or has the damage already left the building?
2. Who sees it and what follows? Internal only, or does it cross a legal, executive or external line?
3. How often does it happen? A hundred times a week, or once a quarter?

| Zone | Fits | Rule | Examples |
|---|---|---|---|
| 1. AI acts | Reversible, high volume, internal | The agent acts and logs. Audit a periodic sample, not every output | First drafts, internal research summaries, categorizing data, competitor summaries, test variants, segment queries, performance summaries |
| 2. Together | Reaches an outside audience, wrong output costs reputation or compliance | The agent drafts, a person approves before anything goes out. The agent does not hold the send permission | Customer messages, press releases, partner commitments, pricing messages, campaign briefs |
| 3. Person decides | Irreversible, novel or legally exposed, a named person answers for it | The agent researches and drafts ranked options with reasons. A named person decides and executes | Regulatory disclosures, merger communications, executive positioning, legal filings, board material, crisis responses, pricing announcements |

Govern the boundary, not the whole workflow. "The agent drafts the newsletter and schedules it" is zone 1 drafting plus zone 2 sending. Let drafting run and gate the send. Governing the whole flow at its highest zone throws away most of the gain.

Output for one decision.

```text
Decision: <restated>
Reversibility: <answer>
Exposure: <answer>
Frequency: <answer>
Zone: <1, 2 or 3 and its name>
Rule: <the governance rule>
If misclassified: <what breaks one zone lower, and one zone higher>
```

For a list, a table of decision, zone, rule and why. Always state the cost of misclassifying, because that is what changes behavior.

Anti-patterns.

- Gating every output. It looks responsible and kills adoption, because people route around anything slower than doing the work by hand. Check usage, not the policy document.
- Sorting by seniority. A director's internal summary is zone 1. A junior's regulatory claim is zone 3.
- Letting zone 3 grow. More than a handful of decision types there means fear, not analysis.
- Granting send, publish or file permission because the drafts have been good. Draft quality and send authority are separate grants.

In one observed enterprise deployment roughly 70% of decision volume fell in zone 1. Treat that as an observation, not a target.

## Related

- [strategy-plan-template.md](strategy-plan-template.md), operations stack, section 11 of a plan.
- [strategy-budget-team-stack.md](strategy-budget-team-stack.md), raci, owners versus executors.
- [strategy-growth-stages.md](strategy-growth-stages.md), capability unlock, funding tiers.
- [strategy-campaign-plan.md](strategy-campaign-plan.md), campaign orchestration, one campaign planned end to end.
- [../data-analysis/growth-pulse.md](../data-analysis/growth-pulse.md), weekly growth brief, the performance half of the brief.
- [../research/competitive-analysis.md](../research/competitive-analysis.md), competitor scan, deeper competitor research.
- [brand-review.md](brand-review.md), human review, the check a zone 2 draft goes through.
