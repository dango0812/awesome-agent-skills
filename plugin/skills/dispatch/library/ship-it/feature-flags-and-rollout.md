# Feature flags and staged rollout

How to ship code dark behind a flag, expose it to users in stages, decide at each stage whether to advance, hold or roll back, and remove the flag afterwards.

Keywords: feature flag, feature toggle, kill switch, dark launch, staged rollout, gradual rollout, percentage rollout, canary release, beta, flag cleanup, rollout thresholds, error budget gate, 기능 플래그, 피처 플래그, 점진적 배포, 단계적 출시, 카나리, 킬 스위치, 롤아웃

## When to open this

- A risky or user-visible change is about to reach production.
- Someone asks for a beta, an early access group, a percentage rollout or a kill switch.
- A flag has been at 100 percent for a while and should go.

Watching production right after a deploy, and the rollback mechanics, are in [canary-and-rollback.md](canary-and-rollback.md). The gate before any of this is [launch-checklist.md](launch-checklist.md).

## Why flags

A flag separates deploying code from releasing it to users.

- Ship code without turning it on. Merge to main early and enable it when ready.
- Roll back without a deploy. Turning a flag off takes seconds. Reverting and redeploying takes minutes.
- Expose a feature to a small share of users first, and grow it.
- Compare behavior with and without the feature.

Every feature benefits from a kill switch, even simple ones. Simple changes break things too.

## The flag in code

```tsx
const flags = await getFeatureFlags(userId);

if (flags.taskSharing) {
  return <TaskSharingPanel task={task} />; // new behavior
}
return null; // existing behavior
```

- Evaluate the flag once per request or render and pass the result down, so one request does not see both states.
- Key percentage rollouts on a stable ID, such as the user or account, so the same person sees the same variant every time. Hashing the ID into a bucket from 0 to 99 is the usual method.
- The default when the flag service is unreachable is the old, safe behavior.
- Record the flag state on logs and traces for the affected path, so you can split metrics by variant. See [observability.md](observability.md).

## Rules

1. Every flag has an owner and a removal date, written where the flag is defined.
2. Test both states, on and off, in CI.
3. Do not nest flags. Two nested flags make four paths, three make eight.
4. Remove the flag and the dead code path within about two weeks of reaching 100 percent.
5. Flags that live forever become debt. A flag past its date is a finding in review.
6. A flag is not a security control. Server-side checks still guard who may do what.

## Flag lifecycle

1. Deploy with the flag off. The code is in production but inactive.
2. Turn it on for the team or a beta group. Internal testing in the real environment.
3. Roll out gradually, 5, then 25, then 50, then 100 percent of users.
4. Watch error rates, latency and user feedback at every stage.
5. Clean up. Remove the flag and the old path.

## The staged rollout sequence

1. Deploy to staging. Run the full suite there and smoke test the critical flows by hand.
2. Deploy to production with the flag off. Check the health endpoint and confirm no new errors appear in error monitoring.
3. Turn it on for the team. Use it in production. Watch for about 24 hours.
4. Canary, 5 percent of users. Watch error rate, latency and behavior, comparing the canary group against the rest. Watch for 24 to 48 hours. Advance only when every threshold below is green.
5. Grow to 25, then 50, then 100 percent, with the same checks at each step. You can always go back to the previous percentage.
6. Full rollout. Keep watching for about a week, then remove the flag.

Shorten the windows for low-risk changes and lengthen them for money, auth or data paths. State the windows you chose in the report.

## Advance, hold or roll back

Compare the exposed group with the baseline at each stage.

| Metric | Advance | Hold and investigate | Roll back |
|---|---|---|---|
| Error rate | within 10 percent of baseline | 10 to 100 percent above baseline | more than twice the baseline |
| p95 latency | within 20 percent of baseline | 20 to 50 percent above baseline | more than 50 percent above baseline |
| Client JavaScript errors | no new error types | new errors in under 0.1 percent of sessions | new errors in over 0.1 percent of sessions |
| Business metrics | neutral or better | down less than 5 percent, possibly noise | down more than 5 percent |

Roll back at once, whatever the table says, when user reports spike, data integrity looks wrong, or a security problem appears.

Watch the error budget burn rate too. Spending budget faster than the normal pace is a hold signal even when every row above is green. See [alerts-and-slos.md](alerts-and-slos.md).

Small samples are noisy. At 5 percent of a small product, a handful of errors can look like a doubling. Wait for enough traffic before judging, and say how many requests the decision rests on.

## Flags and data

- A flag that changes what gets written must keep data readable by both paths, since you may turn it off. Write in a shape the old code can read, or migrate with expand and contract. See [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md).
- Decide what happens to data created while the flag was on if you turn it off. Keep it, hide it, or clean it up, and write that in the rollback plan.

## Cleaning up a flag

1. Confirm the flag has been at 100 percent for the agreed time with no incidents.
2. Remove the flag check and the old code path in one change.
3. Remove the flag's tests for the off state, and keep the tests for the behavior.
4. Remove the flag from the flag service after the code that reads it is deployed everywhere.
5. Note the removal in the changelog if users could see the flag.

## Common excuses

| Excuse | Reality |
|---|---|
| We do not need a flag for this | Every feature benefits from a kill switch. |
| It works in staging, so it will work in production | Production has different data, traffic and edge cases. |
| The error rate looks fine, keep going | Check the burn rate, not only the current rate. |
| We will clean up the flag later | Later becomes never. Set the removal date now. |
| Rolling back is admitting failure | Rolling back is responsible. Shipping a broken feature is the failure. |

## Red flags

- A big-bang release with no flag and no staging.
- Flags with no owner or no removal date.
- Nested flags.
- Only one flag state tested.
- Nobody watching the first stages of the rollout.
- Advancing a stage on a hunch without comparing to the baseline.

## Related

- [canary-and-rollback.md](canary-and-rollback.md) shares "canary". Post-deploy monitoring and rollback steps.
- [launch-checklist.md](launch-checklist.md) shares "rollout". The gates before the first stage.
- [alerts-and-slos.md](alerts-and-slos.md) shares "error budget". Burn rate as a hold signal.
- [incident-response.md](incident-response.md) shares "kill switch". Turning a flag off as the first mitigation.
- [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md) shares "rollout". Keeping data readable in both flag states.
- [../lean-code/implementation-slices.md](../lean-code/implementation-slices.md) shares "feature flag". Building in thin slices behind flags.
