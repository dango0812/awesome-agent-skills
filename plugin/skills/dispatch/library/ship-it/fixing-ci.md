# Fixing failing CI checks

How to find out why the checks on a pull request are red, report it clearly, and fix it without weakening the gate.

Keywords: fix ci, failing checks, red build, ci failure, pr checks, gh pr checks, gh run view, failed job log, github actions log, rerun failed jobs, external check, broken build, ci 실패, 빌드 실패, 체크 실패, 깃허브 액션 오류, 테스트 실패, ci 고치기, 로그 확인

## When to open this

- A PR shows failing or stuck checks, and someone asks to fix them.
- You pushed and CI went red. A red run is yours to fix before you ask for review.
- The default branch is broken after a merge.

To set up or speed up a pipeline, open [ci-pipelines.md](ci-pipelines.md). To debug the underlying bug in depth, use `root-cause`, starting from [../root-cause/ci-failures.md](../root-cause/ci-failures.md).

## Default flow

The commands below use the GitHub CLI. They were not run when this was written, since `gh` was not available when this was written, so check `gh <command> --help` if a flag is rejected.

1. Check access. Run `gh auth status`. If it is not logged in, stop and report that `gh auth login` is needed, with the repo and workflow scopes. Do not try to work around missing access.
2. Find the PR. With no number given, use the PR of the current branch: `gh pr view --json number,url,headRefName,baseRefName`. If the user gave a number or URL, use that.
3. List the checks.
   ```bash
   gh pr checks <pr> --json name,state,bucket,link,workflow
   ```
   The `bucket` field groups each check as pass, fail, pending, skipping or cancel. If a field is rejected by an older `gh`, drop it and rerun with the fields the error lists.
4. Sort the checks.
   - GitHub Actions checks have a link to `github.com/<owner>/<repo>/actions/runs/<run-id>`. You can read their logs.
   - Anything else (another CI provider, a code scanning service, a deploy preview) is external. Report its name and link only. Do not guess at its cause.
   - Pending checks are not failures. Wait for them, or say they were still running.
5. Pull the failing logs for each failing Actions run.
   ```bash
   gh run view <run-id> --json name,workflowName,conclusion,status,url,event,headBranch,headSha
   gh run view <run-id> --log-failed
   ```
   `--log-failed` prints only the steps that failed. If the run is still in progress, the run log may not be ready yet. Fetch one job's log directly with `gh run view <run-id> --job <job-id> --log`, or through the API at `repos/<owner>/<repo>/actions/jobs/<job-id>/logs`.
6. Check the commit. The run's `headSha` must match the PR head. A red run on an older commit may already be fixed.
7. Read the failing log in full around the first error. The first error is usually the cause. Later ones are often fallout.
8. Summarize for the user, one block per failing check.
   ```
   Check. <name> (<workflow>), <run url>
   Failing step. <step name>
   Error. <the 5 to 20 lines that show the failure>
   Likely cause. <one or two sentences, marked as a guess until reproduced>
   ```
   Say so plainly when a log is missing or cut short.
9. Plan the fix and get approval. Write a short plan: the cause, the files to change, how you will prove it locally. Ask before changing code when the session is interactive, unless the request already said to fix it. In a headless run with a request to fix CI, go ahead and state the reading you took in the report.
10. Reproduce locally with the same command the job ran, on the same versions where you can. A failure you can reproduce is a failure you can prove fixed.
11. Fix the cause, run the same check locally, commit, push.
12. Watch the new run with `gh pr checks <pr> --watch`, or `gh run watch <run-id> --exit-status`. Report the final state of every check.

## Sorting the cause

| What the log shows | Usual cause | What to do |
|---|---|---|
| Lint or format error | code not formatted to the project's rules | run the project's fix command, review the change, commit |
| Type error at a file and line | a real type mismatch | fix the type. Do not add an ignore comment |
| A test assertion fails | the change broke behavior, or the test expected the old behavior | decide which is right from the spec. Fix the code, or update the test with a reason in the commit |
| Passes locally, fails in CI | environment drift. A different runtime version, time zone, locale, case-sensitive file system, missing env var, or line endings | compare versions and environment. Make the test independent of them |
| Fails sometimes, passes on rerun | a flaky test. Timing, order, shared state or network | treat it as a bug. See `test-first` and [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md) |
| Install step fails | lockfile out of sync, a yanked package, a registry outage | run the clean install locally (`npm ci` or the stack's equivalent), fix the lockfile |
| Build fails | config, missing env var, a dependency version | read the first build error, check config and env |
| Timeout or cancelled | a hang, a slow test, or a newer run cancelled this one | check whether a newer run superseded it before debugging |
| Fails only on one OS in the matrix | path separators, line endings, shell syntax, case sensitivity | fix the portable way. Say so if you cannot run that OS locally |
| Permission or secret error | a fork PR has no access to secrets, or a token lacks scope | explain it. Do not move secrets into the workflow to make it pass |

## Is it my change?

Before you fix anything, find out whether the branch caused the failure.

1. Look at the same check on the base branch. `gh run list --branch <base> --workflow <workflow> --limit 5` shows whether main is red too.
2. If main is red with the same error, the failure came before you. Say so in the PR with the link to the red main run. Fix it in a separate PR when asked, or when it blocks you and the fix is small.
3. If only your branch is red, it is yours, even when the failing test looks unrelated. Your change may have broken it through shared state or a dependency.

## Rules

- Never make CI green by weakening it. No skipped tests, no loosened assertions, no raised timeouts to hide a hang, no disabled lint rules, no `continue-on-error`, no ignore comments. If a gate truly must change, that is a separate change with its own reason, and it needs a yes. See [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md).
- A rerun is a diagnostic, not a fix. Rerun failed jobs with `gh run rerun <run-id> --failed` only to learn whether a failure is flaky. Then fix the flakiness.
- Do not debug external checks you cannot see. Report them with their links.
- One cause per commit, so a revert stays clean.
- If three fixes in a row fail, stop and rethink the cause rather than trying a fourth guess. Report what you tried.

## Report

```
Checks on PR #<n> at <sha>.
Fixed. <check>: <cause> in <file>, proved by <local command and result>.
Still failing. <check>: <why, and what is needed>.
External, not inspected. <check>: <link>.
Pending at report time. <check>.
```

## Related

- [ci-pipelines.md](ci-pipelines.md) shares "github actions". How the pipeline is built and what each gate does.
- [verify-and-push.md](verify-and-push.md) shares "ci". Running the same checks before you push.
- [pull-requests.md](pull-requests.md) shares "pr checks". Waiting for CI before asking for review.
- [../root-cause/ci-failures.md](../root-cause/ci-failures.md) shares "ci failure". Deep debugging of a failing job.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md) shares "flaky". Recording and tracking flaky tests.
- [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md) shares "failing checks". Why a weakened gate is not a fix.
