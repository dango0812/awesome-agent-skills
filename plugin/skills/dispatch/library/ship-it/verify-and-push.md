# Verify and push

The last gate before a branch leaves the machine. Re-verify the frozen candidate with fresh evidence, write an honest inventory, push once and safely, then find the PR or hand off without one, and end with a clear status.

Keywords: verify before push, final verification, verification gate, push, git push, pre-push, secret scan, push failed, non-fast-forward, already pushed, frozen candidate, stale evidence, handoff without pr, ship report, 푸시, 최종 검증, 푸시 전 검증, 시크릿 검사, 푸시 실패, 검증 게이트, 배포 보고

## When to open this

Open it at steps 16 to 22 of the ship flow in [ship-preflight.md](ship-preflight.md), after the version, changelog, commits and docs are done. Also open it before any push you make outside a full ship.

## The rule

No claim of done, passing or shipped without fresh evidence from this content. Any content change during or after verification sends you back to stage 1, and all five stages run again before the push. A commit that keeps the content the same (the same tree hash) keeps the evidence valid. The general rule and how to report results are in [../verify-work/verification-gate.md](../verify-work/verification-gate.md).

## Stage 1. Finish every writer, run the builds

1. Confirm every helper that could still write has finished or been stopped, including a docs writer. A timeout or a cancel you asked for is not enough. Check that it stopped.
2. Run each declared generation or build command. The ones in the instruction file, the manifest scripts, build files and CI. With none, record not applicable and the files you checked.
3. A missing prerequisite or a failed build stops the ship. Report "Build failed or prerequisite missing" with the command, the error and the repair. Never invent a substitute command.
4. A repair is a content change. Repeat stage 1, then go on.

## Stage 2. What changed since the review

Compare the tree the review saw with the tree you have now. Save the reviewed hash with `wtree` (see [ship-preflight.md](ship-preflight.md)) right after the review, before the version step.

```bash
git diff --stat <reviewed-tree> "$(wtree)"
```

With no saved hash, run the review steps again (9, 10, 11, 11.5) before going on.

1. Behavior, tests or build inputs changed. Prompts and templates count as behavior. Run steps 5 to 11.5, then 12 to 14, then this file from stage 1. Leave out the docs audit (a rebuild can change generated docs, so compare those in stage 3) and the commit step (an uncommitted file that is not release metadata stops the gate, commit it and rerun). The new review reads only what changed since the last one.
2. Only authored docs or release metadata changed. Keep the earlier plan audit and its counts. Recheck the plan items those files touch, by the verification each one recorded, and log the result. If a plan item's status no longer holds, rerun the plan audit and its gate only, then come back to stage 1. Never edit the audit's counts by hand.
3. Nothing changed, or the docs-only recheck still supports the plan. Go to stage 3 with no new review.

## Stage 3. Docs still match

Compare the base and the content of the release files, generated outputs and docs with what the docs audit accepted in this run. An audit or a risk decision from an earlier run never counts.

| Outcome | Action |
|---|---|
| This run's accepted audit matches every input | Go to stage 4 |
| The owner accepted a named docs risk for this exact scope and content, and the gates that cannot be waived are clear | Go to stage 4, and keep "Documentation: blocked" with its reason in the report |
| Missing, stale or blocked | Recover. Never quietly refresh the saved hashes |

Report the changed inputs, the blockers and the attempts used. To recover, apply the fix the audit named and recheck, or, with an attempt left, run the docs step, the commit step and stage 1 again. Two audits per run at most, never a third. Otherwise stop, unless the owner accepts that named risk. A helper returning is not acceptance. The docs step itself is in [documentation-release.md](documentation-release.md).

## Stage 4. Verify the frozen candidate

Freeze the content from here through the push. Run the declared docs, link and generated-file checks, and report any that cannot run here.

### Reuse a result only when its inputs match

A check may be cited instead of rerun when the same files, fixtures, dependencies and parameters went in. For a model judge that means the complete request and rubric. Unknown inputs mean rerun. Cite the original command, result, time and log. Never resample a check to get a better answer. Mandatory reviews still run.

### Every test lane

Check each lane from step 5 with its exact label and command against the current tree hash. Only release metadata edits are exempt: the version file, the changelog, and a version-only edit to the manifest. Docs, to-do edits, new or generated tests and fixes all make a lane's result stale, even with no new code review.

| Lane result | Next action |
|---|---|
| Fresh. Same command, same tree, under 24 hours old, exit 0, N tests | Cite the label, exit code, time, log and count |
| Stale or missing. The content, command or age differs, or no run is on record | Run the lane again and read the result. Still not fresh means a failed lane. A lane that CI carries is checked against the CI run at the final head after the push |
| Zero tests ran | A failed lane, even with exit 0. Back to the triage in [ship-tests.md](ship-tests.md) |
| Count unknown | Keep the exit 0 result and cite the lane as count unavailable. Never call it zero tests or a counted pass |
| Only the saved record could not be read back | Prove from the run's own output that the content, command and age match. Cite it as "record unavailable", never as fresh. Without that proof, treat it as stale |

No test lanes at all. Go on only with the owner's explicit approval of the untested scope from step 5, or run the steps from 5 with that decision and come back. Report the gap. Builds must still pass.

A new, changed or unwaived test failure stops publication. Run the steps from 5, starting with the triage, then come back to stage 1. The waived failures from a red base are the only exception, and only those exact cases. Coming back through the docs step keeps its attempt count.

## Stage 5. Report, then push

1. Commit only the verified outputs that stage 1's builds regenerated, grouped as the commit step groups them. Never make an empty commit. This keeps the content, so no restart.
2. Leave the user's unrelated files alone.
3. Paste the build, docs and test results. Reuse a waiver only for the same verified pre-existing failures and approved scope. Cite the approval and the failing counts. Never write all green when something was waived.
4. Write the honesty inventory, in two lines.
   - Gate edits. For each changed test, gate or threshold the review found, the path, what was done (kept, restored or still open), the reason and who made the call. With none, the scan result: none detected, partial with how many hunks were read, or unavailable with why.
   - Each lane's count. N tests, zero tests, or count unavailable.

Write it as an auditor would. Your own gate edits are evidence for the reader to examine, not positions to defend. A kept gate change states its reason and nothing more. See [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md).

## Step 17. Push

Push only when the request asked for it. Otherwise stop here with a clean, verified tree and say what is ready.

### Scan what is about to leave

Scan the outgoing range for secrets right before the push. A secret that reaches a remote is compromised.

```bash
RANGE="origin/<base>...HEAD"      # or @{upstream}..HEAD for a branch already pushed
git diff "$RANGE" | grep -nE '^\+.*(AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{36}|xox[baprs]-|sk-[A-Za-z0-9_-]{20,}|(api[_-]?key|secret|password|token)[[:space:]]*[:=])'
git diff --name-only "$RANGE" | grep -E '(^|/)\.env(\.|$)|\.(pem|key|p12|pfx)$|id_rsa'
```

Both print nothing when clean. Verified in Git Bash: the first caught an AWS style key, a private key header and an `api_key =` line in a test commit. The pattern is a floor, not a scanner. A hit stops the push. Remove the secret, and if it was ever pushed, rotate it first. See [commits-and-messages.md](commits-and-messages.md).

### A credential hook before push

A pre-push hook that blocks credentials is a useful guardrail, not enforcement, since it can be bypassed. Offer it once. Install it only with a yes.

```bash
git rev-parse --git-path hooks/pre-push    # where git looks for the hook
git config --get core.hooksPath            # exit 1 means the default hooks folder
```

- Install only into the default hooks folder (no `core.hooksPath`, and the folder is not a symlink).
- A hook already there that you did not write is the project's. Never overwrite it. Ask to chain to it, or ask the owner to add the check by hand. A dangling symlink also counts as theirs.
- If installing fails, stop before the push.

Tools for hooks are in [pre-commit-hooks.md](pre-commit-hooks.md).

### Open gate findings and a ready PR

When the review left a gate finding open, look up an open PR for the branch before pushing.

```bash
gh pr list --head <branch> --state open --json number,isDraft
```

A lookup failure stops here. If a PR exists and is not a draft, a push would put unresolved gate edits in front of reviewers.

- Headless. Stop before pushing. Report the open findings (which gate, which path) and the PR. No push and no claim of publication. A person decides them later.
- With someone to ask, ask once. Resolve the open items now (run steps 9 to 16 again), or publish ready with a "Gate edits: N open" banner in the PR. Record the second answer in the ship log as approved by that person. Never turn a ready PR back into a draft.

A new PR, or an existing draft, needs no question. It stays or opens as a draft while a gate finding is open.

### Push once

1. Check the branch name is the one you shipped, not the base.
2. Compare the remote branch with HEAD.

```bash
git ls-remote --heads origin "refs/heads/<branch>"
```

A failed lookup stops. A hash equal to `git rev-parse HEAD` means already pushed, so go to step 18. Otherwise push.

```bash
git push -u origin <branch>
```

3. Quote the result. Pushed, already pushed, or failed.

### When the push fails

Stop. No PR step, no claim of publication. Report the error.

- Rejected as non-fast-forward. Someone pushed to the branch. Fetch and look at what came in, merge it under the conflict rules in [ship-preflight.md](ship-preflight.md), run steps 5 to 16, then push. Never rewrite history.
- Authentication, a hook or the network. Fix the cause, then repeat step 16 even though the content did not change, then push. Never bypass a failed hook with `--no-verify`.
- Never force push, not even with a lease, without an explicit yes. See [destructive-command-guardrails.md](destructive-command-guardrails.md).

Only a successful push or an already pushed result goes on.

### Lanes that CI carries

If a lane was left to CI, check it now against the green CI run at the final pushed head. A red or missing run is a failed lane, back to stage 4. No docs writer runs after the push.

## Step 18. Find the PR, or hand off without one

Look up an open PR for the branch.

```bash
gh pr list --head <branch> --state open --json number,title,url
```

On GitLab, `glab mr list --source-branch <branch> --output json` (not verified here). An empty list means a new PR. One match gives the existing title and number. A failed lookup or more than one match stops for a person to resolve. It never means there is no PR. Keep the result for a recheck right before publishing. Writing the title and body and publishing are in [pull-requests.md](pull-requests.md).

### Handoff without a PR

Some runs must not open a PR. The request said so, the run is one lane of a larger automation, or the caller said no. Nothing here publishes.

1. Collect the final per-lane pass, fail and skip counts from stage 4, naming any lane that needs a remote runner.
2. Collect the issues the branch closes or touches.
3. Write the completion message, identifiers first, in this order.

```text
Ship report
branch: <branch>   sha: <git rev-parse HEAD>   pushed | not pushed
inputs: <plan or issue>, base <base sha>, spend cap <cap or none>
checks: <lane> <N tests | zero | count unavailable> <pass | fail | skip>, one per lane
before/after: <metric> base <value> head <value>, measured with <command>, one row per claimed metric
escalation: <the one condition that blocks a merge, such as a lane that needs a remote runner, an open gate finding or an unverified claim> | none
issues: <linked issues, candidates not yet linked, lookup failures>
```

4. Skip the PR step. Record the run as below, with no version when the project has none.

When several lanes work in parallel, each lane pushes a work-in-progress commit after each step and gates a pushed hash, so the coordinator checks exactly what it will merge. See [../split-work/ready-contract-and-merge-trains.md](../split-work/ready-contract-and-merge-trains.md).

## Step 20. Record the run

Keep one line of metrics per ship so a later retro can read trends. Write it to the ship log, or wherever the project keeps such records. Do not add a new file to the repo for it.

| Field | Value |
|---|---|
| coverage, any test | Y from the coverage audit, or -1 when undetermined |
| coverage, value-weighted | X, or null when missing |
| weak gaps, tests extended, tests rejected | counts, 0 when missing |
| regression proof | red at HEAD, green at base, base unavailable, as counts |
| plan items | total and done |
| verification | pass, fail or skipped |
| version | the new version, or null with no versioning |
| branch | from `git branch --show-current` |

See `retro` for how these are used.

## Step 22. One final status line

End every run with one line another tool or person can search for. It names the result and the commit it applies to.

```text
ship: status=complete head=<sha> pr=<url or none>
ship: status=incomplete head=<sha> reason=<red base waiver | limit reached | open gate finding>
ship: status=refused reason=<the stop>
```

A stop before the PR step publishes ends with refused. If HEAD moved after the report was written, the report is stale. Rewrite it, post it again and print a new line.

## Headless defaults

State each chosen reading in the report.

- The request did not ask to push. Stop before step 17.
- Open gate finding and a ready PR. Do not push.
- No pre-push hook. Do not install one, mention it once.
- A failed push. Stop and report, never force.
- Docs still stale after two audits. Stop with the named risk.

## Common mistakes

- Citing a test run from before the last fix.
- Treating a commit that changed content as content-preserving.
- Reading exit 0 on a lane that ran zero tests as fresh.
- Pushing without a last secret scan of the outgoing range.
- Retrying a rejected push with force.
- Claiming a PR that the lookup did not confirm.

## Related

- [ship-preflight.md](ship-preflight.md) shares "ship flow". The start of the same flow and the tree hash used here.
- [ship-tests.md](ship-tests.md) shares "test lanes". Where a failed lane goes back for triage.
- [ship-coverage-audit.md](ship-coverage-audit.md) shares "gate edits". Tests written there make lanes stale here.
- [pull-requests.md](pull-requests.md) shares "push". Writing and publishing the PR after the push.
- [destructive-command-guardrails.md](destructive-command-guardrails.md) shares "force push". Why a rejected push is never forced.
- [pre-commit-hooks.md](pre-commit-hooks.md) shares "pre-push". Installing and respecting hooks.
- [../verify-work/verification-gate.md](../verify-work/verification-gate.md) shares "verification gate". Fresh evidence and exact reporting.
- [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md) shares "gate edits". The honesty inventory reads its result.
