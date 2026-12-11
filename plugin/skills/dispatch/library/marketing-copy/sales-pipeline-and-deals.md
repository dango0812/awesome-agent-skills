# Sales: pipeline reviews and deal work

Read a pipeline and individual deals from CRM data and make them move: a stage-by-stage pipeline review with risk flags, a team scoreboard for a sales leader, a single-deal review with evidence-adjusted probability, a recurring signal sweep, the gap map to the next stage, slip scenarios against quota, a business case and mutual action plan, and a stakeholder map.

Keywords: pipeline review, deal review, at-risk deals, stale deals, coverage ratio, team pipeline, deal signals, slip scenario, mutual action plan, business case, stakeholder map, champion, multi-threading, close plan, 파이프라인 리뷰, 딜 리뷰, 위험 딜, 커버리지 비율, 상호 실행 계획, 이해관계자 맵, 챔피언, 클로징 계획

The shared rules for any CRM-connected work (ground on the live schema, cite values, untrusted content, writes only on request) are in [sales-crm-workflows.md](sales-crm-workflows.md); this file assumes them. Forecast calls and categories are in [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md). Pipeline stage design is in [revops-pipeline-and-crm.md](revops-pipeline-and-crm.md).

All of the reviews below read only. Fixes (a stage, next step or close date) are shown with their evidence and applied through an explicit update when the user asks; see [sales-crm-workflows.md](sales-crm-workflows.md).

## Ground first

Every one of these jobs starts the same way: find the org's own stage names and exit criteria, forecast categories, qualification framework (budget, authority, need, timeline, or a richer framework the team runs), required stakeholders, average deal size and cycle length, and where quota lives. Use the live CRM schema and what the user or project context already said. If the answer depends on a fact nobody gave, ask one question and suggest saving the answer in the project instructions; otherwise use a clearly labeled default. Thresholds flex to the cycle: 14 days quiet is a different signal in a 30-day cycle than in a 9-month one.

## Pipeline review

Scope: "my pipeline" (the current user as owner) by default, or a named rep or team; period: the current quarter or a date range. If the personal scope is empty, stop and ask; never silently widen to the whole org.

1. Pull open opportunities closing in the period (stage, amount, close date, created date, next step, last activity, owner, type), plus the last two quarters of closed deals for baselines.
2. Roll up by stage: count, total value, average age in stage (from stage history where available, otherwise from created date; say which), how many have a blank next step, and how many have no activity in 14 or more days.
3. Flag risk:
   - Stale: no activity in 14+ days (tuned to the cycle).
   - Slipping: close date in the past, or moved out two or more times.
   - Blank next step.
   - Stuck: in the current stage more than twice that stage's median.
   - Single-threaded: only one contact with activity.
   - Org-specific rules, for example "no security review by late stage".
4. Coverage: weighted pipeline against quota, or against the same period last quarter. A common heuristic is three times coverage of the remaining gap; note when below it.
5. Output: a summary (open count and value, weighted value, coverage, at-risk count and value), a by-stage table, an at-risk table (account, stage, value, close date, flags, suggested action, a link to the record or the export row), conversion signals from the baseline (stage-to-stage rates, win rate, median cycle), and a recommended focus: the largest at-risk deal and its action, the stage with the most stuck deals, and the coverage action if short.

## Team pipeline, for a sales leader

1. Resolve the team from whatever the CRM models (manager hierarchy, role hierarchy or a given list). If quotas are not visible anywhere, ask once.
2. Pull the team's opportunities closing this period and closed-won per rep.
3. Scoreboard per rep: closed, commit, weighted (sum of amount times probability), gap to quota, and a one-word call: ahead, on track, behind. A rep whose commit exceeds their weighted total probably has optimistic stages; challenge it.
4. Deals that decide the quarter: the 3 to 5 opportunities that swing the number (large, late stage, closing this period, needed by the rep). For each: why it matters (the math, such as "this is 40% of the rep's gap"), the specific risk from evidence, and one concrete leader action.
5. Team flags: at-risk commit deals, coaching signals (high stale share, low coverage), hygiene (most blank next steps or past close dates), and deals over twice the average size.
6. One question per behind or at-risk rep, phrased the way a leader would ask it, grounded in a deal. Check the team channel first and reference what the rep already flagged instead of asking again.

## Single deal review

1. Gather: the opportunity with contact roles and the last 15 or so activities; email threads with deal contacts over the last 60 days (last exchange and topic per contact); the two most recent call transcripts (decisions, objections, commitments); internal chat mentions.
2. Qualification gaps: mark each framework element confirmed, assumed or unknown, with specific evidence ("CFO confirmed budget on the 12 March call", not "budget seems fine").
3. Evidence-adjusted probability. Start from the CRM probability or stage default and adjust. These weights are a starting heuristic to replace with the org's own win patterns when win-loss data exists:

| Signal | Adjustment |
|---|---|
| Champion actively engaged (recent email or meeting) | +10 points |
| Multi-threaded (3+ contacts with activity) | +5 |
| Executive sponsor identified and met | +10 |
| Mutual close plan agreed | +10 |
| No activity in 14+ days | -10 |
| Champion quiet for 14+ days | -15 |
| New stakeholder introduced late | -5 |
| Competitor active in the deal | -10 |
| Close date slipped twice or more | -10 |
| Single-threaded | -10 |
| Open pricing gap between their ask and our position, with evidence | -10 |
| Open dispute, held invoice or service breach on the account | -10 |

Floor at 5%, cap at 95%, and show the math. Flag a binding contract date (notice or renewal deadline) within 45 days even when the close date is later.

4. Stage reality check: compare the CRM stage with its exit criteria. A common mismatch: the stage says proposal, but no proposal exists and no pricing came up in any call. Tag the stage as matching reality, ahead of the evidence, or sandbagged.
5. Output: a health verdict with a score and one sentence; the numbers; the qualification table with evidence; an activity timeline with the last-touch gap; strengths; risks with evidence and mitigation; what is missing; next actions (who, what, by when, highest leverage first); and suggested CRM updates.

## Signal sweep, on a schedule

Scope: my open pipeline, a tier or the team, since the last run (or 7 days).

| Signal | Default threshold |
|---|---|
| Gone quiet | No activity in 14+ days on a deal closing this quarter |
| Close date in the danger zone | Closing within 21 days while the stage is still early |
| Slipped | Close date moved out since the last sweep |
| Champion risk | Primary contact changed, left or went silent |
| Renewal window opening | A renewal entering its lead-time window |
| Competitor mention | A competitor named in recent email or calls |
| Stale commitment | Next step unchanged for 21+ days |
| Inbound waiting | Customer email with no reply from us in 3+ business days |

Check email and transcripts only for accounts already flagged by a CRM signal, to keep it fast. Search results can show only the oldest messages of a thread: open the full thread before calling a deal "inbound waiting" or a champion "silent".

Output only what fired: an "act today" block and a "this week" block, each item with the deal, the signal, one line of evidence and a suggested action, then one line for the rest ("nothing else crossed a threshold, 42 opportunities swept"). Lead with the count of new items since the previous run. A quiet digest is the success case. Runs daily or three times a week; scheduled runs take only the actions the schedule was set up for and queue everything else as proposals.

## What it takes to advance a deal

Target: the next stage (default) or close.

1. Gather the deal state as in the deal review, plus open commitments in both directions from the latest call and internal blockers (deal desk, legal, security).
2. For the current stage's exit criteria (and every later stage if the target is close), mark each requirement done, in motion or not started, with its source. Check the qualification framework the same way, but flag only elements that block advancement: a missing champion blocks; an unconfirmed budget number during discovery may not. If the org has no written criteria, say so and use labeled framework defaults; vague criteria give vague gaps.
3. Sequence the path: which gaps are on the customer, on us, or on someone internal (executive sponsor, legal, security, pricing approval); which run in parallel; and the single next action that unblocks the most.
4. Output: a one or two sentence answer ("advances when X and Y happen; the critical path runs through Z"), the gap table (gap, owner, what it blocks, evidence), items already in motion with expected dates (do not ask for them again), the sequenced path with owners and dates, the earliest credible close date (flagged if later than the CRM close date), and suggested updates (next step equals the top action).

General phrasing such as "make reasonable assumptions" is not a request to change a specific record.

## Slip scenarios

Inputs: one or more deals; the scenario (slips to next period, closes smaller, or is lost); scope (the user's quota, a rep or a team).

1. Baseline from records actually read: booked (closed won), commit total (booked plus open commit deals), best case total, open pipeline, and coverage (open pipeline divided by the remaining gap to quota). Without a quota the scenario means nothing; ask.
2. Apply it: a slip subtracts from this period (it lands next period, but does not help this number); a reduced amount restates the value; a loss removes it.
3. Recompute commit, gap and coverage.
4. Find substitutes that could realistically backfill this period: best-case deals with activity in the last 14 days and a close date inside the period, deals one stage from commit with achievable exit criteria, and upside the user named earlier. Be honest about time: a deal needing more than one stage advance in under two weeks is not realistic by default (tune to the cycle).
5. Output: a before and after table with deltas; a verdict (on plan, at risk, or not recoverable without new pipeline); the substitute list (deal, amount, bucket, why plausible, what must happen, by when) with the realistic backfill total against the gap; this week's highest-leverage actions; and what happens next period if it slips anyway (stacked renewals, knock-on risk).

## Business case and mutual action plan

Inputs: the deal, the output (business case, action plan, or both) and the target signature date (defaults to the close date).

Business case, in the customer's words with each point cited to a call or email:

1. Current state and its cost, as they described it.
2. Desired outcome: their success metrics and timeline drivers.
3. Proposed solution, mapped to each outcome.
4. Investment and return: price against quantified value, with simple math.
5. Risk of waiting, in their terms.
6. Why us: only differentiators they have actually reacted to.

Flag every claim without customer evidence as a point to validate on the next call, not to assert.

Mutual action plan: work backward from the signature date through both sides' steps (remaining validation, security review, legal redlines, procurement, signatures, and our own approvals with realistic turnaround). Each row: step, owner (us, customer or a named person), target date, status. Flag steps whose dates make the close date impossible. Share it as a table the customer can co-own, and offer a short email to the champion asking them to confirm owners on their side. Offer to set the next step to the next dated row, and the close date if the backward plan says the current one is not credible. Deal desk approvals and their timing are in [deals-desk-and-policy.md](deals-desk-and-policy.md).

## Stakeholder map

Scope: one deal, or a whole account relationship.

1. Gather people: contact roles and account contacts (title, reporting line), last email exchange and whether they replied, who actually attended meetings, who spoke on calls and what stance they took, and colleagues with their own relationships at the account.
2. Classify each person: role (champion, economic buyer, evaluator, influencer, blocker, unknown), engagement (active: met within 14 days; warm; cold; never met), stance (positive, neutral, negative, unknown) and evidence. A champion must have done something for you (an introduction, internal information, pushing a meeting); praise in one call does not qualify. Mark unknown honestly rather than guessing.
3. Find gaps and paths: required roles with nobody identified (economic buyer, security or legal, executive sponsor); how many people engaged in the last 30 days; access paths to the missing people (reporting lines, a colleague's relationship, a former champion who moved, what a warm introduction would look like); and dark contacts who attended meetings or appear in threads but are missing from the CRM.
4. Output: the map, a coverage verdict ("engaged with 2 of 5 required roles; economic buyer identified but never met; single-threaded through one person"), the missing people and how to reach them, the not-in-CRM list, and this week's single best relationship action.

For dark contacts, propose exactly what would be saved (name, title, email, account) with where each value came from, create only the accepted ones and link the created records. A value taken from a transcript, email or chat is never written in an unattended run; it stays a proposal.

## Related

- [sales-crm-workflows.md](sales-crm-workflows.md), shared rules and the update, logging and hygiene jobs.
- [sales-accounts-and-expansion.md](sales-accounts-and-expansion.md), account context, plans, tiering and whitespace.
- [customers-health-and-renewal.md](customers-health-and-renewal.md), health scores and the renewal radar.
- [sales-objections.md](sales-objections.md), handling an objection raised in a deal.
- [deals-desk-and-policy.md](deals-desk-and-policy.md), discount approvals and non-standard terms.
- [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md), the forecast call.
- [../research/battlecards-and-win-loss.md](../research/battlecards-and-win-loss.md), win-loss patterns.
