# Alerts, SLOs and dashboards

How to decide what "working" means in numbers, alert only when users are hurt, and give every alert a runbook.

Keywords: alerting, alerts, slo, sli, sla, error budget, burn rate, multiwindow alert, symptom-based alert, paging, on-call, runbook, dashboard, alert fatigue, golden signals, 알림, 경보, 서비스 수준 목표, 에러 버짓, 오류 예산, 온콜, 런북, 대시보드

## When to open this

- A feature is about to launch and needs alerts.
- Someone asks for SLOs, an error budget, or a dashboard.
- The pager is noisy, or a real outage went unnoticed.
- You are reviewing alert rules or a monitoring config in a PR.

The signals themselves (logs, metrics, traces) are in [observability.md](observability.md). Handling the page when it fires is [incident-response.md](incident-response.md).

## Terms

| Term | Meaning | Example |
|---|---|---|
| SLI | a measured ratio of good events to all events | share of checkout requests that return a non-5xx status within 500 ms |
| SLO | the target for an SLI over a window | 99.9 percent over a rolling 30 days |
| Error budget | the failure an SLO allows, which is one minus the target | 0.1 percent of requests, or about 43.2 minutes of full outage in 30 days |
| SLA | a contract with customers, usually with penalties | set looser than the internal SLO so you see trouble first |
| Burn rate | how fast the budget is being spent, relative to spending it exactly over the window | a burn rate of 1 uses the whole budget in exactly 30 days |

## Setting SLOs

1. Pick the user journeys that matter, such as sign in, search, checkout, the API's main calls. Not every endpoint.
2. For each, write an SLI as good events over valid events. Measure as close to the user as you can, at the load balancer or the client, not deep inside one service.
   - Availability. Requests that did not fail with a server error, over all requests.
   - Latency. Requests faster than a threshold, over all requests. Pick the threshold from what users notice.
   - Freshness, for data pipelines. Records updated within the expected time.
   - Correctness, where it can be checked. Results that match a known answer.
3. Set the target from history and need, not from hope. Look at what the service achieved over the last few weeks. A target above what it has ever achieved will page forever. More nines cost far more each. 99.9 percent allows about 43 minutes a month, 99.99 percent about 4.3 minutes.
4. Agree what happens when the budget runs out. A common policy is to pause risky launches and put the team on reliability work until the budget recovers.
5. Write the SLOs down next to the service, with owner, SLI query, target, window and the budget policy. Review them every quarter.

In a headless run with no owner to ask, propose SLOs from observed history, label them as proposals, and do not wire pages to them until someone agrees.

## Alert on symptoms, not causes

Page on what users feel. Put causes on dashboards.

| Page-worthy symptom | Cause, for a dashboard or a ticket |
|---|---|
| error rate above 1 percent for 5 minutes | CPU at 85 percent |
| p99 latency above 2 seconds | one pod restarted |
| oldest queue item older than 10 minutes | disk at 70 percent |
| error budget burning fast | memory climbing slowly |

Cause alerts fire when nothing is wrong and miss the failure you did not predict. Symptom alerts fire when users are hurt, whatever the cause. The example thresholds above are illustrations. Real ones come from the SLO or from history.

The four golden signals give a quick checklist for a user-facing service. Latency, traffic, errors and saturation.

## Burn rate alerts

Alerting on raw error rate either pages too late or pages on every blip. Alerting on how fast the error budget burns fixes both. The pattern below is the multiwindow, multi-burn-rate approach from the Google SRE workbook, for a 30-day SLO.

| Severity | Budget spent | Burn rate | Long window | Short window |
|---|---|---|---|---|
| Page | 2 percent in 1 hour | 14.4 | 1 hour | 5 minutes |
| Page | 5 percent in 6 hours | 6 | 6 hours | 30 minutes |
| Ticket | 10 percent in 3 days | 1 | 3 days | 6 hours |

- Fire only when both windows are over the threshold. The long window shows the problem is real. The short window shows it is still happening, so the alert clears soon after a fix.
- The error rate that triggers is the burn rate times the budget. For a 99.9 percent SLO, a burn rate of 14.4 means an error rate above 1.44 percent.
- Low-traffic services need care. A handful of failures can look like a huge rate. Add a minimum request count, or use synthetic traffic.

A Prometheus style rule for the first row, assuming recording rules that hold the error ratio over each window (not verified here).

```yaml
- alert: CheckoutErrorBudgetFastBurn
  expr: |
    job:checkout_error_ratio:rate1h > (14.4 * 0.001)
    and
    job:checkout_error_ratio:rate5m > (14.4 * 0.001)
  labels:
    severity: page
  annotations:
    summary: Checkout is burning its 30-day error budget fast
    runbook_url: https://example.com/runbooks/checkout-error-budget
```

## Rules for every alert

1. It is actionable. If the honest response is to ignore it because it heals itself, delete the alert.
2. It links to a runbook.
3. Its threshold and duration come from the SLO or from history, never a guess.
4. It has one of two severities. Page means users are hurt and someone acts now. Ticket means degradation someone handles this week. A third level turns into noise that teaches people to ignore everything.
5. It routes to a team that owns the service, not to a shared channel nobody reads.
6. It was fired once on purpose, with a lowered threshold, to prove it reaches the right place and its runbook link works.

## Runbooks

A runbook answers three questions without making the reader think. What is happening, what to check first, and who to call if that does not settle it. Store runbooks in the repo, for example `docs/runbooks/`, named after the alert.

The smallest useful runbook.

```markdown
# Runbook: high error rate on /api/tasks

Means. The database connection pool is probably exhausted, or a bad deploy went out.
First check. Count client connections, for PostgreSQL:
  SELECT count(*) FROM pg_stat_activity WHERE backend_type = 'client backend';
  If the count is at the pool limit, go to step 2. Check the last deploy time against the alert start.
Escalate to. The database on-call rotation, then the service owner.
```

- Add steps only when the first check is not enough to decide. Five steps covering the three most common causes beat twenty steps that get skimmed.
- Put the mitigation first where one exists. Roll back, turn the flag off, scale up. See [canary-and-rollback.md](canary-and-rollback.md).
- Update the runbook when you close every incident it was used in. A stale runbook gives false confidence. Fix a wrong or missing step before you mark the incident resolved.

## Dashboards

- One service health view with error rate, p99 latency, traffic and saturation.
- A dependency panel with error rate and latency per downstream service.
- The view answers the on-call questions from [observability.md](observability.md), not everything except the answer.
- The SLO, its current value and the remaining budget are visible.
- Deploys and flag changes are marked on the time axis, so a change in behavior lines up with its cause.
- The default time range is short, such as one to six hours, not thirty days.

## Alert hygiene

Review alerts on a schedule, for example monthly.

- Any alert that fired and needed no action. Tune it or delete it.
- Any alert acknowledged daily without action. Delete it or fix the cause.
- Any incident users reported before an alert fired. Add the missing symptom alert.
- Pages outside working hours per week. A rising count wears people out and is itself a reliability problem.

## Common mistakes

- Alerting on everything important and planning to tune later. The tuning never happens, and the real page gets missed among the noise.
- An SLO of 100 percent. No budget means every change is a breach.
- Measuring availability only on the server, while the load balancer or the client sees the failures.
- Latency alerts on the average.
- Alerts with no runbook, or a runbook link that is dead.

## Check

1. Each important user journey has an SLI, a target, a window and an owner.
2. Pages fire on symptoms or fast budget burn, with both windows required.
3. Every alert is actionable, has one of two severities, routes to an owner, and links to a runbook.
4. Every new alert was test-fired once.
5. The dashboard shows the SLO, the budget left, and deploy markers.

## Related

- [observability.md](observability.md) shares "metrics". The signals that SLIs and alerts are built from.
- [incident-response.md](incident-response.md) shares "on-call". What to do when a page fires.
- [canary-and-rollback.md](canary-and-rollback.md) shares "error rate". Thresholds for holding or rolling back a rollout.
- [launch-checklist.md](launch-checklist.md) shares "alerting". Alerts are part of the launch gate.
- [feature-flags-and-rollout.md](feature-flags-and-rollout.md) shares "rollout". Staged exposure watched against the same signals.
