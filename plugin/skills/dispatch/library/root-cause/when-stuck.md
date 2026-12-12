# When stuck, fixes fail or there is no fix

What to do when the cause will not show itself, when fixes keep failing, when the design is the problem, and how to recover, escalate and report honestly without a fix.

Keywords: stuck, three fix rule, fix did not work, failed fix, question the architecture, design problem, revert, roll back, recovery, escalate, escalation, ask for help, no root cause, blocked, cannot fix, honest report, status report, 막힘, 해결 안 됨, 수정 실패, 되돌리기, 롤백, 에스컬레이션, 도움 요청, 원인 불명, 보고

## Count the fixes

Every time a fix fails, count it. The count decides what comes next.

| Failed fixes | Next move |
|---|---|
| 1 or 2 | Undo the failed fix. Go back to reading the evidence with what you learned, and form a new hypothesis. Do not stack another change on top |
| 3 | Stop fixing. Question the design, below |

Also stop and question the design, whatever the count, when any of these is true.

- Each fix reveals new shared state, coupling or a new problem in a different place.
- Each fix creates new symptoms somewhere else.
- The fix would need a large rewrite to work.

These are not failed hypotheses. They are signs the structure is wrong.

## Question the design

Ask plainly.

- Is this pattern sound, or are we keeping it out of inertia?
- What would the code look like if this bug were impossible by construction?
- Is the state that keeps breaking shared by things that should not share it?
- Would a different boundary, data model or ownership remove the whole class of bug?

Write down what you learned in the three attempts, what the design problem appears to be, and what you would change. In an interactive session, discuss it with the person before a fourth attempt. In a headless run, do not guess a fourth time. Report the finding with a recommendation and stop.

A related finding is the missing seam. When no place exists where a test can reproduce the real bug pattern (the bug needs several callers and only single caller tests are possible, or the chain that triggers it cannot be built in a test), say so. The architecture is preventing the bug from being locked down. That is worth more than a shallow test that gives false confidence.

## Before you call yourself stuck

Check the cheap things that waste the most time.

- Is the code you edit the code that runs? A stale build, an old process still running, a cached bundle, a different copy of the package in `node_modules`, a different interpreter. Add one obvious log line and confirm it prints. See `environment-and-build.md`.
- Does the loop still go red on the original symptom, or did it drift to a different failure?
- Reread your list of assumptions. Which ones have you never checked? Check the most load-bearing one now.
- Read the whole error again, slowly, and the warnings above it.
- Read the reference implementation or the library source instead of guessing how it behaves.
- Compare with a working case again and list every difference, including the ones you dismissed.
- Explain the problem in writing from the start, step by step, as if to someone new. Gaps in the story often show the missing step.
- Say what you do not understand. "I do not understand why X" is a valid and useful finding.

## Recover to a known good state

When experiments have left the code in an unclear state, get back to solid ground before continuing.

```bash
git status --short                 # see everything that changed
git diff                           # read it
git stash push -m "debug attempt 2" # set the experiments aside without losing them
git switch -c debug/attempt-3      # or try the next idea on its own branch
git worktree add ../app-clean HEAD # a clean copy next to the messy one, to compare
```

These are standard git commands. Only revert or reset your own uncommitted work, and never discard changes you did not make without asking. Reverting a shared commit is a decision for the owner of the branch.

If production is broken and the fix is not close, rolling back to the last known good release is usually the right first move. Investigate after users are safe. That decision and how to do it belong to the release process, see `ship-it`.

## Escalate well

Ask for help when the loop cannot be built, when you lack access, when the fix needs a design decision, or after three failed fixes. A good ask lets the other person act in minutes.

- The symptom, exact, and how to reproduce it (the loop command and its output, redacted).
- What you ruled out and how.
- The current best hypothesis and the evidence for it.
- The specific thing you need. Access to an environment, a captured artifact, a decision between two designs, permission to add temporary logging in production.
- When the causal chain still has a gap, the chain with the gap marked. Only the person who asked can let a fix go ahead on it. See `causal-chain-gate.md`.

Write it as a blocker in the report if nobody is available to ask. Incident updates and escalation briefs for a wider audience are covered in `../work-writing/incident-and-escalations.md`.

## When there truly is no code cause

If the full investigation shows the cause is the environment, timing or an outside system, the process is complete. Then do four things.

1. Write down what you investigated and what each check showed.
2. Add appropriate handling. A capped retry with backoff, a timeout, a clear error message for the user.
3. Add logging or monitoring so the next occurrence carries more evidence.
4. Say in the report that no code cause was found, and why you believe that.

Be honest with yourself first. Most "no root cause" outcomes are investigations that stopped early. If any hypothesis on your list was never tested, it is not this case.

## Reporting without a fix

Pick the status that matches the evidence, and say it plainly.

| Status | Use when |
|---|---|
| Done | Cause found and proven, fix in place, verified by the checks in the hub card |
| Done with concerns | Fixed and verified, but something is left. A sibling site left alone for one of the reasons in step 4 of `same-bug-elsewhere.md` (divergent behavior others rely on, someone else's uncommitted edits, code you were told not to touch), a partial guard, a link the person agreed to leave unproved, a verification you could not run |
| Blocked | You cannot go on without something outside your control. Name it |
| Needs context | The request or the expected behavior is unclear and the reading changes the answer. State your chosen reading if you continued |

Every status needs evidence. The commands you ran with their results, what you did not check, and the gaps. A missing result is not a pass. A claim with no command behind it is a guess and should be labeled as one.

The report for a stuck investigation says the symptom, the loop, the hypotheses tested with their results, the current best hypothesis with its confidence, what would raise that confidence, and what you need.

## Red flags

- One more attempt, after two failed. Stop and question the design.
- Several changes in one attempt "to save time".
- Fixes that each move the symptom somewhere else.
- A fix you cannot explain. "It works now" without knowing why is not done.
- Calling it an environment problem without a comparison that shows it.

## Related

- [debugging-process.md](debugging-process.md): debugging, going back to the start with new evidence.
- [hypotheses-and-probes.md](hypotheses-and-probes.md): hypothesis, forming a new one after a failed fix.
- [causal-chain-gate.md](causal-chain-gate.md): blocked, what to report when a link in the chain cannot be closed.
- [investigating-runs-and-logs.md](investigating-runs-and-logs.md): evidence, reporting findings with citations.
- [../work-writing/incident-and-escalations.md](../work-writing/incident-and-escalations.md): escalation, writing an escalation brief.
- [../split-work/postmortems-and-lessons.md](../split-work/postmortems-and-lessons.md): revert, learning from a change that had to be rolled back.
- [../retro/fix-levels.md](../retro/fix-levels.md): lesson, turning what went wrong into a check or rule.
