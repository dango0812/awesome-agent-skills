# Sales engineering: technical discovery, demos, proofs of concept and RFP coverage

The technical side of a complex sale: a five-phase flow from discovery to proposal, weighted requirement coverage with a bid rule, a technical demo plan with recovery tactics, proof-of-concept qualification, scope, success criteria and a weighted scorecard, technical objections, and the technical proposal outline.

Keywords: sales engineering, solutions engineer, technical discovery, technical demo, proof of concept, poc scorecard, success criteria, requirement coverage, compliance matrix, technical proposal, vendor lock-in, 세일즈 엔지니어링, 기술 영업, 기술 데모, 개념 검증, 성공 기준, 요구사항 충족도, 기술 제안서

Discovery and demo talk tracks for account executives are in [sales-enablement.md](sales-enablement.md); the bid or no-bid decision and contract terms are in [deals-desk-and-policy.md](deals-desk-and-policy.md); writing the full RFP response is in [../work-writing/rfp-and-grant-responses.md](../work-writing/rfp-and-grant-responses.md).

## Five phases, each with a gate

| Phase | Work | Gate before moving on |
|---|---|---|
| 1. Discovery | Technical discovery calls; map current architecture and pains; integration needs and constraints; security and compliance requirements; competitors in the deal | Enough coverage to be worth pursuing (for example over half the weighted requirements, with only a few must-have gaps) |
| 2. Solution design | Map capabilities to requirements; integration architecture; customization effort; differentiation; architecture diagrams | At least one real differentiator per customer priority; if none, raise it with product |
| 3. Demo | Environment matching their use case; script with points per stakeholder; objection prep; rehearse failure and recovery | The script covers every must-have requirement |
| 4. Proof of concept | Scope, success criteria, timeline; phased testing; scorecard | Scorecard passes and all must-have criteria are met |
| 5. Proposal and close | POC results; technical proposal and implementation plan; remaining objections with evidence; support pricing talks; win-loss review afterward | |

## Requirement coverage

Rate each requirement and weight it by priority:

| Coverage | Credit | How to answer |
|---|---|---|
| Full | 100% | Describe the capability with evidence |
| Partial | 50% | Explain the configuration or workaround and its limits |
| Planned | 25% | Give the roadmap date and the interim approach |
| Gap | 0% | Acknowledge it and propose an alternative |

Weights: must-have 3, should-have 2, nice-to-have 1. Weighted coverage = sum of (weight x credit) / sum of (weight x 100%). Example: four must-haves (three full, one partial), four should-haves (two full, one partial, one gap) and two nice-to-haves (one planned, one gap) give (3 x 350 + 2 x 250 + 1 x 25) / (1,200 + 800 + 200) = 1,575 / 2,200, about 72%.

A workable rule: bid when weighted coverage is above about 70% with few must-have gaps; treat 50% to 70% as a conditional bid needing an executive decision; decline below 50% or with many must-have gaps. Must-have gaps usually disqualify on their own, so read the gap list, not just the percentage. Roadmap items count as planned, never as full.

A weighted bid scorecard (1 to 5 per factor) is a useful second view: technical fit 25%, relationship 20%, competitive position 20%, deal value against effort 15%, strategic importance 10%, win probability 10%. Scoring 4, 3, 3, 4, 4, 3 gives 3.5, which is a common "bid" line (2.5 to 3.4 conditional, below 2.5 no-bid or information only).

No-bid warning signs: no prior contact (a blind RFP), requirement wording that mirrors a competitor's product (a wired RFP), an unrealistic timeline, must-haves outside your platform, an undefined or mismatched budget. A full response commonly takes 40 to 80 hours across analysis, writing, diagrams, demo prep, review and formatting; weigh that against the deal value.

Answer writing: answer the question first, then elaborate; mirror their requirement numbering and terminology; one consistent coverage scale; examples and diagrams; cross-reference rather than repeat; one editor for consistency across authors. Avoid empty superlatives, answering a different question, contradictions between sections, and overcommitting on gaps.

## Technical demo

Pre-demo: confirm attendees and roles, the must-have requirements to show, a working environment with their kind of data, and a backup (second environment or recording).

| Segment | Time | Content |
|---|---|---|
| Opening | 5 min | Goals, agenda, confirm priorities |
| Use case 1 to 3 | 6 to 7 min each | Restate their problem, show the workflow, state the outcome, ask a question |
| Integration | 10 min | Their stack, live where possible: APIs, webhooks, authentication, sync frequency, limits |
| Admin and security | 5 min | Access control, single sign-on, audit logs, data residency |
| Close | 5 min | Summary, open questions, next step |

A deep technical session (45 to 60 minutes) covers architecture and hosting, data flow and storage, scalability and the uptime commitment; security and compliance (certifications held, encryption at rest and in transit, access control, audit logging, data residency, penetration testing cadence); integrations and API; implementation, migration and support. Say "I don't know, I'll follow up" rather than guess, and send a written technical summary within a day.

Recovery: if the demo breaks, switch to the backup, describe what they would have seen, offer a recording, and move on. If a question derails the flow, answer briefly or park it and return. If the room seems disengaged, ask whether this addresses what they need and skip to what does.

## Proof of concept

Not every deal deserves one. Worth it when the deal value justifies roughly 80 to 200 hours of engineering time, a champion will take part, the POC is a defined step with a decision date, budget is allocated or in process, and technical stakeholders are available. Warning signs: a "free trial" with no evaluation commitment, no decision-maker or budget owner, a competitor already chosen (you are the comparison), expectations of a long-running production environment, no success criteria.

Scope in writing, signed by both sides: 3 to 5 use cases (not "everything"), the integrations, the data (sample, synthetic or a production subset), users and roles, a fixed duration, success criteria per use case, an explicit out-of-scope list, and a change request process.

| Complexity | Duration | Use cases | Integrations |
|---|---|---|---|
| Low | About 3 weeks | 2 to 3 | 0 to 1 |
| Medium | About 5 weeks (setup, two weeks core testing, a week of edge cases, a week of evaluation) | 3 to 5 | 2 to 3 |
| High | 6 to 8 weeks | 5 to 8 | 4 or more |

Keep it under about 8 weeks, show the strongest capabilities early, hold a checkpoint at each phase end, and keep a buffer in each phase. Name the customer's technical sponsor, business validators, IT and security contact, and end users for usability. Engagement: a short daily champion check-in, a weekly written progress note to all stakeholders, a review at each phase change, and a final executive readout.

Success criteria must be specific, measurable, agreed, relevant and time-bound, and preferably 15 or fewer. Examples: "processes [N] transactions per hour without errors", "API response under [X] ms at the 95th percentile with [N] concurrent users", "two-way sync with [system] within [Y] minutes", "single sign-on supports all required flows", "new users complete [task] in [N] minutes unaided". Avoid vague ("performs well"), unmeasurable ("users like it"), feature-shaped ("must have feature X" instead of "must solve problem Y") and moving criteria.

Weighted scorecard, 1 to 5 per category: functionality 30%, performance 20%, integration 20%, usability 15%, support 15%. Example: 4, 3, 4, 5, 3 gives 3.8. Common reading: 4.0 or more strong pass, 3.5 to 3.9 pass with conditions, 3.0 to 3.4 conditional, under 3.0 fail. The go decision also needs all must-have criteria met, positive champion and decision-maker sentiment, no unresolved critical blockers, and a clear implementation path. Failure modes to prevent: scope creep, an absent champion, bad data, environment problems, moving goalposts, an overrun timeline, and technical blockers without an engineering owner. Close with a final report: scope, results per criterion, scorecard, issues and resolutions, recommendation.

## Technical objections

Ask before answering, use evidence, be honest about gaps, never disparage a competitor, and connect back to outcomes.

| Objection | Path |
|---|---|
| "You lack feature X" | Acknowledge; ask what they need it for; show how you solve that need; a reference who had the same concern |
| "Competitor Y is better at Z" | Acknowledge their investment; ask which aspects matter; explain your different approach and why; quantify the practical difference |
| "Too expensive" | Compare total cost of ownership (implementation, training, maintenance, time to value), not license price; show the payback math |
| "Vendor lock-in" | Show open standards, APIs, data export and migration live; offer a reference who evaluated this |

More objections and the live-deal routine are in [sales-objections.md](sales-objections.md).

## Technical proposal outline

1. Executive summary: business context, proposed solution, key value, recommended approach.
2. Requirements summary: coverage overview, key differentiators, gap mitigation plan.
3. Solution architecture: overview, components, integration architecture, security architecture.
4. Implementation plan: phases, timeline, resources on both sides, training.
5. Risks and mitigations.
6. Commercial summary: pricing overview and an ROI projection with the math shown.
7. Next steps.
8. Appendices: full compliance matrix, reference customers, diagrams, relevant roadmap items (dated, clearly marked as plans).

## Related

- [sales-enablement.md](sales-enablement.md), discovery and demo scripts, ROI calculators.
- [sales-objections.md](sales-objections.md), objection library and live-deal handling.
- [deals-desk-and-policy.md](deals-desk-and-policy.md), bid decisions and contract terms.
- [competitors-battlecards.md](competitors-battlecards.md), competitive cards for evaluations.
- [../work-writing/rfp-and-grant-responses.md](../work-writing/rfp-and-grant-responses.md), writing the response.
