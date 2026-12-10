# Merge readiness gate

The checks to run right before merging a pull request, how to sort what they find into blockers and warnings, and the readiness report that asks for the final yes.

Keywords: readiness gate, pre-merge checks, merge readiness, ready to merge, required checks, gh pr checks, merge conflicts, review freshness, stale review, version drift, pr body accuracy, readiness report, 머지 전 점검, 병합 준비, 머지 가능 여부, 필수 체크, 리뷰 최신성, 버전 충돌, 머지 승인

## When to open this

- Step 4 of [land-and-deploy.md](land-and-deploy.md), after the target is pinned to one repository, PR number, head SHA and base.
- Anyone asks whether a PR is ready to merge, even when nobody will merge it in this run.

The variables below come from the pinning step. `REPO` is owner and name, `PR` is the number, `HEAD_SHA` is the PR head, `BASE_SHA` is the fetched base commit. A warning needs a decision. A blocker stops the merge and is never waved through.

## 1. CI on this exact head

```bash
gh pr checks "$PR" --repo "$REPO" --json name,state,bucket,link,workflow
gh pr checks "$PR" --repo "$REPO" --required --json name,bucket
```

The `bucket` field groups each check as `pass`, `fail`, `pending`, `skipping` or `cancel`. The command exits 8 while checks are pending. Make sure the checks belong to `HEAD_SHA`. If the PR head moved, start again by pinning the target in [land-and-deploy.md](land-and-deploy.md).

| What you see | Verdict |
|---|---|
| The query failed (auth, network) | Blocker. Never read it as "no required checks". |
| A required check failed or was cancelled | Blocker. Show it. |
| Required checks pending | Wait, then gate again. |
| Only non-required checks failed | Needs an explicit yes that names each check, for this head only. |
| No checks at all on this head | Wait about 60 seconds for checks to register and look again. If still none, it needs an explicit yes that no CI ran on this SHA. |
| All pass | Continue. |

An acceptance of a red check or of no CI covers this head SHA only. Never store it or reuse it for a later push.

To wait, use one watcher, not your own fast loop. `gh pr checks "$PR" --repo "$REPO" --watch --fail-fast` follows the checks until they finish and stops at the first failure. Afterwards, gate again on the same head.

Check for conflicts with `gh pr view "$PR" --repo "$REPO" --json mergeable -q .mergeable`. `CONFLICTING` is a blocker. `UNKNOWN` means GitHub has not computed it yet, so wait and read it again. If it stays unknown, readiness is not established.

## 2. Version drift

Skip this when the project has no version. Otherwise compare the version at the PR head with the version at the base commit, for example with `git show "$HEAD_SHA:package.json"` and `git show "$BASE_SHA:package.json"`.

- The head version must be above the base version. If the base already has it or a higher one, stop. Another change landed first.
- If another open PR claims the same version, stop. Two branches with one version can overwrite each other's release notes.
- The top changelog heading at the head should be the head version, with the base's version below it.
- When the version check cannot run, report it as unavailable and continue. CI's own version gate, if any, is the backstop.

Never bump the version or rewrite the changelog at this stage. Send the user back to the release step in [release-versioning-changelog.md](release-versioning-changelog.md), then push, wait for CI and start again.

## 3. Reviews, tests, docs and the report

This is the last check before the irreversible step. Collect every item, sort each into blocker or warning, build the report, and get an explicit yes.

### Review freshness

- Find the latest review of this change. A review counts as current only if it covered the current head, or the exact same tree content.
- When you only know the commit the review saw, count commits since then with `git rev-list --count <reviewed>..HEAD`. Zero is current. One to three is recent, a warning when those commits touch code rather than docs. Four or more is stale. If the reviewed commit no longer exists, for example after a rebase, the command fails and the review is unknown, which counts as stale.
- Read what changed after the review with `git log --oneline <reviewed>..HEAD`. Commits that fix, refactor, rewrite or overhaul, or that touch more than five files, make the review stale whatever the count says.
- No review is a warning that offers three routes. A quick pass now over the diff with the checklist in [../code-review/review-procedure.md](../code-review/review-procedure.md), focused on SQL safety, races and security. A full review first, which stops this run. Or proceed on the user's word that they reviewed it, which you record.
- If the quick pass changes any code, commit the fix and stop. The user pushes, CI runs again, and landing starts over. Approval of the old head never covers new commits.

### Tests

- Find the project's real test command in AGENTS.md, CLAUDE.md, the README or the package scripts. Do not guess a framework default. In a headless run with no documented command, use the obvious script such as `npm test` and say so.
- Cite an earlier green run only when it ran that exact command on this exact tree content. Otherwise run it now.
- Failing tests are a blocker. Failing to find old evidence is not a blocker. It only means run the suite live.
- End-to-end suites and model evals count only when you can tie their results to this project and this revision. If they are not configured, report not applicable. If they should exist but cannot be tied to this revision, report unavailable as a warning, never a pass. Results from today with failures are a warning that lists the failing names.

### PR body

Read the body with `gh pr view "$PR" --repo "$REPO" --json body -q .body` and the commits with `git log --oneline "$BASE_SHA..$HEAD_SHA"`. Warn when a significant commit is missing from the body, when the body describes something later changed or reverted, or when it names a version that does not match the version file.

### Docs

Check whether docs moved on the branch.

```bash
git log --oneline --grep="^docs" "$BASE_SHA..$HEAD_SHA"
git diff --name-only "$BASE_SHA...$HEAD_SHA" -- README.md CHANGELOG.md ARCHITECTURE.md CONTRIBUTING.md AGENTS.md CLAUDE.md VERSION
```

If the change adds features, such as new files, commands or options, and neither the changelog nor the version moved, warn. Skip the version half for a project with no version, and skip the whole check for a docs-only change. The docs work itself is in [documentation-release.md](documentation-release.md).

### The report

```
Pre-merge readiness, PR #123 "title", feature-branch into main
CI on head abc1234: pass | fail | pending | no CI ran
Reviews: current | stale (6 commits, two of them refactors) | not run
Tests: pass (npm test, 412 passed) | fail (blocker)
End-to-end and evals: 52 of 52 today | not run | not applicable
Changelog: updated | not updated (warning)
Version: 1.4.0 | not bumped (warning) | not applicable
PR body: current | stale (warning)
What the merge deploys: production via deploy.yml on push to main
Warnings: 2   Blockers: 0
```

With blockers, show the report, stop, and say how to fix each one. Never offer to merge past a blocker. With warnings only, explain each in plain words, such as "the review was done six commits ago and two of those commits refactor the payment code", and offer to merge, to hold and fix first, or to merge anyway knowing the risk. Recommend holding when a warning is significant. When everything is green, recommend merging, and include any automatic production deploy in the question, since saying yes to the merge is saying yes to that deploy.

Record the yes against the repository, the PR number, the head SHA and the base.

## Common mistakes

- Reading a failed `gh pr checks` query as "no checks", and merging.
- Citing a green test run from another tree, another command, or another repository.
- Calling a review current because it happened today, while six commits landed after it.
- Fixing code during the gate and merging in the same run, under an approval given for the old head.
- Bumping the version at the gate to get past drift. Send it back to the release step.

## Related

- [land-and-deploy.md](land-and-deploy.md) shares "merge". The whole landing flow this gate sits in.
- [pull-requests.md](pull-requests.md) shares "pr body". Writing a body that stays accurate.
- [ci-pipelines.md](ci-pipelines.md) shares "required checks". Making checks required on the base.
- [fixing-ci.md](fixing-ci.md) shares "ci". What to do when a check is red.
- [release-versioning-changelog.md](release-versioning-changelog.md) shares "version". Resolving version drift.
- [../code-review/review-procedure.md](../code-review/review-procedure.md) shares "review". The quick pass when the review is stale.
- [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md) shares "tests". Making sure the gate itself was not weakened.
- [../verify-work/evidence-by-claim.md](../verify-work/evidence-by-claim.md) shares "evidence". Fresh evidence for each claim.
