# Flaky test ledger

Tell a flaky test from a real failure with one rerun, log every flake with both runs, and fix flakes at their cause in a daily pass instead of retrying them away.

Keywords: flaky test, flake, rerun, retry, intermittent failure, quarantine, flaky ledger, daily fix pass, infra failure, timeout, test stability, regression test, 플레이키 테스트, 불안정한 테스트, 재실행, 간헐적 실패, 테스트 격리, 플레이키 원장

## The rerun rule

- A case that failed on its own verdict reruns once, in the same run or at the same tree.
- A pass on that rerun makes it a flake. Log it and fix it.
- A second failure is real. Treat it like any failing test.
- Harness, infrastructure and incomplete results are never flakes. They are their own problem.
- A named infrastructure failure from the crew's known list may be rerun once per change and must be stated in the ready signal. A second occurrence escalates.
- Report the spend of every rerun.

Rerunning until green hides real failures. One rerun, then the answer is in.

## What is not a fix

Weakened assertions, raised thresholds, added trials or samples, changed case kinds, skipped cases and longer timeouts. Each one makes the signal quieter without touching the cause, and each needs the owner's explicit words. A real fix changes the cause and shows it. A forced probe, or a regression test that is red on the base and green with the fix.

## The ledger file

```text
# Flaky test ledger

Append one line per flaky event under Open. The fix pass moves entries to Fixed
with the change that fixed them, or to Won't fix with a reason.

Line format:
- <date> | <case or test file> | <tier: paid, free, evaluator> | change #<n> @ <head12> | failed <run id> | rerun passed <run id or "measured 7/10"> | <one-line symptom>

## Open
> Last fix pass: <lane> (<date>), see its report. New entries at the top,
> most repeated first.

## Fixed
- <date> | <case> | fixed by #<n> (<one line: the cause>)

## Won't fix
- <date> | <case> | <reason, and who decided>
```

Sources for entries. The flake records from gate runs, which list every case the in-run rerun turned green, and the retried cases of the free suites. Never a case that failed twice. Never a harness, infrastructure or incomplete result.

## The daily fix pass

Once a day, in the owner's quiet hours, a scheduled job starts one lane for flakes.

1. Read the crew rules and the ledger.
2. Gather the window since the last pass. Every gate, screen, train and bisect run, with one ledger line per case the in-run rerun turned green, and the free suites' retried cases from the runners' retry output.
3. If the repository quarantines flaky tests with expiry dates, deal with expired and soon-expiring entries first. Fix the test, or renew it once with new evidence and the owner named, never twice. Release entries that are ready to come out of quarantine, each in its own change. A hard break reported there is a real failure, not a flake.
4. Group the open section by case, worst repeat first, and fix the top cause. Reproduce it, fix the cause, and open one change per cause with the ledger lines it closes in the description.
5. If a case seems to need one of the not-a-fix moves, write it up for the owner's decision and leave the entry open.
6. Move fixed entries to Fixed and declined ones to Won't fix with the reason. Update the last fix pass line.
7. Run the ship checks on each change and send the coordinator a ready signal. Never merge.
8. Finish with a lane report that includes the spend of every paid run.

What the pass never does. Rerun a gate, change a threshold, or merge.

## In a small project

Without a crew, the same rules hold. When a test fails, rerun it once at the same commit. If it passes, add a line to a `flaky.md` file in the repository's notes with the date, the test, both run outputs or ids and the symptom, then fix the cause before you call the work done or file it as an issue with the line attached. If it fails again, it is real. See `root-cause`.

## Related

- [ready-contract-and-merge-trains.md](ready-contract-and-merge-trains.md), flaky cases in a train, for how the gate's in-run rerun feeds the ledger.
- [final-review-and-merge.md](final-review-and-merge.md), rerun once, for the rule at merge time.
- [crew-lanes-and-digest.md](crew-lanes-and-digest.md), standing rules, for the flaky rule in the lanes' contract.
- [../root-cause.md](../root-cause.md), intermittent failure, for finding the cause of a flake.
- [../verify-work.md](../verify-work.md), test evidence, for reporting a rerun honestly.
- [../test-first.md](../test-first.md), regression test, for the test that proves the flake is fixed.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md), noise, for telling a flaky number from a real change.
