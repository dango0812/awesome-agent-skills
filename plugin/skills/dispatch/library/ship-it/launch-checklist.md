# Launch checklist

The gates a change must pass before it reaches production users, the rollback plan to write first, and the checks for the first hour after launch.

Keywords: launch checklist, pre-launch, go live, release readiness, production readiness, definition of done, rollback plan, post-launch, smoke test, health check, error reporting, error budget gate, 출시 체크리스트, 출시 준비, 배포 전 점검, 프로덕션 준비, 롤백 계획, 완료 기준, 런칭

## When to open this

- A feature goes to production for the first time.
- A significant change, a data or infrastructure migration, or a beta opens to users.
- Any deploy that carries risk, which is all of them.

Every launch should be reversible, observable and incremental. The standing bar every change clears before this checklist is the definition of done, in [../verify-work/definition-of-done.md](../verify-work/definition-of-done.md) and [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md). This checklist adds the deploy-specific gates on top.

## Before launch

### Code quality

- All tests pass, unit, integration and end to end.
- The build succeeds with no warnings.
- Lint and type checks pass.
- The code was reviewed and approved. See `code-review`.
- No TODO that must be resolved before launch.
- No debugging output such as `console.log` left in production code.
- Error handling covers the expected failure modes.

### Security

- No secrets in code or version control.
- The ecosystem's dependency audit (`npm audit`, `pip-audit`, `cargo audit` and so on) shows no critical or high issues that are reachable.
- Input validation on every user-facing endpoint.
- Authentication and authorization checks in place.
- Security headers configured, such as `CSP` and `HSTS`.
- Rate limiting on authentication endpoints.
- `CORS` limited to specific origins, not a wildcard.

The full list is [../code-review/security-checklist.md](../code-review/security-checklist.md).

### Performance

- Core Web Vitals within the good thresholds.
- No N+1 queries on critical paths.
- Images optimized, with compression, responsive sizes and lazy loading.
- The bundle within its budget.
- Queries have suitable indexes.
- Caching set for static assets and repeated queries.

The full list is [../code-review/performance-review.md](../code-review/performance-review.md).

### Accessibility

- Keyboard navigation works for every interactive element.
- A screen reader can convey the page content and structure.
- Text contrast meets WCAG AA, 4.5 to 1 for normal text.
- Focus is managed for modals and dynamic content.
- Error messages are descriptive and tied to their form fields.
- No warnings in axe-core or Lighthouse accessibility checks.

The full method is in `ui-quality`, starting at [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md).

### Infrastructure

- Environment variables set in production.
- Database migrations applied, or ready to apply, with a tested rollback.
- DNS and TLS certificates configured.
- A CDN for static assets.
- Logging and error reporting configured.
- A health check endpoint exists and answers.

### Observability

- Structured logs flowing, RED metrics on a dashboard, at least one symptom-based alert with a runbook, and requests traceable across services. See the pre-launch gate in [observability.md](observability.md).

### Documentation

- README updated with any new setup steps.
- API docs current.
- ADRs written for architectural decisions.
- Changelog updated.
- User-facing docs updated, if any.

See [documentation-release.md](documentation-release.md).

## The error budget gate

When the service has an SLO, its remaining error budget decides how much risk you may ship. Treat it as an objective gate, not a negotiation.

| Budget left | What to do |
|---|---|
| More than 20 percent | ship normally and watch closely |
| 0 to 20 percent | slow rollouts only, no high-risk changes |
| None left | freeze feature work and work on reliability |
| After it resets | resume the normal pace, keeping the fix that recovered it |

Every shipped service should have this policy written down. See [alerts-and-slos.md](alerts-and-slos.md).

## Write the rollback plan first

Every deploy needs one before it happens.

```markdown
## Rollback plan for <feature or release>

### Triggers
- Error rate above twice the baseline
- p95 latency above <X> ms
- User reports of <specific problem>

### Steps
1. Turn off the feature flag, if there is one.
   Or revert and redeploy: git revert <commit>, then the normal deploy.
2. Confirm the rollback with the health check and error monitoring.
3. Tell the team.

### Data
- Migration <X> has a rollback: <verified command or runbook link>.
- Data written by the new feature: <kept, hidden, or cleaned up>.

### Time to roll back
- Flag off: under a minute
- Redeploy the previous version: under 5 minutes
- Database rollback: under 15 minutes
```

The times are typical targets. Write the real ones for this system, and say how you know them. A rollback that has never been tried is a hope, so dry-run it when you can. Rollback steps and canary watching are in [canary-and-rollback.md](canary-and-rollback.md).

## Error reporting

Catch and report errors on both sides, without exposing internals to users.

```tsx
class ErrorBoundary extends React.Component<React.PropsWithChildren> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    reportError(error, { componentStack: info.componentStack, page: window.location.pathname });
  }
  render() {
    if (this.state.hasError) return <ErrorFallback onRetry={() => this.setState({ hasError: false })} />;
    return this.props.children;
  }
}
```

```ts
app.use((err: Error & { status?: number }, req: Request, res: Response, next: NextFunction) => {
  if (err.status && err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: { code: 'CLIENT_ERROR', message: err.message } });
  }
  reportError(err, { method: req.method, route: req.route?.path, requestId: req.id });
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } });
});
```

Report a stable internal user ID at most, never an email or a token. Use the route template rather than the raw URL, which can carry personal data in query strings.

## What to monitor

| Layer | Watch |
|---|---|
| Application | error rate overall and per endpoint, p50, p95 and p99 latency, request volume, active users, key business metrics such as conversion |
| Infrastructure | CPU and memory, database pool use, disk space, network latency, queue depth |
| Client | Core Web Vitals, JavaScript errors, API error rate as clients see it, page load time |

## The first hour after launch

1. The health endpoint returns 200.
2. Error monitoring shows no new error types.
3. Latency shows no regression.
4. The critical user flow works when you try it by hand.
5. Logs are flowing and readable.
6. The rollback path is confirmed ready, by a dry run where possible.

Someone must be watching for that hour. Then follow the staged rollout in [feature-flags-and-rollout.md](feature-flags-and-rollout.md).

## Common excuses

| Excuse | Reality |
|---|---|
| It works in staging | Production has other data, traffic and edge cases. Watch after deploy. |
| Monitoring is overhead | Without it, users tell you about problems before your dashboards do. |
| We will add monitoring later | Add it before launch. You cannot debug what you cannot see. |
| The error rate looks fine | Check the burn rate too. |
| It is Friday afternoon, ship it | Ship when people are around to watch and roll back. |

## Red flags

- No rollback plan.
- No monitoring or error reporting in production.
- A big-bang release, everything at once with no staging.
- Production configuration done by hand from memory instead of in code.
- Nobody watching the first hour.
- The error budget is gone and feature work continues as usual.

## Check

Before the deploy.

1. Every section of the pre-launch list is green, or each exception is named with a reason.
2. The flag is configured, if there is one.
3. The rollback plan is written.
4. Dashboards are set up.
5. The team knows the deploy is happening.

After the deploy.

1. The health check returns 200.
2. Error rate and latency are normal.
3. The critical flow works.
4. Logs are flowing.
5. The rollback path is confirmed ready.

## Related

- [feature-flags-and-rollout.md](feature-flags-and-rollout.md) shares "rollout". The staged exposure after launch.
- [canary-and-rollback.md](canary-and-rollback.md) shares "rollback plan". Post-deploy watching and rollback steps.
- [land-and-deploy.md](land-and-deploy.md) shares "production readiness". Merging and deploying the change.
- [observability.md](observability.md) shares "pre-launch". The instrumentation gate.
- [../verify-work/definition-of-done.md](../verify-work/definition-of-done.md) shares "definition of done". The standing bar under this list.
- [../code-review/security-checklist.md](../code-review/security-checklist.md) shares "security headers". The full security list.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md) shares "accessibility". Testing accessibility before launch.
