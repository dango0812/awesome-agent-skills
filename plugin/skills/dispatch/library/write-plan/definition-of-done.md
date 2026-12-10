# Definition of done

The standing project-wide bar every change clears, how it differs from acceptance criteria, and how to write criteria that can actually fail.

Keywords: definition of done, dod, acceptance criteria, done criteria, exit criteria, quality bar, ready for review, success criteria, pass fail criteria, testable requirements, 완료 정의, 완료 조건, 인수 조건, 수용 기준, 합격 기준, 품질 기준, 검수 기준

## Two different bars

| | Acceptance criteria | Definition of done |
| --- | --- | --- |
| Scope | One task or one spec | Every change |
| Changes | Different for each item | Fixed and reused |
| Answers | Did we build this thing? | Is it finished to our standard? |
| Set by | Whoever plans the task | The project, once |
| Example | A user can reset a password from the email link | Tests pass, no regressions, docs updated |

A task is done only when its own criteria are met and the standing definition holds. Either one alone leaves work that looks finished and is not.

## Writing acceptance criteria that mean something

- Numbered, pass or fail, no judgment words. Under 100 ms on a 10,000 row table, not works well.
- At most three per task. More means the task is two tasks.
- Each one fails on the code as it is today. A criterion that is already true proves nothing. Before building, run the check and watch it fail, or say why it cannot fail yet.
- For each one, name the observation that would prove it false. That observation is the test.
- Write them in the user's words where you can. A user who enters a wrong password sees this message and keeps the email filled in.
- Include what must not change, especially for a refactor or a delta spec.
- For each test, a short card helps the reviewer. What it protects, the wrong result it rejects, and what a green run does not prove, such as which mocks stand in for real services.

Criteria that fail review. The feature works correctly. Edge cases are handled. The code is clean. Tests pass.

## The standing checklist

Tailor it to the project once, then reuse it unchanged.

### Correctness
- [ ] Every acceptance criterion of the task is met.
- [ ] The code runs and behaves as intended, checked at runtime, not only compiled or type checked.
- [ ] New behavior has tests that fail without the change and pass with it.
- [ ] Existing tests still pass. No regressions.
- [ ] Edge cases and error paths are handled, not just the happy path.

### Quality
- [ ] Names and structure show the intent, so no comment is needed to explain what the code does.
- [ ] No duplicated business logic.
- [ ] No dead code, debug output or commented-out blocks left behind.
- [ ] The change stays inside the task. No unrelated refactor slipped in.
- [ ] Lint and format checks pass.

### Integration
- [ ] It works with the rest of the system, not only alone.
- [ ] Migrations, config changes and feature flags are accounted for.
- [ ] Backward compatibility was considered for any public interface or API change.

### Documentation
- [ ] Public interfaces, APIs and user-facing behavior are documented.
- [ ] Architecture decisions worth keeping are recorded.
- [ ] Docs describe the current state in timeless words, not the history of the change.

### Ready to ship
- [ ] Security implications were reviewed for untrusted input, auth and data handling.
- [ ] New critical paths have logs, metrics or traces.
- [ ] Anything risky has a rollback path.
- [ ] A person reviewed and approved it before merge or deploy, where the project requires that.

## When to apply which part

- Per task, check correctness and quality before ticking the task off.
- Per feature, add integration and documentation before calling the feature complete.
- Per release, the whole list is the floor. Deployment adds its own gates on top. See `ship-it`.

A definition of done that is renegotiated every sprint is not one. Change it on purpose, in one commit, with a reason, never to let a late change through.

## Red flags

- It is done, I just have not run it yet. Unverified work is not done.
- Tests pass used as a synonym for done, while docs, regressions or a real run were skipped.
- A lower bar applied because the deadline is close.
- Acceptance criteria treated as the whole bar, with no standing floor under them.
- Done declared before a review the change needed.
- A criterion that was already true before the change.

## Related

- [spec-quality-gate.md](spec-quality-gate.md), acceptance criteria, the standards for criteria in a spec or issue.
- [constraint-driven-development.md](constraint-driven-development.md), quality bar, turning the standing bar into checks with numbers.
- [task-breakdown-and-sizing.md](task-breakdown-and-sizing.md), checkpoints, where the per-task and per-feature checks happen.
- [executing-a-plan.md](executing-a-plan.md), completion contract, the evidence needed before a task is marked complete.
- [../verify-work.md](../verify-work.md), done, proving it before saying it.
- [../code-review.md](../code-review.md), quality, the review that checks the quality section.
- [../ship-it.md](../ship-it.md), release, the deploy gates on top of this list.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), edge cases, the correctness checks under the done list.
