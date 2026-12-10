# Incident response

How to handle a production incident from the first alert to the postmortem, with mitigation first and diagnosis second.

Keywords: incident, incident response, outage, production down, sev1, severity level, on-call, incident commander, mitigate, rollback, status page, timeline, postmortem, blameless, action items, 장애, 장애 대응, 서비스 장애, 사고 대응, 긴급 대응, 장애 등급, 사후 분석, 롤백

## When to open this

- A page fired, users report something broken, or a deploy just went bad.
- Someone asks to write a postmortem or an incident report.

Where this came from. The sources behind this library cover the signals, runbooks, rollback triggers and launch monitoring that feed incident work. The roles, severity levels, communication rhythm and postmortem template below complete them from standard industry practice. Adapt them to the team's own process when one exists, since a documented local process always wins.

## What an agent may and may not do

An agent can gather evidence, build the timeline, draft updates, propose a mitigation and write the postmortem. It must not run anything on the stop-and-ask list without a clear yes. A production rollback, a flag change in production, a database repair, scaling paid resources, or posting to a public status page all reach real people. See [destructive-command-guardrails.md](destructive-command-guardrails.md). In a headless run, prepare the exact commands and the evidence, and report them as the step waiting for a person.

## Severity

Pick the level from user impact, not from how interesting the bug is. When unsure, pick the higher level. Lowering it later is cheap.

| Level | Impact | Response |
|---|---|---|
| Sev 1 | a core journey is down or data is being lost or leaked, for many users | all hands now, incident commander named, updates every 30 minutes |
| Sev 2 | a core journey is badly degraded, or a major feature is down, or one large customer is blocked | on-call plus the owning team now, updates every hour |
| Sev 3 | a minor feature is broken or degraded, with a workaround | owning team in working hours |
| Sev 4 | cosmetic or internal only | a normal ticket |

A security breach or a leak of personal data is at least Sev 1 and brings in the security owner at once, since legal notice deadlines may start running.

## Roles

For anything above Sev 3, name these at the start. One person may hold two roles on a small team, but never the commander and the hands-on fixer for a Sev 1.

- Incident commander. Owns decisions and priorities. Does not debug.
- Operations lead. Investigates and applies the mitigation.
- Communications lead. Writes internal and external updates on a fixed rhythm.
- Scribe. Keeps the timeline with timestamps as things happen.

## The flow

### 1. Detect and declare

1. Confirm the impact from a user's point of view. A failing request you made yourself, an error rate on the dashboard, a support report with details.
2. Declare the incident early, with a severity, in the team's incident channel. A declared incident that turns out minor costs little. An undeclared one that grows costs a lot.
3. Start the timeline. Use UTC timestamps.

### 2. Stabilize first, diagnose later

The goal of the first phase is to stop the harm, not to understand it. Ask what changed, then reach for the fastest reversible lever.

| Lever | Use when |
|---|---|
| Turn the feature flag off | the change shipped behind a flag. Seconds, and no deploy |
| Roll back the deploy | the incident started near a deploy. See [canary-and-rollback.md](canary-and-rollback.md) |
| Revert the commit and redeploy | there is no one-click rollback |
| Shed or redirect traffic | one region, host or dependency is bad |
| Scale up | saturation is the symptom and capacity is the quick fix |
| Disable a non-critical feature | it is dragging the core journey down |

Check the deploy and flag history against the alert start. Most incidents follow a change. Roll back on suspicion when rollback is safe. You can roll forward again once you understand the cause.

Watch out for rollback traps. A migration that already changed the schema, data written in the new format, a cache filled with new-shaped values, or a message queue holding new-format messages. Check these before you roll back. See [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md).

### 3. Communicate on a rhythm

Post an update at the interval the severity sets, even when there is no news. Silence makes people start their own side channels.

```
[Sev 2] Checkout errors. Update 3, 14:40 UTC.
Impact. About 8 percent of checkout attempts fail with an error since 13:55 UTC.
Status. Mitigating. We rolled back the 13:50 deploy at 14:32. Error rate is falling.
Next. Confirm recovery over 15 minutes, then investigate the cause.
Next update by 15:10 UTC.
```

External updates say what users see and when to expect the next update. They never guess at a cause or a fix time you do not know.

### 4. Diagnose

Once the harm is contained, find the cause with telemetry and the `root-cause` method. Start from [../root-cause/debugging-process.md](../root-cause/debugging-process.md).

- Follow a failing request by its correlation ID through logs and traces. See [observability.md](observability.md).
- Compare before and after the start time. Deploys, flag changes, config changes, traffic shape, dependency status.
- Write each hypothesis and its result into the timeline, including the ones that turned out wrong.

### 5. Resolve

1. Confirm recovery from the user's view, the same way you confirmed the impact. Watch for a full alert window, not one good minute.
2. Declare the incident resolved with the time, and post a final update.
3. Repair the data if any was lost or corrupted, as a separate, reviewed, owner-approved step.
4. Leave temporary mitigations in place until the real fix ships, and track them so they do not become permanent by accident.

### 6. Learn

Write a postmortem for every Sev 1 and Sev 2, for any data loss or security event, and for near misses that could have been severe. Hold the review within about five working days, while memory is fresh.

## Postmortem template

Blameless means the document asks how the system let a reasonable person make this mistake, never who made it. People hide facts from a blame hunt, and hidden facts repeat incidents.

```markdown
# Postmortem: <date> <short title>

Severity. Sev N. Status. Draft or final. Owner. <name>.

## Summary
Two or three sentences. What users saw, for how long, and the cause in one line.

## Impact
Who and how many were affected, for how long, with numbers. Failed requests,
users, orders, revenue, data lost or exposed. Which SLOs were breached and how much error budget was used.

## Timeline (UTC)
- 13:50 Deploy 4812 to production.
- 13:55 Error rate on checkout rises to 8 percent.
- 14:03 Page fires (fast burn alert). On-call acknowledges.
- 14:32 Rollback to 4811 applied.
- 14:47 Error rate back to baseline. Resolved.

## Detection
How we found out. Would an alert have caught it sooner? Did users report it first?

## Root cause and trigger
The trigger (what set it off) and the underlying causes (why the system allowed it).
Ask why until you reach things the team can change.

## Mitigation and resolution
What stopped the harm, what fixed it, and what is still temporary.

## What went well
## What went poorly
## Where we got lucky

## Action items
| Action | Type | Owner | Due | Ticket |
|---|---|---|---|---|
| Add a contract test for the payment response shape | prevent | | | |
| Alert on checkout error budget burn | detect | | | |
| Make rollback one command for this service | mitigate | | | |
```

### Action items

- Each one has an owner, a due date and a ticket. An action item without an owner is a wish.
- Sort them as prevent, detect or mitigate. A good set has at least one of each for a serious incident.
- Prefer a check that runs every time, such as a test, a lint rule, an alert or a gate, over a note telling people to be careful.
- Update the runbook the incident used before closing it. See [alerts-and-slos.md](alerts-and-slos.md).
- When the incident came from an agent's merged change, also run the agent-side review in [../split-work/postmortems-and-lessons.md](../split-work/postmortems-and-lessons.md).

## Common mistakes

- Debugging for an hour before trying the rollback.
- The commander also debugging, so nobody is deciding.
- Long gaps between updates.
- Closing the incident when the graph first dips, before a full window of recovery.
- A postmortem that names a person as the cause.
- Action items with no owner or date, or only "be more careful".

## Check

1. Severity, roles and the start time were set when the incident was declared.
2. Mitigation came before diagnosis, and every risky step had a yes.
3. Updates went out on the rhythm the severity sets.
4. Recovery was confirmed from the user's view over a full window.
5. The postmortem has a timeline, impact in numbers, causes, and owned action items.

## Related

- [canary-and-rollback.md](canary-and-rollback.md) shares "rollback". Rollback triggers and steps.
- [feature-flags-and-rollout.md](feature-flags-and-rollout.md) shares "feature flag". The fastest mitigation lever.
- [alerts-and-slos.md](alerts-and-slos.md) shares "on-call". Pages, runbooks and error budgets.
- [observability.md](observability.md) shares "logs". Evidence for diagnosis.
- [destructive-command-guardrails.md](destructive-command-guardrails.md) shares "production". Which steps need a yes.
- [../split-work/postmortems-and-lessons.md](../split-work/postmortems-and-lessons.md) shares "postmortem". The agent-side review when a merged agent change caused it.
- [../root-cause/debugging-process.md](../root-cause/debugging-process.md) shares "root cause". The diagnosis method.
