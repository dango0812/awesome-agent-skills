# Decision meetings and board deliberation

Runs a meeting whose job is one decision, from the pre-read through independent views, critique and synthesis to a recorded decision, including board and executive formats.

Keywords: decision meeting, board meeting, executive meeting, leadership decision, deliberation, groupthink, options analysis, daci, raci, decision maker, devil's advocate, minority view, board minutes, 의사결정 회의, 이사회, 이사회 회의록, 경영진 회의, 집단사고, 대안 분석, 의사결정권자

## The shape of a decision meeting

A decision meeting succeeds when it ends with one decision, one owner and a date, and when people who disagreed said so before it was made. Three things go wrong most often. People anchor on the first view stated, an easy side question eats the time, and the decision is never stated out loud.

The flow.

1. Pre-read with the question, the options and the criteria (template in `meeting-templates.md`).
2. Independent views, written before anyone sees anyone else's.
3. A critic pass that looks for weak agreement and missing voices.
4. Synthesis of agreement and disagreement into a recommended decision.
5. The decision maker decides. Nobody argues with that call once it is made.
6. The decision is recorded with its owner, date, reasoning and rejected options (see `decision-logs.md`).

Small decisions can skip steps 2 and 3. A pure update meeting with no decision skips straight to actions, and probably should not have been a meeting.

## Name who decides

Before the meeting, write down who decides, who is consulted and who is informed. Name exactly one person as the decider, or one driver who owns getting to a decision. Two owners means nobody owns it. Frameworks such as DACI (driver, approver, contributors, informed) and RACI (responsible, accountable, consulted, informed) all rest on the same rule of one accountable person.

## Worked pre-read: choosing a database migration strategy

This example shows the depth a decision pre-read needs.

- Problem, with numbers and sources. Average query time rose from 50 ms to 400 ms in six months. The 95th percentile rose from 200 ms to 1.2 s. The database holds 500 GB and grows 20 GB a month. Connection pools run out at peak. Fifteen application-side validation rules make up for the missing schema.
- History. A past migration took six weeks. Code changes took three weeks instead of the planned one. The rollback plan mattered, and running both systems in parallel with dual writes made it safe.
- Decision required. Which strategy to adopt, decided by end of week to fit next quarter's plan. Impact on four to eight weeks of engineering work, the architecture, operations and future delivery speed.
- Options, each with description, pros, cons, cost and risk.
  - Stay and optimize. About 2 weeks, low risk, but does not fix the consistency problem and gains may not last.
  - Migrate to a relational database. 6 to 8 weeks, a schema redesign, 4 to 6 hours of downtime, high risk, but fixes consistency and transactions. Favored by engineering, labeled as their view.
  - Hybrid, keeping documents in one store and transactions in another. About 4 weeks first phase, lower initial risk, but two systems to run and consistency between them.
  - Do nothing. Performance keeps degrading until a forced emergency migration.
- Criteria. Performance gain, effect on technical debt, risk (likelihood and impact), total cost, fit with the timeline, reversibility.
- Decision makers. The CTO decides. Engineering and operations leads are consulted. Product and executives are informed.
- Discussion questions by theme. Technical (can downtime stay under 4 hours, what is the rollback plan, how is 500 GB moved). Business (customer impact of downtime, low-traffic windows, effect on the roadmap, two-year cost). Risk (biggest risks, testing before cutover, rollback time, skills on the team). Resources (two engineers full time for eight weeks, outside help, what else slips).
- Empty sections for the decision, rationale, owner, timeline, success criteria and actions, filled in the meeting.

When you summarize such a pre-read for someone, recheck any cost arithmetic before repeating it. Present cost lines as given by the source when you cannot verify them.

## Independent views first

Ask each contributor for a written view before discussion, without seeing the others. This is the strongest guard against groupthink and anchoring. The same works when an agent simulates several perspectives (finance, product, engineering, sales, legal, security, operations, people): run each one alone before showing any of them the others.

Pick only the perspectives the topic needs, usually three to six. Examples.

| Topic | Perspectives |
|---|---|
| Market expansion | Chief executive, marketing, finance, sales, operations |
| Product direction | Chief executive, product, technology, marketing |
| Hiring or org design | Chief executive, people, finance, operations, engineering lead for engineering hires |
| Pricing | Marketing, finance, sales, product |
| Technology choice | Technology, product, finance, security |
| Contracts and legal exposure | Legal, chief executive, finance |
| Data strategy and data rights | Data, AI, legal, security |
| Retention and churn | Customer success, sales, product |
| Engineering delivery and team structure | Engineering, technology, people, finance |

Each view uses the same format and stays short.

```
## [Perspective], [date]

Key points (at most five):
- [finding] - verified or assumed - [high, medium or low concern]

Recommendation: [a clear position]
Confidence: high / medium / low
Source: [where the data came from]
What would change my mind: [a specific condition]
```

Rules for the views.

- At most five points. Trim longer ones to the five that matter most and keep the recommendation and confidence.
- Every point takes a stance. "It depends" is not a point. "Do X if Y holds, otherwise Z" is.
- Every claim is tagged as verified or assumed.
- "What would change my mind" is the most useful line. It makes the view testable.
- A view outside its own area (finance deciding product design) is noted and left out of the synthesis.
- If nobody recommends anything, force a recommendation, even at low confidence.

Each perspective can reason in its own natural way. Finance shows the math. Security weighs probability times impact. Strategy sketches a few possible futures. Product reasons from first principles. Operations maps the process step by step.

## The critic pass

One reviewer reads all views at once and argues, not summarizes.

- Where did views agree too easily? Unanimous confidence on a hard question is a warning, not comfort.
- Which assumptions do all views share without evidence?
- Who is missing from the room? The customer, front-line staff, the people who will do the work.
- What risk did nobody mention?
- Which view strayed outside its area?

Ways to handle conflict.

- Two numbers that cannot both be right (one says acquisition cost is 2,400, another 1,800). Show both, do not pick, ask which dataset each used, and give reconciling them to one owner before the next meeting.
- Different priorities (brand spend against cutting burn). Name the underlying assumption, such as whether revenue grows 40 percent next quarter, and frame it as a bet, not a fight.
- False consensus. Ask each agreeing view for its own independent evidence.

## Synthesis format

```
Decision required: [one sentence]
Perspectives: [one line per view]
Where they agree:
Where they disagree:
Critic's view: [the uncomfortable point]
Recommended decision:
Action items: [owner, deadline]
If you disagree: [the other options and what each implies]
```

## The decider decides

Stop and wait for the decision maker. They approve, change, reject or ask a follow-up. Their call overrides every recommendation. When they overrule a shared recommendation, ask what they know that the views did not, to capture it, not to argue. Record the override with its reason (see `decision-logs.md`). Do not call it controversial in the notes. It is simply the decision. If the same override happens three or more times, point out the pattern. The working assumptions probably need updating.

With nobody available to decide, stop at the synthesis and mark the decision as pending. Never present a recommendation as a decision.

## Extend or cut short

Extend when a real new risk appears, when a data conflict changes the options, when the decider asks a question that needs fresh views, or when the actions are unclear or unowned. Extend with a small round on the new question only, not a full restart.

Cut short when the decider has already decided (record it and stop), when the views agree with real evidence and no conflict (skip the critic), or when it turns out to be an update (go to actions).

Never skip the decision being stated and recorded.

## Failure modes

| Failure | Sign | Fix |
|---|---|---|
| Groupthink | Every view agrees with high confidence | Rerun the views in isolation. Ask for the strongest argument against. |
| Analysis paralysis | Thorough analysis, no recommendation | Demand a bet. Low confidence is allowed. |
| Bikeshedding | 30 minutes on a detail anyone can grasp, such as a button color in a pricing debate | Log it as a separate action handled in writing and return to the main item. |
| Scope creep | New items keep appearing | Park them with who raised them and when they will be handled. |
| Decision amnesia | A settled question comes back | Check the decision log before the meeting. Say when it was decided and ask if they want to reopen it. |
| Old debate leaking in | A rejected idea or an unapproved argument returns as if agreed | Load only approved decisions as context, never raw transcripts. |
| Fading late views | Views written last in a long session are thinner | With seven or more views, run them in two batches before the critic. |

## Board meeting format

Board agenda. Standing items first. Changes in the decision log since last meeting (5 minutes). Open actions from last meeting (10 minutes). Blockers that need a board decision (5 minutes). Then items with type, lead, context, decision needed, success criteria, past decisions and timebox. Then an out of scope list and the pre-read.

Board minutes record the approved outcome, not the debate.

```markdown
# Board meeting, [date]

Agenda: [title]   Present: [names or roles]   Facilitator: [name]
Status: approved by [name] / pending review

## Decisions
### [title]
Agenda item:
Decision: [one statement]
Rationale: [one to three sentences]
Owner:   Deadline:   Review date:
Override: [if the decider overruled the recommendation, what and why]

## Action items
| # | Action | Owner | Deadline | Review date | Status |

## Rejected proposals (do not reopen without new information)
| Proposal | Rejected by | Reason |

## Open questions carried forward
1. [question] - owner - due

## Risk register updates
| Risk | Likelihood | Impact | Owner | Mitigation | Status |

## Next meeting
Suggested date:   Items triggered by review dates:   Pre-read:
```

Keep the full discussion record separate from the minutes, and do not load it as context for future meetings unless someone asks for it.

## Meeting health

Score a decision or board meeting afterwards and watch the trend.

| Measure | Healthy | Unhealthy |
|---|---|---|
| Action items | 3 to 7 | 0, or more than 10 |
| Decisions with a clear owner | All | Under 80 percent |
| Open questions left | 1 to 3 | More than 5 |
| Overrides by the decider | 0 to 2 | More than 5 (context mismatch) |
| Perspectives used | 3 to 6 | Every one available (noise) |
| Conflicts surfaced | At least 1 | 0 (groupthink risk) |

Action items that keep running above eight suggest the meeting is too rare. Conflicts that are always zero suggest views are not really independent.

## Related

- [decision-logs.md](decision-logs.md) - decision log. Where the decision, override and rejected options are recorded.
- [agendas-and-pre-reads.md](agendas-and-pre-reads.md) - pre-read. The general pre-read and agenda rules.
- [meeting-templates.md](meeting-templates.md) - decision meeting. The fill-in decision template.
- [running-the-meeting.md](running-the-meeting.md) - parking lot, facilitation. Holding the room during the meeting.
- [briefings-and-call-prep.md](briefings-and-call-prep.md) - board meeting. Preparing one attendee for a board meeting.
- [../brainstorm/premise-challenge.md](../brainstorm/premise-challenge.md) - critic, assumptions. Testing shared assumptions before deciding.
- [../work-writing/stakeholder-updates.md](../work-writing/stakeholder-updates.md) - board, executives. Writing the update a board or executive reads.
