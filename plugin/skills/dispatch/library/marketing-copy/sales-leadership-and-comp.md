# Sales leadership: revenue health, qualification, sales models, compensation and ramp

For whoever owns revenue: the diagnostic questions and board metrics (with formulas stated correctly), six pressure-test questions before committing a number, a `MEDDPICC` qualification scorecard, how self-serve, inside and enterprise motions differ, commission plans with worked math, hiring and a six-week ramp, and churn anatomy with a simple retention model.

Keywords: sales leadership, revenue leader, cro, board metrics, pipeline coverage, meddpicc, qualification scorecard, sales model, sales compensation, commission plan, accelerators, clawback, sales ramp, sales hiring, churn anatomy, 영업 리더십, 매출 책임자, 이사회 지표, 자격 검증, 영업 모델, 영업 보상, 커미션 설계, 신규 영업 온보딩, 이탈 분석

Unit economics definitions (magic number, CAC payback, NRR) are in [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md); forecasting in [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md); pricing decisions in [pricing-strategy.md](pricing-strategy.md); customer health and renewals in [customers-health-and-renewal.md](customers-health-and-renewal.md). Pay, performance and termination practices are subject to employment law; check locally.

## Diagnostic questions

- Revenue health: what is net revenue retention, and gross retention? What share of growth comes from expansion against new customers? Below 100% NRR, new sales are filling a leaking bucket.
- Pipeline: coverage (pipeline divided by the remaining quota) by stage; the top 10 deals by value, who closed them, how long they took, what drove them; stage conversion and where deals die.
- Team: what share of reps hit quota last quarter; how long new reps take to reach quota; cycle-length variance by segment (high variance means unpredictable forecasts).
- Pricing: how customers describe the value they get; when prices last rose and what happened to win rate. Almost no price pushback can mean underpricing; treat any specific threshold as a heuristic.

## Board metrics

| Metric | Common target | Warning |
|---|---|---|
| ARR growth | Depends on stage | Slowing for two quarters or more |
| Net revenue retention | Above about 110% | Below 100% |
| Gross revenue retention | Above about 85% to 90% annually | Below about 80% |
| Pipeline coverage entering the quarter | About 3x (inbound-heavy) to 4x (outbound-heavy) | Below 2x |
| Magic number | Above about 0.75 | Below about 0.5: fix unit economics before spending more |
| CAC payback | Under about 18 months | Over 24 months |
| Reps at quota | Roughly 60% to 70% | Under half: quota, ramp or plan calibration problem |

These are widely used rules of thumb, not standards. State formulas precisely:

- Magic number on revenue = (this quarter's revenue minus last quarter's) x 4 / last quarter's sales and marketing spend. On ARR it is net new ARR / last quarter's sales and marketing spend, with no x 4, because ARR is already annual; multiplying net new ARR by 4 double-counts. Example: 600,000 net new ARR on 800,000 of spend gives 0.75.
- CAC payback in months = sales and marketing spend / (new ARR x gross margin) x 12. The same example at 80% gross margin: 800,000 / (600,000 x 0.8) x 12 = 20 months.
- Revenue waterfall: opening ARR + new + expansion - contraction - churn = closing ARR. NRR = (opening + expansion - contraction - churn) / opening.

Red flags: NRR down two quarters running (the value story is breaking); coverage below 3x entering the quarter (the miss is already forecast); win rate falling while cycles lengthen (competitive pressure or a drifting customer profile); fewer than half of reps at quota.

## Six questions before committing a number

1. Coverage this quarter, by stage and stage-weighted, against 3x (inbound-heavy) or 4x (outbound-heavy).
2. Win rate this quarter against the last four, stage by stage, and where it leaks.
3. Retention split into gross retention, contraction and expansion. A 110% NRR with 95% gross retention is a different business from 110% with 80%.
4. Ramp for the last four hires: days to first deal and to full quota; a plan that hires reps must include their ramp.
5. Median discount this quarter against the last four, and where it creeps (see [deals-desk-and-policy.md](deals-desk-and-policy.md)).
6. Pipeline source mix (marketing, sales, partner); one source above about 80% is concentration risk.

## `MEDDPICC` qualification

If you cannot answer every letter, you have a conversation, not a qualified opportunity.

| Letter | Question | Score 1 | Score 2 | Score 3 |
|---|---|---|---|---|
| Metrics | What is the quantified impact? | No numbers | Approximate value | Specific ROI model |
| Economic buyer | Who approves the budget? | Unknown | Named, not engaged | Engaged directly |
| Decision criteria | How will they choose? | Vague | Partly defined | Written and weighted |
| Decision process | What steps lead to signature? | Unknown | Described verbally | Steps and timeline confirmed |
| Paper process | Contract, legal, procurement, security path | Unknown | Basic awareness | Contacts and process known |
| Identify pain | Why now, and what if nothing changes? | No urgency | User-level pain | Executive-level pain with consequences |
| Champion | Who sells for you when you are absent? | No advocate | Friendly contact | Actively selling internally |
| Competition | Who else, and where do you stand? | Unknown | Identified | Position mapped, difference clear |

Eight letters scored 1 to 3 give 8 to 24. A common reading: 16 or more is qualified; under 12 should not be forecast. Useful questions: "What triggered this now rather than six months ago?", "When we get to final terms, who signs?", "Does procurement, legal or security get involved, and how long does that usually take?", "If the decision went the wrong way, who would be disappointed?". Start the paper process early; legal and procurement kill deals that looked done. Red flags: no metrics (no business case), only the user buyer known, pain felt by users but not by the budget holder, an enthusiastic champion without influence.

## Sales models

| | Self-serve, product-led | Inside sales | Enterprise |
|---|---|---|---|
| Typical contract | Card payment, low | About 5,000 to 25,000 a year | About 50,000 a year and up |
| Cycle | Minutes to days | About 30 to 60 days | About 3 to 12 months |
| Flow | Site, free trial or plan, activation, product-qualified lead, expansion | Inbound or light outbound, SDR qualifies, AE discovery, demo, proposal, close | Account targeting, executive outreach, discovery, proof of concept, security review, legal, procurement, close |
| Watch | Free-to-paid conversion, time to activation, expansion from the self-serve base | MQL to SQL, SQL to close, cycle length, AE productivity | Pipeline quality over volume, proof-of-concept win rate, cycle length |
| Team shape (rules of thumb) | Sales joins on signals: many seats, usage spikes, hitting limits, a new economic buyer | About 1 SDR per 3 or 4 AEs | About 1 solutions engineer per 3 or 4 AEs; named high-touch success managers |

Benchmarks quoted for these (free-to-paid rates, quota per rep, accounts per success manager) vary widely by product and price; set your own from cohort data.

## Compensation

Pay drives behavior; design it precisely.

| Role | Base and variable (typical) |
|---|---|
| SDR | About 60 to 70 base, 30 to 40 variable, paid on qualified meetings or pipeline created |
| Inside AE | About 50 / 50 |
| Enterprise AE | About 55 to 60 base, 40 to 45 variable |
| Sales leader | About 50 / 50 on team results |
| Success manager, retention focus | About 70 / 30 |
| Success manager, expansion focus | About 60 / 40 |

Commission rate = variable pay at target / quota. Example: 80,000 base plus 80,000 variable (160,000 on-target earnings) against an 800,000 ARR quota gives a 10% rate. Accelerators above quota keep top performers going, for example 1.25 times the rate (12.5%) from 101% to 125% of quota, 1.5 times (15%) from 126% to 150%, and 2 times above that.

SDR plans pay per qualified meeting held (often with a bonus when a meeting becomes a won deal) or per pipeline created, with a higher rate above target. Clawbacks recover commission when a customer leaves early (for example in full within 90 days and half within 180) so reps qualify carefully; whether and how commissions can be recovered depends on employment law and the written plan, so check both. Short incentives (a bonus for a first deal in a new vertical, a higher rate on prepaid annual deals) work when rare; frequent ones teach reps to wait for them. Multi-year and prepaid deals can earn a modest uplift to align pay with cash, with the rules written down.

## Hiring and ramp

What good looks like: SDRs who are resilient, coachable and write clear emails without templates; inside AEs who can describe their discovery process, know their numbers and build their own pipeline; enterprise AEs who have closed six-figure deals and can name the stakeholders in a complex one; a sales leader who has scaled a team to twice your size, built a pay plan and hired from a repeatable process rather than personal relationships.

Interview in three stages: a screen; a structured manager interview on process, examples and numbers; a role-played discovery call with a debrief. In the role play, check whether they prepared, asked before pitching, handled pushback without folding, and confirmed a dated next step.

| Week | Focus |
|---|---|
| 1 | Company, product, customer profile; sandbox; shadow calls |
| 2 | Process, tools, messaging; call reviews; first emails |
| 3 | First sequences and meetings; shadow closes |
| 4 | Own discovery calls with manager review |
| 5 | Full cycle with weekly coaching |
| 6 | Quota starts at a fraction (for example 25%) and steps up over following months |

Set ramp expectations in writing and review them openly; growth-stage ramps much beyond 90 days usually point to the hiring profile or enablement. Performance plans need specific, measurable targets, a fixed period and weekly check-ins.

## Churn anatomy and a retention model

| Type | Usual cause | Lever |
|---|---|---|
| Logo churn | No value, poor fit, champion left, competitor | Root-cause review, tighter qualification |
| Revenue churn | Cancellations plus downgrades | Both of the above |
| Involuntary | Failed payments | Payment recovery ([lifecycle-dunning.md](lifecycle-dunning.md)) |
| Voluntary | A deliberate decision | Exit interviews and intervention |
| Contraction | Over-bought, budget cut, smaller team | Right-sizing, annual terms |

Quarterly, categorize churned accounts (never adopted; budget cut; switched, and why; champion left; shut down or acquired), look for patterns by profile, behavior and timing (months 3, 6 and 12 are common cliffs), and act: tighten qualification, build early warnings from leading indicators (falling logins, stalled adoption, no review in 90 days, rising escalations), and intervene before the cliffs. Exit interviews for larger accounts should be run by someone other than the account's own manager, recorded verbatim, and fed back to product and sales monthly.

Simple model: NRR is roughly gross retention plus the expansion rate. Gross retention of 88% with 27% expansion gives about 115%. Reaching 120% means raising retention to 92% with 28% expansion, or expansion to 32% at 88%; fixing the leak first is usually more durable. Sequence expansion: activation in the first quarter, then seats, then upgrades, then cross-sell or a multi-year renewal.

## Related

- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md), metric definitions.
- [revops-pipeline-and-crm.md](revops-pipeline-and-crm.md), stages, velocity and inspection cadence.
- [sales-pipeline-and-deals.md](sales-pipeline-and-deals.md), team pipeline and deal reviews.
- [deals-desk-and-policy.md](deals-desk-and-policy.md), discount discipline.
- [customers-health-and-renewal.md](customers-health-and-renewal.md), health scores and renewals.
- [pricing-strategy.md](pricing-strategy.md), pricing models and price increases.
