# Ship tests

How to run every test suite on the merged branch before shipping, tell the failures the branch caused from the ones that were already there and prove which is which, handle flaky shards and red evals without weakening a gate, and decide when the branch may move on.

Keywords: run tests, test suite, test lanes, merged code, test failure, pre-existing failure, failure ownership, red base, base is red, flaky shard, rerun, eval suite, zero tests ran, ci carry, test triage, 테스트 실행, 테스트 실패, 기존 실패, 실패 원인 분류, 플래키 테스트, 재실행, 평가 스위트, 머지 후 테스트

## When to open this

Open it at steps 4 to 6 of the ship flow in [ship-preflight.md](ship-preflight.md), after the base is merged in. It also covers what to do when a suite fails during the final verification in [verify-and-push.md](verify-and-push.md), since that failure comes back here.

## Step 4. Know the commands

1. Find the project's own test commands. The instruction file, `TESTING.md`, the manifest scripts, wrappers, runner configs and the CI workflow, in that order. The full method, the marker table and the bootstrap rules are in [../test-first/finding-the-test-setup.md](../test-first/finding-the-test-setup.md). Never run a guessed command to see if it works. A runner the project never had fails loudly and teaches nothing.
2. Absent config files and absent `tests/` folders are not proof of no tests. Django keeps tests in `<app>/tests.py`, Go beside the source in `*_test.go`, Rust inside `src` under `#[test]`.
3. A project can have several suites. Unit tests, a second package in a monorepo, a browser suite, a type check that runs as a test. Each one is a lane with a short label and one exact command. Write the lanes in the ship log. The final verification uses the same labels and the same commands.
4. When you had to work out the command and someone confirmed it, offer to write it into the instruction file under a `Testing` heading, so nobody has to ask again.
5. A project with an old blanket rule in its test docs (for example "100% coverage is the goal" or "write a test for every new function") can be offered a behavior-first wording once. Edit only a clean, tracked, regular file. Otherwise show it as a suggestion.

### When no suite applies to the change

Name the untested scope. The choices are to add tests, to ship with that named gap, or to stop. Shipping with the gap records the gap. It is not a pass, and the build, review and other gates still apply. A suite the project declares but that cannot run here (a missing toolchain, a service that will not start) is a blocker, not an absent suite.

Headless default. Follow the headless rule in the setup file: a small test with the language's built-in runner when the change has behavior worth proving, otherwise ship nothing as tested and report the gap in the report and the PR body.

## Step 5. Run every suite on the merged code

### Cheap checks first

Before the slow lanes, run the fast checks that would fail them anyway.

- Generated files are current. Rerun the project's generator and check `git status` shows no change.
- No secrets in the diff. See the scan in [verify-and-push.md](verify-and-push.md).
- No stray files. Logs, dumps, temp folders, editor files.
- No leftover literals the project forbids, such as a debug flag left on or a hard-coded local URL.

### Running a lane

1. Run each lane with `set -o pipefail` when you pipe its output, so a `tee` does not hide the exit code.
2. Give each lane its own log file, named by the lane label, so two runs never write into the same file.
3. Record the command, the exit code, the tree hash (`wtree` from the preflight file), the log path and the time. The final verification cites this receipt instead of rerunning when the content has not changed.
4. Run every applicable suite. Do not assume one stack.
5. When the project ships a test wrapper that prepares its own test database, do not run raw migrations against the test database beside it. You can corrupt a schema dump or hit the wrong database.

```bash
set -o pipefail
npm test 2>&1 | tee "ship-unit.log"     # one log per lane
echo "exit=$?"
```

### A lane passes on its summary, not on exit 0

Read the runner's own summary line. Keep three states apart and never merge them.

1. Ran N tests, N above zero, exit 0. The lane passed. Record N for the PR body.
2. Ran zero tests. A failed lane, whatever the exit code. A bad selector, a missing file, a skipped block or the wrong working folder. Treat it as caused by the branch until shown otherwise.
3. Count unknown. The summary was not recognised. Keep the exit 0 result and write count unavailable in the PR body.

Some runners exit 0 on zero tests. `node --test` with nothing to run prints `tests 0` and exits 0. pytest prints `no tests ran` and exits 5. Jest prints `No tests found` and exits 1, or 0 with `--passWithNoTests`. All three verified here with Node 24, pytest 9 and Jest 30. The wider table is in [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md).

### Reuse a passing lane only at the same content

A lane that already passed at the same tree hash, the same command and the same runtime can be cited instead of rerun. Any difference means rerun.

### When CI is the one full run

Some projects make CI the single full run, and a local full run would only repeat it. This is an option only when pushing is in scope.

1. Before the first push, run the targeted tests for the change and the reproduction of any bug it fixes. Run the full suite too when the diff touches the merge checks themselves.
2. Commit, run the secret scan, push, and open the PR as a draft. See [pull-requests.md](pull-requests.md).
3. Wait for CI in the background while the review runs. `gh run list --commit "$(git rev-parse HEAD)"` lists the runs for this head, and `gh pr checks` shows them on the PR (not run here, gh was not installed).
4. Count the lane as passed only when the CI run was green at this exact head and its job ran the same command. A red run is a failed lane, triaged below. A lane CI skipped or did not run must run here.
5. Batch the review fixes into one commit and one push, so CI runs once more, not once per fix.
6. A docs-only change owes no test lane. It still owes the docs checks.

### Declared end-to-end suites

When the project declares end-to-end suites that run against local stand-ins for outside services, run each one as its own lane.

- A suite the project marks as blocking is a normal lane.
- An advisory suite runs outside the blocking lanes. Keep its result and cite it in the PR body.
- A stale result or a dirty tree gets one rerun on a clean tree. A failed scenario, a broken contract or a stand-in nobody called gets a root-cause fix and one rerun. A second failure parks the lane and says why.
- Never delete or hand-edit a saved result to make it pass.

## When a test fails

Do not stop at the first red. Find out whose failure it is first. A failed shard of a large free suite gets the rerun measurement in the flaky section below before you call anything pre-existing.

### T1. Classify each failure

1. List the files the branch changed.

```bash
git diff origin/<base>...HEAD --name-only
```

2. Caused by the branch when the failing test file changed on the branch, when the output points at code the branch changed, or when you can trace the failure to a change in the diff.
3. Likely already there when neither the test nor the code it covers changed, and nothing in the diff explains it.
4. When in doubt, it is the branch's. Stopping a developer costs less than shipping a broken test. This is judgment from reading the diff and the output. You have no dependency graph, so say so.

### T2. Failures the branch caused

Stop. Show them and fix them before anything else moves. Debug with `root-cause`. Never commit a failing test.

### Prove a failure was already there

Before calling a failure pre-existing, prove it. Run the same failing tests on the base head in a scratch worktree, then again on your head.

```bash
BASE=main                         # the base this run resolved
TEST=path/to/failing.test.js      # the failing test file
ROOT=$(git rev-parse --show-toplevel)
CTL=$(mktemp -d)
git fetch -q origin "$BASE"
git worktree add -q --detach "$CTL/wt" "origin/$BASE"
( cd "$CTL/wt" && node --test "$TEST" > "$CTL/out" 2>&1; echo "at base exit=$?" )
tail -n 40 "$CTL/out"
git worktree remove --force "$CTL/wt"; rm -rf "$CTL"
```

Use the project's one-file command in place of `node --test`. The scratch worktree has no installed dependencies, so link or install them there the way the project does, or the run fails for the wrong reason. Verified in Git Bash with Node 24 and Git 2.55.

- Red at base with the same error. Pre-existing, proven.
- Green at base, red at your head. The branch caused it, whatever T1 said.
- An import, install or setup error at base. The proof is unavailable. Say why and keep the in-branch default.

### The base itself is red

When every failure proves red at base, the branch did not cause it. Record the failing cases (test id, file, first error line) in the ship log and carry on with the rest of the ship. The final verification treats exactly those cases as waived. Any other failure is new and goes through triage again. The result of the run is incomplete, not ready, with the waived cases named.

To resume once the base is fixed, wait until a new base head passes those cases. Then merge that new base into your head in a scratch worktree (never a pushed merge) and rerun the lanes there. All green, report ready. Any failure is triaged as new. If your HEAD moved in the meantime, start the ship over.

### T3. Pre-existing failures, what to do

Who should fix it depends on the repo. Count recent authors.

```bash
git shortlog -sn --since="90 days ago" HEAD | wc -l
```

One author means a solo repo. Several means collaborative. The `HEAD` argument matters, since `git shortlog` reads standard input without one when it is not attached to a terminal.

| Repo | Recommended | Other choices |
|---|---|---|
| Solo | Fix it now, the context is fresh | Record a top-priority follow-up and fix it after this lands. Ship anyway with the failure named |
| Collaborative | Open an issue for the person who likely broke it | Fix it now anyway. Record a top-priority follow-up. Ship anyway with the failure named |

List each failure with its file, line and a one-line error when you ask.

Headless default. Do not open issues or assign people without a yes, since that reaches other people. Report each failure with its proof, in the report and the PR body. Fix it only when the request covers it or it blocks proving your own change, and then in a separate commit.

### T4. Carry out the choice

Fix now.
1. One read-only pass for the cause. If still unclear, write a focused failing test and trace it. See `root-cause`.
2. Fix it, then commit it on its own, apart from the branch's change, for example `fix: pre-existing test failure in <test-file>`.

Record a follow-up.
1. Add it to the project's to-do file if it has one (for example `TODOS.md`), in that file's format. Otherwise use an issue or the report, and create a new file only when the project keeps one.
2. Include the title, the error output, the branch it was seen on and the priority.

Open an issue for the likely author.
1. Check who last touched the test and who last touched the code it tests. The code's author is more often the one who broke it.

```bash
git log --format="%an (%ae)" -1 -- "<failing-test-file>"
git log --format="%an (%ae)" -1 -- "<source-file-under-test>"
```

2. Write the title and body into files, never into a command line, so quotes and backticks in test output stay literal.

```text
Title: Pre-existing test failure: <test name>

Failing on <branch>; it was already failing before this branch.

Error:
~~~
<first 10 lines of the failure>
~~~

Last modified by: <author>
Noticed while shipping <branch> on <date>
```

3. Post it.

```bash
gh issue create --title "$(cat title.txt)" --body-file body.txt --assignee "<login>"
```

Add `--assignee` only with a valid login (on GitHub, letters, digits and single hyphens, at most 39 characters). If assigning fails, for example the person is not in the organization, create the issue without it and name them in the body. On GitLab the matching command is `glab issue create -t <title> -d <body> -a <login>` (not verified here). With no CLI, hand the two files to the owner. Delete the temp files after.

Ship anyway.
1. Continue, and write "Pre-existing test failure skipped: <test name>" in the report and the PR body.

### After triage

Any branch-caused failure still open means stop. When every failure was pre-existing and handled (fixed, recorded, assigned, named or waived as red base), move on. When everything passed, report each lane's count, or count unavailable, in one line.

## Flaky shards

A test that fails and passes on the same code is flaky. Measure it before you call it flaky or pre-existing.

1. Rerun the failed shard's exact file list, in its run order, 10 times. Run the first alone as a baseline and the rest in parallel, each with its own home folder and temp state, the runner's own retry turned off, under a 10 minute cap.
2. If the runner cannot take a file list, rerun the whole failing command 10 times.
3. Report the pass rate, how many finished (for example 6 of 10 finished at the cap) and one captured failure. Then go back to the triage.

These reruns are diagnostic, never the verdict. They never change the result of the run that failed, and their logs are labeled diagnostic. The lane's verdict comes only from one full run at the end. Never raise a budget, lower a threshold, add a retry or skip a case to get a pass. The causes and fixes are in [../test-first/flaky-tests.md](../test-first/flaky-tests.md), and logging a flake is in [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md).

## Step 6. Eval suites

When the diff touches prompts, skill or prompt templates, judges, model tool definitions or the eval harness, the evals are part of the gate.

1. Select from the full diff, uncommitted changes included, before deciding to skip.
2. Use the project's own contract. Its instruction file, scripts and the map from prompt files to eval suites. Follow shared judges, fixtures and support files to every suite that imports them. When selection stays uncertain, include every suite that could be affected.
3. Use the project's full pre-merge tier, never a cheaper development tier. If prompt files changed but the selector or the command is unknown, report the gap and ask before shipping. Headless, report it as a blocker.
4. Run the command and keep its exit code. Respect the project's concurrency and retry rules. Suites that share a lane run one at a time. Stop at the first failure before starting another paid suite.
5. A suite that runs 30 minutes or more runs detached, so the end of a turn cannot kill it. Use an outer timeout that covers its declared duration and retries, and never change the per-case limits. Poll the log for an exit marker you print at the end. Silence is not success, and a skipped or unstarted case does not count.

```bash
nohup sh -c '<eval command>; echo "### eval EXIT=$?"' > ship-evals.log 2>&1 &
grep -m1 '^### eval EXIT=' ship-evals.log    # poll this until it prints
```

6. All selected suites pass. Record the counts, any reused result and where it came from, and the cost when known.
7. Any red case. Do not rerun the whole gate. Run the loop below for each red case.

### The measure then fix loop for a red eval

Every rerun here is diagnostic. The verdict comes from one full gate run at the end.

1. Classify the red. Read its cause, its evidence and expected against received. Name it as a product change from this branch, a defect in the detector or grader, a fixture defect, a provider event or a model miss. A detector fix gets a free replay check before any paid trial. An infrastructure red (a provider outage, a lost runner) may skip measurement, labeled unmeasured in the PR body. Unmeasured never counts as a pass.
2. Show the plan. The trials per case, the bar and the estimated cost (the cost per trial from past runs times the trials, or unknown). Get approval when the project or the owner requires it for spend. Headless with no approval rule, stay within any cap the owner set.
3. Measure. Run the one case alone on the current head, its trials in parallel, through the project's single-case command. With no documented command, ask once. Headless, report it as a gap.
4. Decide. A workable default bar for a case with 10 trials is 9 passes to meet it, 8 when every failure qualifies as noise, and 7 to earn one more batch. For a 12 trial behavior case, 11, 10 and 9. Below that is a fix round.
   - Qualifying failures. A provider error on that trial only, judge noise, or a model miss you can cite.
   - Fix round failures. A timeout, a hang, a regression or anything fixable.
   - An extra batch runs once, on the unchanged tree. Never a third.
5. Fix at the cause. Root-cause the failed trials from their captured output and change the cause, not the bar.
6. Measure again. Call a case fixed only with a named causal change and every failure in the closing batch explained. Report "observed k of n after fix at <cause>", never a proven rate.
7. Stop on a named red. The round limit, the budget, or two void batches. Do not push. Report every trial.

When every red case meets its bar, run the full gate once. When the project's CI runs that gate on push, the push is the gate run. Push, read that run, and do not also start the gate by hand, which would pay twice. Put the per-case table, with estimated and actual spend, in the PR body. More on eval spend and grader honesty is in [../experiment-loop/eval-pilot-and-spend.md](../experiment-loop/eval-pilot-and-spend.md) and [../experiment-loop/eval-grader-integrity.md](../experiment-loop/eval-grader-integrity.md).

## Headless defaults

State each chosen reading in the report.

- No suite for the change. Report the named gap, do not install a framework.
- Ambiguous ownership. Treat the failure as the branch's.
- Pre-existing failure. Prove it at base, report it, open nothing and assign no one.
- Eval selection unknown after prompt changes. Report a blocker.

## Common mistakes

- Reading exit 0 as a pass when the runner ran zero tests.
- Calling a failure pre-existing without running it at base.
- Rerunning a flaky test until it passes and reporting the green run.
- Raising a timeout or adding a retry to get a lane green. That is a weakened gate, see [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md).
- Running the eval gate by hand right after a push that already triggered it in CI.

## Related

- [ship-preflight.md](ship-preflight.md) shares "ship flow". The steps that come before the tests.
- [ship-coverage-audit.md](ship-coverage-audit.md) shares "test". The next step, auditing coverage of the changed paths.
- [verify-and-push.md](verify-and-push.md) shares "test lanes". The final check reuses these receipts.
- [fixing-ci.md](fixing-ci.md) shares "ci failure". When the red run is on the PR rather than local.
- [../test-first/finding-the-test-setup.md](../test-first/finding-the-test-setup.md) shares "test command". Finding the commands and the bootstrap rules.
- [../test-first/flaky-tests.md](../test-first/flaky-tests.md) shares "flaky". Causes and fixes for tests that flip.
- [../root-cause/ci-failures.md](../root-cause/ci-failures.md) shares "test failure". Debugging a red run to its cause.
- [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md) shares "zero tests ran". Catching a green run that proves nothing.
