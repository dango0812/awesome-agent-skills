# Customers: health scores, renewals and success plans

Keep and grow existing customers: an account health check from CRM and conversation evidence, a weighted health score with segment thresholds and trend priority, churn risk tiers with intervention playbooks, a renewal radar and countdown, a 90-day onboarding plan, business review and success plan outlines, expansion signals, and escalation rules.

Keywords: customer health, health score, churn risk, renewal radar, renewal playbook, customer success, qbr, business review, success plan, onboarding plan, expansion signals, escalation, save plan, 고객 건강도, 헬스 스코어, 이탈 위험, 갱신 관리, 고객 성공, 분기 비즈니스 리뷰, 성공 계획, 온보딩 계획, 확장 신호

Retention metrics (NRR, GRR, churn) and their formulas are in [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md). Churn reduction for self-serve products (cancel flows, failed payments, win-back) is in [lifecycle-churn.md](lifecycle-churn.md). Upsell whitespace mapping is in [sales-accounts-and-expansion.md](sales-accounts-and-expansion.md). CRM safety rules are in [sales-crm-workflows.md](sales-crm-workflows.md).

## Health check for one account

Be explicit about visibility: product usage, support tickets and satisfaction scores count only if they live somewhere the connected tools can read. Otherwise mark that dimension "not visible" instead of guessing.

1. Ground the health, status and adoption fields the org tracks, and where success metrics live.
2. Pull: the account and all its deals (type, stage, amount, won or lost); activities and support cases from the last 90 days; meeting and email cadence against the prior period (open full threads before judging recency or tone); the success plan, past business review decks and notes; and the stakeholder picture (is the champion still in the seat; has the executive sponsor engaged this quarter).
3. Rate each dimension green, yellow or red, with evidence:

| Dimension | Signal |
|---|---|
| Relationship | Champion and executive engagement, breadth of active contacts |
| Engagement trend | Meetings and email volume against the prior period |
| Commercial | Renewal proximity, open expansion, payment or contract issues |
| Support | Open escalations, aging cases |
| Value delivery | Documented outcomes against the success plan |

4. Output a verdict sentence naming the one or two dimensions driving it, the dimension table, watch items (signal, why it matters, action), and proposed updates to health fields as before and after with evidence, applied only as the user accepts.

## A weighted health score for a portfolio

A common structure, to calibrate against your own churn history rather than adopt as is:

| Dimension | Weight | Metrics (sub-weights) |
|---|---|---|
| Usage | 30% | Login frequency against target (35%), feature adoption (40%), daily to monthly active ratio against target (25%) |
| Engagement | 25% | Support ticket volume, inverse (20%), meeting attendance (30%), NPS (25%), CSAT (25%) |
| Support | 20% | Open tickets, inverse (35%), escalation rate, inverse (35%), resolution time, inverse (30%) |
| Relationship | 25% | Executive sponsor engagement (35%), number of engaged contacts (30%), renewal sentiment (35%; positive 100, neutral 60, negative 20, unknown 50) |

Each metric is scored 0 to 100 as actual over target (capped at 100), or for "less is better" metrics as one minus actual over a maximum. Example: usage 80, engagement 70, support 60 and relationship 50 give 0.30 x 80 + 0.25 x 70 + 0.20 x 60 + 0.25 x 50 = 66, which is yellow on the standard bands.

| Band | Enterprise | Mid-market | Small business | Action |
|---|---|---|---|---|
| Green | 75 to 100 | 70 to 100 | 65 to 100 | Normal cadence, focus on expansion |
| Yellow | 50 to 74 | 45 to 69 | 40 to 64 | More touches, find the root cause |
| Red | below 50 | below 45 | below 40 | Intervene now, build a save plan |

Targets differ by segment too (for example login-frequency targets of about 90% enterprise, 80% mid-market, 70% small business). Usage is the strongest leading signal but seasonal for some industries; support metrics lag (they show a problem already happening); sentiment is subjective.

Trend beats snapshot. Compare with the prior period: up 5 or more points is improving, within 5 is stable, down 5 or more is declining.

| Current | Trend | Priority |
|---|---|---|
| Yellow | Declining | Critical: heading for red |
| Red | Stable | Critical: the current approach is not working |
| Green | Declining | High: intervene before it drops further |
| Red | Improving | High: support the recovery |
| Yellow | Improving | Medium: reinforce what works |

A declining green account is more urgent than a stable yellow one.

### Calibrating it

Recalibrate after major product changes, seasonal swings, a shift in customer mix, and churn events. Method: export 12 months of scores and churn events, look at churned customers' scores 90, 60 and 30 days before they left, set thresholds so churned customers would have been yellow or red at least 60 days before, then check on a later holdout period. Pitfalls: lowering the green bar so the portfolio looks healthier, over-weighting lagging support metrics, one threshold for every segment, and over-relying on subjective sentiment. Roll out with a 30-day pilot and manual review of edge cases, then automate scoring and alerts and review quarterly.

## Churn risk tiers and playbooks

A separate risk score can weight usage decline (30%), engagement drop such as cancelled meetings and slower replies (25%), support issues (20%), relationship signals such as a champion leaving or competitor mentions (15%), and commercial factors such as budget cuts or pricing complaints (10%). Here a higher score means more risk.

| Tier | Risk score | Act within | Playbook |
|---|---|---|---|
| Critical | 80 to 100 | 48 hours | Alert CS leadership and the account executive, fast-track open issues; executive-to-executive call within two days focused on their challenges, listening more than defending; a save plan with value milestones, owners and dates, with any concessions agreed internally; a rescue team (CSM, solutions engineer, support lead) with short daily internal check-ins; weekly customer check-ins; reassess at four weeks and escalate further if not improving |
| High | 60 to 79 | 1 week | Root cause from the score dimensions, ticket history and 90 days of usage; a dedicated call (not a routine check-in) to find the top three concerns; a 30-day recovery plan with weekly checkpoints shared with the customer; re-engage the executive sponsor in week two; fast-track support with one named contact |
| Medium | 40 to 59 | 2 weeks | Find the dimension pulling the score down; a "value check-in" framed as routine, with relevant customer stories and training on underused features; a short value or ROI summary; monitor every two weeks |
| Low | below 40 | Normal cadence | Enterprise: monthly strategic touch and quarterly reviews; mid-market: every two months and twice-yearly reviews; small business: quarterly automated updates and an annual review. Share releases, watch for expansion signals, start renewal prep 90 days out |

## Renewal radar

Scope: my book, an account or the team; window: the next 120 days by default (180 for enterprise). First learn how renewals are modeled (renewal opportunities, contract records, or a renewal-date field); this mapping decides everything, so ask once if it is unknown.

For each renewal in the window: amount, date, stage, next step, recent account activity, open escalations in email or chat, and whether the champion or signer has changed.

| Signal | Effect |
|---|---|
| No account activity in 30+ days | Risk up |
| Champion or economic buyer changed or left | Risk up |
| Unresolved escalation | Risk up |
| Usage trending down, where tracked | Risk up |
| Active expansion conversation | Risk down, uplift possible |
| Multi-year or auto-renew terms | Risk down |

Verdict per renewal: on track, needs attention, or at risk, with the evidence; tune the weights to what has actually predicted churn for the team. Output the radar table (account, date, amount, status, risk driver, next step, record link), an "act this week" block with the play (executive touch, success review, closing out the escalation), uplift candidates, and hygiene problems: renewals without an opportunity, missing amounts, close dates after the contract end date.

For one named account, expand into a renewal prep brief: history, current sentiment, a pricing or uplift recommendation, and the paperwork timeline worked back from the end date.

### Renewal countdown

| When | Do |
|---|---|
| 120 days out | Review terms and pricing, health and trend, open issues; align internally on strategy |
| 90 days | Schedule the renewal conversation; prepare the value summary (outcomes, usage, milestones); draft the proposal; escalate if at risk |
| 60 days | Present the proposal, negotiate, raise blockers to leadership |
| 30 days | Final terms and signatures; plan post-renewal actions; update the CRM |
| After | Confirm in systems, send thanks and an updated success plan, schedule the next review, look for expansion |

Check notice periods in the contract: an auto-renewing contract with a 60-day notice clause makes day 60, not the end date, the real deadline.

## Onboarding in 90 days

| Phase | Days | Key activities | Gate |
|---|---|---|---|
| Welcome and setup | 1 to 14 | Welcome, kickoff with a draft success plan, technical setup, admin training, data migration if needed, first user training | Environment working, core team trained |
| Activation | 15 to 30 | Check logins, follow-up training for laggards, first business outcome, 30-day review | First value inside 30 days, as a target |
| Adoption | 31 to 60 | Wider feature use, integrations, benchmarking against similar customers, 60-day check-in | New features in use |
| Optimization | 61 to 90 | Advanced use case workshop, ROI measurement, 90-day executive review | Handoff to ongoing management only at yellow or better |

## Business reviews and success plans

Quarterly business review outline: executive summary and highlights; value delivered in the customer's metrics with an ROI summary; usage and adoption with recommendations; support summary and open issues; success plan progress and next quarter's goals; relevant roadmap items and the status of their requests; growth discussion points; action items; renewal readiness.

For a review prepared from CRM evidence, build the kit from what is visible: value delivered since the last review with sources, the adoption story (working and underused), open items and last review's commitments, next-phase plays (expansion and renewal framing), and the agenda with who should attend from the stakeholder map and the asks for their executives.

Executive business review (strategic accounts) adds: partnership summary, alignment with their stated priorities for the year, quantified business impact, a four-quarter health trend and risk assessment, roadmap alignment, whitespace, renewal outlook and strategy, executive-level action items, and an appendix with the stakeholder map and competitive picture.

Success plan: customer overview and stakeholders; two or three business objectives and why they matter; milestones by phase (foundation to 30 days, adoption to 90, value realization to 180, optimization and growth to 365); health tracking; a risk register; a communication plan; an adoption plan; an expansion roadmap; dated notes.

## Expansion signals

| Signal | Type | Priority |
|---|---|---|
| Seat use above about 90% | More seats | High |
| Requests for higher-tier features | Tier upgrade | High |
| Customer cites a competitor for a missing capability you sell | Cross-sell | High |
| Inquiries from a new department | New department | Medium |
| Heavy adoption of current modules | Module cross-sell | Medium |

Conversation: open from value they already get, frame with results from similar customers (only real, sourced ones), propose based on current usage, bring in the economic buyer early (the champion advocates, the budget holder decides), and hand commercial negotiation to the account executive.

## Escalation

| Trigger | Escalate to | Respond within |
|---|---|---|
| Health drops to red | Head of customer success | 24 hours |
| Executive sponsor leaves | CS lead and account executive | 48 hours |
| Critical bug affecting the customer | Engineering and CS leadership | 4 hours |
| Customer evaluating a competitor | CS and sales leadership | 24 hours |
| Renewal at risk with 60 days or less left | Revenue leadership | 24 hours |
| Legal threat | Legal and CS leadership | Immediately |

An escalation note carries: customer, segment and annual value; health score and band; renewal date; a two or three sentence summary; the warning signals; the recommended action; urgency.

## Benchmarks, with care

Published retention benchmarks vary widely by source, segment and year. One commonly circulated set puts median NRR around 115% for enterprise, 108% mid-market and 95% small business, and median annual logo churn around 5%, 10% and 20% respectively; treat such figures as unverified orientation, not targets, and compare against your own cohorts first. A portfolio with most accounts green and only a small share red is the usual aim, but the right mix depends on how the score was calibrated.

## Related

- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md), NRR, GRR and churn definitions.
- [lifecycle-churn.md](lifecycle-churn.md), churn prevention for self-serve products.
- [sales-accounts-and-expansion.md](sales-accounts-and-expansion.md), account plans and whitespace.
- [sales-pipeline-and-deals.md](sales-pipeline-and-deals.md), signal sweeps that include renewals.
- [sales-crm-workflows.md](sales-crm-workflows.md), shared CRM rules and meeting scheduling.
