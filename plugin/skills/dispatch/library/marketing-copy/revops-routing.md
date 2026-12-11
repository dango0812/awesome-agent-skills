# Revenue operations: lead routing and speed to lead

Get every qualified lead to the right owner fast: routing methods and a most-specific-first decision tree, round robin with capacity, territory, named-account and multi-contact rules, speed to lead targets and escalation, enrichment at form submission with safe fallbacks, meeting scheduling, no-shows, and how to measure response time.

Keywords: lead routing, round robin, territory routing, named account routing, abm routing, speed to lead, response time, sla escalation, form enrichment, meeting routing, no-show workflow, fallback owner, 리드 라우팅, 리드 배분, 라운드 로빈, 영업 지역 배정, 응답 속도, 리드 응대 시간, 미팅 배정, 노쇼 대응

Stage definitions, MQL rules and scoring are in [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md). Pipeline stages, CRM automation recipes and hygiene are in [revops-pipeline-and-crm.md](revops-pipeline-and-crm.md).

## Routing methods

| Method | How it works | Best for |
|---|---|---|
| Round robin | Spread evenly across reps | Equal territories, similar deal sizes |
| Territory | By geography, vertical or segment | Regional teams, industry specialists |
| Account based | Named accounts go to named reps | Account-based motions, strategic accounts |
| Skill based | By deal complexity, product line or language | Varied product lines, global teams |

Essentials: route to the most specific match first, then fall back to general; always have a fallback owner, because unassigned leads go cold; let round robin account for capacity and availability (leave, full pipeline); log every routing decision so it can be audited and improved.

## Decision tree template

Work down the list and stop at the first match:

1. Named or target account: the account owner.
2. Likely large contract (estimated from size and industry, for example above 50,000 a year): the enterprise team.
3. Product-led signup with team usage: the product-led sales specialist.
4. Matches a territory: the territory owner.
5. Otherwise: round robin across available reps. No rep available: a team queue with a 1-hour service level.

A hybrid variant: size above 1,000 goes to enterprise, sub-routed by geography; regulated verticals (healthcare, financial) go to a vertical specialist; everything else is round robin weighted by geography.

## Round robin rules

1. Distribute evenly across eligible reps.
2. Skip reps on leave, at capacity or with a full pipeline.
3. Optionally give reps below quota a slight priority, if the team agrees.
4. Reset counts weekly or monthly.
5. Log every assignment.

In a CRM without a built-in rotation, a counter property works: the workflow reads the counter, assigns the matching rep, increments it (resetting at the number of reps), and creates the follow-up task with its deadline. In larger CRMs, a record-triggered flow can look up the next available rep from a small assignment table, check availability, capacity and territory, assign, create the task, and record the last assignment time.

## Territories

| Dimension | Example split |
|---|---|
| Geography | Regions or countries, with an international team for the rest |
| Company size | 1 to 50 inside sales; 51 to 500 mid-market; 501 to 5,000 enterprise; above 5,000 strategic accounts |
| Industry | Tech, financial, healthcare specialists; a general pool for the rest |

## Named accounts and buying committees

1. Define the target list (often 50 to 500 accounts) and give each one owner in the CRM.
2. Any lead from a target domain goes to that owner. Match on email domain first; a fuzzy company-name match needs a human check; reverse-IP resolution only identifies anonymous visitors roughly.

| Tier | Accounts | Routing | First response |
|---|---|---|---|
| 1 | Top 20 strategic | Named owner, instant alert | 1 hour |
| 2 | Top 100 targets | Named owner, standard alert | 4 hours |
| 3 | Industry and size match | Territory or round robin | Same business day |

When several contacts from one account engage: route them all to the same owner, tell the owner about each new contact, track an account-level engagement score, and raise a buying-committee alert when three or more contacts engage.

## Speed to lead

Fast response matters, but the often quoted figures are old. A 2007 lead response study reported that the odds of qualifying a web lead were about 21 times higher when contact came within 5 minutes rather than 30, and a 2011 business-press analysis found firms that responded within an hour were about 7 times as likely to qualify the lead as those that responded later. Treat these as directional, from phone-heavy inbound programs of that era, not as current benchmarks; measure conversion by response time in your own data.

A common escalation pattern, to adapt to the team's agreed rule:

1. On MQL creation: assign by routing rules, push and email the rep, create a task with a short deadline (for example 5 minutes for demo requests), start the timer.
2. 15 minutes without logged activity: alert a backup rep.
3. 30 minutes: alert the manager.
4. 60 minutes: reassign by round robin, only if the team agreed a reassignment rule; otherwise keep the owner and escalate.

Measure weekly: average and median time to first contact (the median resists outliers), the share contacted within the service level (a common target is 90% or more), contact rate by time of day to find coverage gaps, and conversion by response time. Separate system latency (form to assignment) from human response (assignment to first contact).

## Enrichment at form submission

Use this when enrichment decides the next step after a demo or contact form, or flags a signup for sales help.

Keep submission and routing separate. Accept and record a valid submission before depending on any third-party lookup, and keep the submitted values and attribution. An enrichment failure must not lose the lead, reject it falsely or block a valid signup. Reuse verified CRM data and fresh cached matches before paying for another lookup. Record a stable submission ID so a replayed webhook does not create a second contact, task, alert or booking. A personal email domain cannot identify a company: ask for the minimum missing company detail or send it to a human queue.

Agree the branches before building:

| Evidence | What the visitor sees | CRM and handoff |
|---|---|---|
| Existing customer or named account, verified match | The right owner's or support booking, or a confirmation | Keep the account owner and relationship |
| Verified fit, assigned rep available | A booking link for that rep | One assignment and task, with source and reason |
| Verified fit, no rep available | Confirmation with an honest response time | Team queue plus an escalation deadline |
| Missing, ambiguous, stale or failed enrichment | A normal confirmation, or one necessary clarifying field | Pending queue; submission kept |
| A clear disqualifier backed by reliable evidence | A useful alternative or a respectful message | The real reason recorded; follow the retention policy |

Never reject only because a data provider returned nothing, and keep real disqualifiers separate from an unknown score. Never infer sensitive traits to decide eligibility.

Bound the wait: pick a response budget from observed latency, run only the required lookups inside it, and finish slower research in the background. If the budget runs out, show the fallback and mark enrichment pending. Late results may fill accepted fields and alert the current owner, but must not silently move an assigned lead, swap a calendar already shown, or create a second booking or task; check the current assignment before writing and log any deliberate reassignment with its reason. For a signup, enrichment can personalize the next step or create a sales handoff; it is not a hidden access gate.

Before launch, replay test cases: existing customer, new good-fit lead, unknown company, a false company match, an exhausted quota, a timeout followed by a late success, a duplicate submission, and an unavailable owner. Check the visible page and the resulting records and tasks, not just the workflow's success flag. Run in shadow mode first (record the proposed route without changing anything), then a limited pilot, comparing completion, routing accuracy, time to assignment, time to first human response, booking rate, fallback frequency and duplicate tasks against the current flow.

## Meetings and scheduling

- Round-robin booking: one team event with all eligible reps, even distribution, each rep owning their calendar, buffers of about 15 minutes, and a minimum notice (for example 4 hours).
- On booking: match the invitee to a CRM contact; if the contact already has an owner, book that owner instead of the rotation; if new, create the lead, route it and log the meeting. A booked meeting is high intent, so promote the contact to MQL.
- Route by criteria: large companies to enterprise calendars, existing customers to the account owner, everyone else to the SDR rotation.
- Before the meeting: fill the CRM record, send the rep a prep note (recent pages, content, prior conversations) and create a prep task.
- No-shows: 30 minutes after the start, if no call or notes are logged, send a short "sorry we missed you" with a reschedule link, create a reschedule task for the next business day, and flag the contact and alert the manager after a second no-show.

## Deliverable

A routing specification: the decision tree, rules by method, fallback owner, service levels and escalation, the enrichment branch table and response budget, meeting routing, and the measurement plan. Give platform-specific steps only when the CRM is known.

## Related

- [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md), stages, MQL and scoring.
- [revops-pipeline-and-crm.md](revops-pipeline-and-crm.md), pipeline stages, automation and hygiene.
- [outbound-data-and-enrichment.md](outbound-data-and-enrichment.md), enrichment providers, caching and costs.
- [outbound-reply-handling.md](outbound-reply-handling.md), handling outbound replies and meetings.
- [measure-first-party-tracking.md](measure-first-party-tracking.md), keeping form source data intact.
