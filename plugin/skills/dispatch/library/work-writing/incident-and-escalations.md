# Incident communication, postmortem write-ups and escalations

How to write updates while an incident is running, the customer note about an outage, the blameless postmortem document, and an escalation brief that gets engineering, product or leadership to act.

Keywords: incident update, incident report, incident summary, outage notice, status page, postmortem, post-mortem, post incident review, blameless, severity, sev1, escalation, escalate, escalation brief, reproduction steps, repro steps, 장애 공지, 장애 보고서, 사후 분석, 포스트모템, 장애 대응, 에스컬레이션, 이슈 보고, 재현 절차

The investigation itself (finding the cause, the 5 whys, the fix) belongs to `root-cause`. This topic covers the words that go to people.

## Severity scale

A common default. Use the team's own scale when one exists.

| Level | Criteria | Response |
|---|---|---|
| SEV1 | Service down, all users affected | Immediately, everyone needed joins |
| SEV2 | Major feature degraded, many users affected | Within 15 minutes |
| SEV3 | Minor feature issue, some users affected | Within 1 hour |
| SEV4 | Cosmetic or low impact | Next business day |

Assign roles early. An incident commander who coordinates, a communications owner who writes the updates, and responders who fix.

## Updates during the incident

- Start writing immediately. Do not wait for full information; update as you learn.
- Facts only. What is known, what was done, what is next. No speculation about cause until it is confirmed, and label a suspected cause as suspected.
- Every update says when the next one comes, and that promise is kept even if there is nothing new ("Still investigating. Next update at 15:30 UTC.").
- Use one time zone for every timestamp, usually UTC, and say which.

```
Incident update: [title]
Severity: SEV[1-4]. Status: investigating | identified | monitoring | resolved
Impact: [who and what is affected]
Last updated: [timestamp with time zone]

Current status
[what we know now]

Actions taken
- [action]

Next steps
- [what happens next, with time]

Timeline
| Time (UTC) | Event |
|---|---|
```

Status words in order. Investigating (we know something is wrong), identified (we know the cause), monitoring (a fix is in and we are watching), resolved (impact has ended).

## Customer note about an outage

Write it per customer when the relationship warrants it, or as the status page text.

```
Hi [name],

I am writing to let you know about an issue affecting [service or feature], which I know your team relies on.

What happened: [plain, non-technical explanation]
Impact on you: [how it affects them specifically]
Status: [investigating | identified | fixing | resolved]
Expected resolution: [time if known, or "we will update you every X hours"]

[If there is a workaround: In the meantime, you can (workaround).]

I am tracking this personally and will update you as soon as it is resolved. Live status is at [status page].

I am sorry for the disruption to your work. [What we are doing to prevent it happening again, if known.]

[name]
```

- No internal jargon and no blame on other teams or vendors.
- Do not promise a time you do not have. Promise the next update instead.

## The postmortem document

Write it after the incident is resolved. Blameless means it examines systems and processes, not people. Name roles, not culprits.

```
Postmortem: [incident title]
Date: [date]. Duration: [hours]. Severity: SEV[x]
Authors: [names]. Status: draft | reviewed | final

Summary
[Two or three plain sentences.]

Impact
- [users affected]
- [duration of impact]
- [business impact, quantified where possible]

Timeline (UTC)
| Time | Event |
|---|---|

Root cause
[What caused it, from the investigation]

Five whys
1. Why did [symptom] happen? Because [cause 1].
2. Why did [cause 1] happen? Because [cause 2].
3. ...
5. ... Root cause.

What went well
- [things that worked]

What went poorly
- [things that did not]

Action items
| Action | Owner | Priority | Due |
|---|---|---|---|

Lessons
[Key takeaways]
```

- Every action item has one owner, a priority and a due date.
- The summary is readable by someone outside the team.
- Keep the timeline in one time zone and in order.

## Escalation brief

Use it when a problem needs engineering, product, security or leadership beyond normal support.

### Escalate or handle?

Handle it in support when there is a documented fix or workaround, it is a configuration problem you can solve, the customer needs guidance rather than a fix, it is a known limitation with an alternative, or similar tickets were solved at the support level.

Escalate when any of these hold.

- Technical. A confirmed bug needing a code fix, an infrastructure investigation, or data corruption or loss.
- Complexity. Beyond support's ability to diagnose, needs access support lacks, or involves custom work.
- Impact. Several customers affected, production down, data integrity or security at risk.
- Business. A high-value customer at risk, a service level breached or about to be, or the customer asking for executive involvement.
- Time. Open beyond the service level, or normal channels are not moving.
- Pattern. The same issue from three or more customers, a recurrence of something supposedly fixed, or severity rising over time.

### Pick the target

| From and to | When | Include |
|---|---|---|
| Front line to senior support | Needs deeper investigation or specialist knowledge | Ticket summary, steps tried, customer context |
| Senior support to engineering | Confirmed bug, infrastructure issue, needs a code change | Full repro steps, environment, logs and error text, impact, customer timeline |
| Senior support to product | A feature gap hurting customers, a design decision needed, competing customer needs | Use case, impact, how often requested, competitive pressure if known |
| Anyone to security | Possible data exposure, unauthorized access, a vulnerability report, a compliance concern | What was observed, who may be affected, containment already done, urgency. Skip the normal ladder and go now. |
| Anyone to leadership | A high-revenue customer threatening to leave, a service level breach on a key account, a cross-team decision, a policy exception, legal or press risk | Full business context, revenue at risk, what was tried, the decision needed, the deadline |

### Size the impact

| Dimension | Question |
|---|---|
| Breadth | How many customers or users, and is it growing? |
| Depth | Blocked or inconvenienced? |
| Duration | How long so far, and how long until it is critical? |
| Revenue | Annual revenue at risk, pending deals affected? |
| Reputation | Could it become public? Is it a reference customer? |
| Contract | Are service levels or contractual duties being breached? |

Severity shorthand. Critical means production down, data at risk, a security breach, or several high-value customers hit; it needs attention now. High means major function broken, a key customer blocked or a service level at risk; it needs attention today. Medium means a significant issue with a workaround; it needs attention this week.

### The brief

```
Escalation: [one-line summary]

Severity: critical | high | medium
Target team: engineering | product | security | leadership
Reported by: [name, team]. Date: [date]

Impact
- Customers affected: [who and how many]
- What they cannot do: [workflow impact]
- Revenue at risk: [if known]
- Time in queue: [how long]

The issue
[Three to five sentences]

What has been tried
1. [step and result]

Reproduction steps
1. [step]
Expected: [x]
Actual: [y]
Environment: [details]

Customer communication
- Last update to the customer: [date and what was said]
- What they expect, by when:
- Risk if not met:

What is needed
- [investigate root cause | prioritize a fix | decide X | approve an exception for Y]
- Deadline: [when a resolution or an update is needed]

Supporting context
- [tickets, threads, logs, docs]
```

Be explicit whether you need someone to investigate, fix or decide. They are different asks. Urgency without a deadline is ambiguous.

### Reproduction steps that engineers can use

1. Start from a clean, described state (account type, configuration, permissions).
2. Be specific. "Click Export at the top right of the Dashboard page", not "try to export".
3. Use exact values, dates and IDs, not "enter some data".
4. Note the environment. Browser, operating system, account type, feature flags, plan.
5. Say how often it happens. Always, sometimes, or only under stated conditions.
6. Attach evidence. Screenshots, exact error text, network logs, console output.
7. Say what you ruled out. "Same in Chrome and Firefox", "Reproduced on a test account, so not account-specific".

### After escalating

Keep owning the customer relationship.

| Severity | Internal check-in | Customer update |
|---|---|---|
| Critical | Every 2 hours | Every 2 to 4 hours, or per the service level |
| High | Every 4 hours | Every 4 to 8 hours |
| Medium | Daily | Every 1 to 2 business days |

- Update the customer even with no news ("Still investigating; here is what we know").
- Change the severity when the situation changes, in either direction.
- Log every update on the ticket.
- When resolved, confirm with the customer, update tracking and capture the lesson.

De-escalate when the cause turns out to be solvable in support, a workaround unblocks the customer, the issue resolves itself (still record the cause), or new facts lower the severity. Tell the team you escalated to, update the ticket, inform the customer and record what was learned.

## Related

- [customer-replies.md](customer-replies.md) (customer reply): the routine reply and the follow-up cadence before an escalation.
- [stakeholder-updates.md](stakeholder-updates.md) (risk, escalation): wording a risk or escalation inside a leadership update.
- [knowledge-base-articles.md](knowledge-base-articles.md) (known issue): publishing the known issue and workaround.
- [chat-messages.md](chat-messages.md) (incident channel): formatting updates posted in chat.
- [runbooks-and-sops.md](runbooks-and-sops.md) (escalation path, incident): the runbook on-call follows, and updating it after the postmortem.
