# Measurable goal

How to turn a fuzzy intention into one objective an agent can pursue honestly, with a concrete outcome, the evidence that proves it, a number or a pass or fail check, the scope, and a point at which to stop and ask.

Keywords: define goal, set a goal, objective, success criteria, measurable outcome, acceptance criteria, definition of done, quantitative goal, threshold, validator, stop condition, scope boundary, activity goal, goal quality, 목표 정의, 목표 설정, 성공 기준, 측정 가능한 목표, 완료 기준, 인수 조건, 정량 목표, 임계값, 범위

## When

- The person asks to set a goal or an objective, or to sharpen success criteria.
- The design note needs a success line you could check.
- Long-running or goal-backed work is about to start and needs a target it can be held to.

If they only asked for ordinary work, do it. Do not force a goal ceremony onto it.

## What a usable goal names

- The specific outcome that will be true.
- The main artifact, system, repo, environment or user-facing behavior involved.
- How completion will be verified.
- What is in scope.
- What is out of scope, when that is ambiguous.
- When to stop and ask instead of grinding on.

## Make it quantitative where the domain allows

Prefer numbers that stand for real success, not decorative precision.

- Pass or fail checks. Exact tests, CI jobs, evals, commands or acceptance criteria.
- Quality thresholds. Latency, error rate, cost, accuracy, recall, precision, coverage, flake rate, bundle size, memory, uptime, completion rate, or criteria for a manual review.
- Artifact limits. File paths, the modules that may change, allowed commands, output formats, target environments, deadlines, the largest blast radius allowed.
- Evidence counts. Reproduced failures, successful reruns, reviewed examples, migrated records, addressed comments, verified cases.

## By kind of work

| Work | Define success as |
|---|---|
| Bug | Reproduce first, fix second, and a check that fails before and passes after when possible. |
| Tests | The exact command and the pass condition. |
| Performance | The metric, the target, how it is measured, and how many runs. |
| Quality work | An observable bar such as reviewed examples, lint, typecheck and tests passing, or an artifact the person approved. |
| Research | The decision the research must enable, the sources or systems in scope, and the standard of evidence. |
| Operations | What healthy looks like, the monitoring window, the failure threshold, and the rollback or escalation trigger. |

## Repair weak goals

- Rewrite a vague goal into a measurable one when the local context makes the rewrite safe.
- Ask one short question when the missing detail would change the outcome or the check.
- Reject pure activity goals ("make progress", "keep investigating", "improve things", "work on X") unless they are sharpened into a result someone could check.

## The quality bar

Before you adopt the goal, it should answer these.

- What concrete thing will be true when this is done?
- What evidence will prove it?
- What number or binary threshold defines success?
- Which scope limits matter?
- What should make the agent stop and ask?

Write it as one concise objective. Put the verification evidence in the objective itself, and the scope limits when they constrain the work. Add a token or time budget only when the person asked for one.

Strong. "Bring the p95 latency of the search endpoint under 300 ms on the documented slow query, with the smallest safe server-side change, verified by the search test suite passing and the local benchmark showing p95 under 300 ms in 3 runs in a row."

Strong. "Address the review comments on pull request 42 that ask for code changes, touching only the billing module and its tests, verified by the billing tests passing and no unresolved change requests left on the pull request."

Weak. "Make search faster."

Weak. "Keep looking at the review comments."

## When a goal already exists

If the tool or the project tracks an active goal, check it before you create a new one.

- No active goal, and the new one meets the bar. Create it.
- An active goal still matches the request. Keep using it. Do not create a duplicate.
- An active goal conflicts with the new request. Ask whether to finish it, mark it done if it is done, or start a separate thread for the new goal.

Do not set up a formal goal for an ordinary multi-step task unless the person asked for goal-backed work.

## Clarifying questions

Ask only when a reasonable rewrite could chase the wrong outcome. Keep it short and aimed at the missing check or scope.

- Which metric defines success here, latency, cost, accuracy, or what the user sees?
- Which environment should I verify against, local, staging or production?
- What is the minimum evidence you want before I call this done?

If they cannot give a metric, propose the most honest pass or fail check available and ask them to confirm it. Headless, adopt that check and state it in the report.

## Related

- [design-note.md](design-note.md) - success criteria; where the measurable goal lives in the note.
- [intent-confirmation.md](intent-confirmation.md) - success line in the restate; the same idea at interview time.
- [pivot-discovery.md](pivot-discovery.md) - kill line, date and number; a measurable goal for a venture.
- [../verify-work.md](../verify-work.md) - evidence, done; proving the goal was met.
- [../experiment-loop.md](../experiment-loop.md) - metric, threshold; goals pursued through repeated runs.
- [../write-plan.md](../write-plan.md) - acceptance criteria; the plan that targets the goal.
- [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md) - acceptance criteria, done; criteria that can actually fail.
- [../experiment-loop/loop-setup.md](../experiment-loop/loop-setup.md) - metric, baseline; measuring a goal fairly.
