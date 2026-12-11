# Revenue operations: pipeline stages, CRM automation and data hygiene

Design the opportunity pipeline and the CRM machinery around it: stages with observable exit criteria and required fields, stage hygiene, pipeline metrics with a safe test-account filter, velocity levers and inspection cadence, the core automation recipes (MQL alert, service-level escalation, closed-won handoff, stale deals, recycling, no-shows), deduplication and audits, and a three-view metrics dashboard.

Keywords: pipeline stages, exit criteria, required fields, stage hygiene, pipeline velocity, coverage ratio, concentration risk, crm automation, workflow recipes, closed won handoff, dedup, data hygiene, revops dashboard, forecast accuracy, 파이프라인 단계, 종료 기준, 필수 필드, 파이프라인 속도, 커버리지 비율, CRM 자동화, 중복 제거, 데이터 정리, 레브옵스 대시보드

Lifecycle stages before the opportunity, and scoring, are in [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md); routing in [revops-routing.md](revops-routing.md). Reviewing a live pipeline is in [sales-pipeline-and-deals.md](sales-pipeline-and-deals.md); forecasting in [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md). Approval tiers for discounts are in [deals-desk-and-policy.md](deals-desk-and-policy.md).

## Stages with observable exit criteria

Subjective stages produce bad conversion data and bad forecasts. Each stage needs exit criteria someone could verify from the record.

| Stage | Required fields | Exit when |
|---|---|---|
| Qualified | Contact, company, source, fit score | Discovery call scheduled |
| Discovery | Pain in the prospect's words, current solution, timeline, budget range, decision process | Needs confirmed, next meeting with an agenda |
| Evaluation or demo | Technical requirements, decision makers, economic buyer identified, a compelling event, a mutual action plan | Positive evaluation, proposal requested |
| Proposal | Pricing, terms, stakeholder map, champion has validated it internally | Proposal delivered and reviewed, no open technical blockers |
| Negotiation | Redlines, approval chain, legal and security review started, close date | Terms agreed verbally, contract sent |
| Commit (optional) | All redlines resolved, procurement approval | Signature expected within days |
| Closed won | Signed contract, payment terms | Handoff to customer success complete |
| Closed lost | Loss reason, competitor if any | Post-mortem logged |

Stage probabilities often quoted for such a model (for example 10% discovery, 20% qualification, 40% proposal, 60% negotiation, 80% commit) are placeholders; replace them with your own historical stage-to-close rates once you have enough closed deals.

Hygiene rules:

- Required fields per stage: do not let a deal advance without them.
- Stale alerts: flag deals in a stage beyond about twice that stage's average (for example discovery 14 days, proposal 10, negotiation 21, tuned to the cycle).
- Skip detection: alert when a deal jumps stages (qualified straight to proposal).
- Close date discipline: a pushed date needs a reason; no silent pushes.

## Metrics

Exclude internal and test accounts before computing anything. Use a test-account flag and exact matches against known internal and sandbox domains; a substring filter such as `LIKE '%test%'` also removes real customers like `latest.example`.

```sql
WHERE COALESCE(is_test_account, FALSE) = FALSE
  AND LOWER(TRIM(COALESCE(account_domain, ''))) NOT IN ('acme.example', 'sandbox.acme.example')
```

| Metric | Tells you |
|---|---|
| Stage conversion rates | Where deals die |
| Average time in stage | Where deals stall |
| Pipeline velocity = (open deals x average deal size x win rate) / average cycle days | Revenue flowing per day. Example: 40 deals x 20,000 x 0.25 / 60 days = about 3,333 a day |
| Coverage = open pipeline / remaining quota | Whether there is enough pipeline; 3 to 4 times is a common rule of thumb, lower for high win rates |
| Concentration | Risk when one deal is a large share of pipeline (a common warning line is 40%) |
| Win rate by source | Which channels produce revenue |

A win rate means nothing without its starting stage. Multiplying stage rates is a consistency check: 45%, 55%, 60% and 70% from discovery onward give about 10% discovery-to-close, while 55%, 60% and 70% from qualification give about 23%. Published conversion benchmarks by segment rarely say which they mean; treat them as orientation only.

Velocity levers: more opportunities (inbound, outbound capacity, partners, product-led signups, referrals); larger deals (bundles, usage-based expansion, moving upmarket, value-based pricing); higher win rate (qualification rigor, battlecards, multi-threading, business case tools, demo quality, win-loss reviews); shorter cycles (disqualify earlier, mutual action plans, champion materials, running legal and security in parallel, standard pre-approved terms, executive sponsors for stuck deals).

Forecast accuracy: mean absolute percentage error, the average of |actual - forecast| / actual. Two quarters forecast at 480,000 and 550,000 against actuals of 520,000 and 510,000 have errors of about 7.7% and 7.8%, a MAPE of about 7.8%, while the signed errors cancel to zero, which is why bias (consistently over or under) is tracked separately. Accuracy is often rated excellent under 10%, good to 15%, fair to 25%; those bands are conventions, not standards. Unit economics (CAC, payback, magic number, burn multiple, NRR) are defined in [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md).

## Inspection cadence

- Daily, each rep: next step on every late-stage deal; deals missing a meeting; anything not updated in three days.
- Weekly, the team (45 to 60 minutes): coverage against quota and pipeline created against target, net pipeline change (created minus won minus lost); walk the top 10 late-stage deals and validate commit deals against the qualification framework; the forecast call (commit, best case, pipeline, what moved and why); actions for executive help, pipeline generation and coaching.
- Monthly, leadership: pipeline growth, conversion trends by stage, velocity trend, forecast accuracy.

## Automation recipes

Write the rules on paper before building. Each recipe below is platform-neutral; every CRM and automation tool can express it with its own triggers.

| Recipe | Trigger | Actions | Notes |
|---|---|---|---|
| MQL alert and assignment | Lifecycle stage becomes MQL | Assign by routing rules; notify the owner with lead context (recent pages, downloads); task "follow up" due in the service level (for example 4 hours); team channel post; optional sequence | Exclude leads already owned |
| Service-level escalation | MQL with no contact after, for example, 12 hours | Remind the owner; at 24 hours alert the manager; at 48 hours reassign only under an agreed reassignment rule, otherwise keep the owner and escalate | Exclude leads with a logged call or meeting |
| Auto-MQL at threshold | Score reaches the validated threshold | Set stage and MQL date; suppress marketing nurture; fire the MQL alert | Suppress customers and competitors |
| Meeting booked | Meeting logged from the scheduling tool | Notify the owner with details; set "last meeting booked"; promote a lead to MQL; prep task one hour before | Include recent activity in the alert |
| Deal stage tasks | Opportunity stage changes | Discovery: questionnaire task. Demo: prepare environment. Proposal: send proposal, and alert the deal desk above its threshold. Closed lost: log loss reason, add to win-loss reporting | |
| Closed-won handoff | Deal becomes closed won | Contacts become customers with a start date; assign a CS owner by segment; kickoff task within 2 business days; onboarding emails; notify the CS manager; remove from all sales sequences | Pass deal notes, contract value and key stakeholders |
| Stale deal | Days in stage exceed the stage threshold | Email the owner; task "update or close" in 3 business days; after 7 more days alert the manager; add to a stale-deal list | Per-stage thresholds |
| Recycling | A rejection reason is set | Stage "recycled"; reset engagement but keep fit; low-frequency nurture; recycle date; re-fire the MQL flow if the threshold is crossed again | Track recycled conversion separately |
| Daily activity digest | Every morning | Each owner gets their SQLs and opportunities with meaningful site activity in the last 24 hours | Skip single homepage visits |
| Weekly pipeline digest | Monday morning | Total value, new deals, stale deals, expected closes to the team channel and leadership | |
| No-show | 30 minutes after a meeting with nothing logged | "Sorry we missed you" with a reschedule link; reschedule task next business day; second no-show flags the contact and alerts the manager | |

Cross-tool glue (form to CRM, enrichment, alerts, project tasks; booking to CRM with a prep email; closed won to the CS tool, onboarding project and a shared channel; threshold crossing to ad audiences, the SDR sequence and analytics) follows the same patterns. Re-check consent before adding contacts to ad audiences; see [outbound-compliance.md](outbound-compliance.md).

## Data hygiene

- Deduplication: match on email domain plus company name plus phone; on conflicts, the CRM record wins over the marketing tool and the most recent activity wins for individual fields; run weekly automated dedup with manual review for edge cases.
- Required fields per lifecycle stage, blocking advancement when empty; use progressive profiling rather than long forms.
- Enrichment: providers differ in coverage by region and segment; test a sample before committing (see [outbound-data-and-enrichment.md](outbound-data-and-enrichment.md)).
- Quarterly audit: merge duplicates; re-verify emails on stale contacts; archive contacts with no activity in 12 months or more (subject to the retention policy); check the distribution across lifecycle stages for bottlenecks; spot-check enrichment accuracy on a sample.

## Dashboard

| Metric | Definition | Orientation (unverified, varies widely) |
|---|---|---|
| Lead to MQL | MQLs / leads | Often single digits to low teens |
| MQL to SQL | SQLs / MQLs | Often 30% to 50% |
| SQL to opportunity | Opportunities / SQLs | Often 50% to 70% |
| Pipeline velocity | As above | Depends on contract size |
| CAC | Sales and marketing spend / new customers | Judge with LTV to CAC, often aimed at 3:1 or better |
| Speed to lead | Form fill to first human contact | Minutes for demo requests |
| Win rate | Won / opportunities, from a stated stage | Varies by segment and stage |

Three views: marketing (lead volume, MQL rate, source attribution, cost per MQL), sales (pipeline value, stage conversion, velocity, forecast accuracy), executive (CAC, LTV to CAC, revenue against target, coverage).

## Deliverables

A pipeline configuration (stages, required fields, exit criteria, automation triggers) and a metrics dashboard specification (metrics, data sources, targets), each standalone and ready to build, with platform steps only when the CRM is known.

## Related

- [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md), lifecycle stages, scoring, service levels.
- [revops-routing.md](revops-routing.md), routing, speed to lead, meeting routing.
- [sales-pipeline-and-deals.md](sales-pipeline-and-deals.md), pipeline and deal reviews.
- [deals-desk-and-policy.md](deals-desk-and-policy.md), deal desk approvals.
- [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md), the forecast.
- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md), unit economics.
