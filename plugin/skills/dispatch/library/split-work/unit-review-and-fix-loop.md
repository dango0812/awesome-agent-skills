# Unit review and the fix loop

Review each unit for spec and quality before the next one starts, resolve what the reviewer could not verify, and run a capped fix loop that ends in fixes or in logged rulings, never in silence.

Keywords: task review, spec compliance, code quality, two verdicts, severity, critical, important, minor, cannot verify, fix loop, re-review, fix round, round cap, escalation, parked finding, ruling, rationalizations, 작업 리뷰, 스펙 준수, 코드 품질, 수정 루프, 재검토, 심각도, 보류 판정

## Two verdicts per unit

One reviewer reads the unit's diff once and returns two verdicts.

- Spec. What is missing, what is extra, what is misunderstood. For a batch, every listed file has its change.
- Quality. Error handling, edge cases, duplication, tests that check something real, file growth, structure.

Never skip the review and never accept a report missing either verdict. The implementer's self-review does not replace it. Both are needed. The per-unit review is scoped to the unit. The broad review happens once, at the end.

## Rules for the reviewer prompt

- Give it the brief, the report, the diff file and the global constraints copied word for word. The constraints block is its attention lens for what this project's spec demands. Process rules already live in the template.
- Do not add open-ended orders like "check all uses" or "run the race tests if useful" without a concrete reason tied to the task.
- Do not ask it to rerun tests the implementer already ran on the same code. The report carries the evidence.
- Do not pre-judge. If the prompt you are writing contains "do not flag", "don't treat X as a defect", "at most minor" or "the plan chose", stop. You are sparing yourself a fix loop. If you think a finding will be a false positive, let the reviewer raise it and rule on it in the loop.

The reviewer treats the report as unverified claims, design reasons included. "Kept it simple on purpose" never lowers a severity.

## Severity

| Level | Means | Examples |
| --- | --- | --- |
| Critical | the unit is unsafe or broken | data loss, security hole, crash on a normal path |
| Important | the unit cannot be trusted until fixed | wrong or fragile behavior, a missed requirement, a copied logic block, swallowed errors, tests that assert nothing |
| Minor | worth noting, not blocking | coverage could be broader, polish, naming |

If the plan itself demands something this rubric calls a defect, it is still a finding. The reviewer reports it as important and labels it plan-mandated. The plan does not grade its own work.

## Check the review itself

- Absence claims such as no issues, no match or unchanged get one targeted check before you accept or reject them.
- Confirm that every cited line number exists in the file.
- A reviewer that reports evidence as missing may have failed to read it. Check the report file at its path before you treat the evidence as absent.

## Items the reviewer could not verify

A requirement that lives in unchanged code or spans several tasks comes back as a cannot-verify item. These do not block the rest of the review, but you must resolve each one yourself before marking the task complete, since you hold the plan and the context across tasks that the reviewer lacks. A confirmed gap is a failed spec verdict and enters the fix loop with the other findings.

## What starts the loop

A failed spec verdict, any critical or important finding, or a cannot-verify item you confirmed as a real gap.

Two kinds of finding leave before the loop starts.

- Minor findings. Log each as `Task <N>: minor (deferred): <one-liner>` and point the final review at the list so it can decide which must be fixed before merge. A roll-up nobody reads is a silent discard. Minor findings never enter the loop.
- A plan-mandated finding, or any finding that conflicts with what the plan text requires. Rule on it yourself, weighing the finding against the plan with the spec as the authority, and log the ruling before acting. Do not dismiss it because the plan demands it, and do not dispatch a fix that contradicts the plan without a logged ruling.

## A round

One round is one fix dispatch plus one scoped re-review. At most five rounds per unit. Read these rules again before every round, since your memory of them may not survive a compaction.

- Rounds one to three go back to the original implementer, with the open findings copied word for word. Its context is intact. If the host cannot send a second message to a live agent, dispatch a fresh one with the brief path, the report path and the findings. The report file is the memory either way.
- Rounds four and five go to a fresh agent one tier stronger, with the brief, the report, the open findings and this framing. "An earlier agent tried this task N times. You own it now. Read the report file for what was tried." A loop that survives three rounds usually means the agent cannot see its own problem, so fresh eyes and more capability come in one move.

Every round, the fixer fixes, reruns the tests that cover the changed code, appends a fix report with the command and the output to the same report file, and returns the short status. Name the covering test files in the fix message. A one-line fix does not need the whole suite. Before dispatching the re-review, confirm the fix report holds the covering tests, the command and the output.

The re-review is scoped to the findings and the fix diff, from the head the last review saw to the new head. It marks each finding addressed or not addressed. Attempted is not addressed. The defect must be gone. New critical or important breakage inside the fix diff joins the open list. Observations outside the fix diff go to the ledger as deferred minors and never extend the loop.

After each round, append a line.

```text
Task 5: fix round 2/5 (1 addressed, 1 open: null date crashes export; commits 3c4d5e6..7f8a9b0)
```

Never fix findings yourself in the coordinating session. It fills your context and the fix skips review.

## The breaker at the cap

When round five's re-review still leaves findings open, stop dispatching and rule on each one.

- The reviewer is wrong, or the point is contestable. Park it. `Task <N>: parked: <finding>. Ruling: <why the code stands>.` The final review sees both sides.
- Real, but nothing later builds on it. Park it the same way with a ruling that says it is real and deferred.
- Real and load-bearing, because a later task builds on it or it exposes a plan defect. Decide the smallest change that unblocks the dependent work, log `Task <N>: Ruling: <finding>. <what you decided and why>.`, and carry it into the next task's dispatch. Parking a structural failure silently lets every dependent task build on it. Stop only when the defect leaves every way forward a guess.

Rule only at the cap. Ruling earlier to end a loop is pre-judging under another name. Every ruling is a ledger line. A silent discard is forbidden.

## Rationalizations to refuse

| Excuse | Answer |
| --- | --- |
| Close enough on the spec | Gaps mean not done. Fix them or reach the cap and rule. |
| I will fix it myself, dispatching is overhead | It fills your context and skips review. Send it back. |
| One more round will converge | Past the cap the problem is structural. Rule and route. |
| The reviewer will just find something new | Scoped re-reviews cannot wander. New findings outside the fix go to the ledger. |
| This finding is obviously wrong, drop it | Rule on it at the cap and log it. |
| The fix was small, skip the re-review | Unreviewed fixes are how regressions land. |
| Reviews slow the loop down | Without reviews the loop is unverified churn. |
| Ledger bookkeeping is overhead | The ledger is what survives compaction. |
| The worker started its own reviewer, extra assurance for free | It is a duplicate seat on the same diff. Flag it as a defect. |

## Related

- [prompt-templates.md](prompt-templates.md), reviewer and re-review templates, for the exact prompts.
- [task-loop-and-reports.md](task-loop-and-reports.md), review package, for building the diff file.
- [final-review-and-merge.md](final-review-and-merge.md), deferred minors, for where parked and minor items go next.
- [../code-review.md](../code-review.md), severity, for the review method and finding format.
- [../verify-work.md](../verify-work.md), test evidence, for what counts as proof in a fix report.
