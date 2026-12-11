# Ship preflight

The whole ship flow from a finished branch to a pushed, verified change, and its first part in detail: the run log, the base, the branch, the dirty tree, syncing with the base and the checks that come before any test runs.

Keywords: ship, ship it, ship flow, preflight, pre-flight, base branch, default branch, sync with base, merge base, dirty tree, uncommitted changes, ship log, release pipeline, distribution, carry check, review freshness, handoff, 배포 준비, 출시, 사전 점검, 기준 브랜치, 베이스 동기화, 머지, 작업 트리, 배포 흐름

## When to open this

Open it when a request says ship it, push this, open a PR, or land the branch, and the work is already written. It covers the order of the whole run and the steps before the tests. The tests, the coverage audit and the push have their own files, linked at each step.

## The ship flow end to end

Run the steps in this order. Each one names the file that holds its detail.

| Step | What happens | Where |
|---|---|---|
| 1 | Start the ship log, find the base, check the branch and the tree, fetch | this file |
| 2 | Check whether a new standalone artifact needs a release pipeline | this file |
| 3 | Merge the base into the branch, before any test | this file |
| 4 | Find the test commands, or decide what to do when there are none | [ship-tests.md](ship-tests.md) |
| 5 | Run every suite on the merged code and sort each failure by owner | [ship-tests.md](ship-tests.md) |
| 6 | Run the eval suites when prompts or model calls changed | [ship-tests.md](ship-tests.md) |
| 7 | Audit test coverage of the changed paths and write missing tests | [ship-coverage-audit.md](ship-coverage-audit.md) |
| 8 | Check the diff against the plan, item by item | [../code-review/spec-and-plan-conformance.md](../code-review/spec-and-plan-conformance.md) |
| 9 | Review the diff, fix what blocks, list the rest | [../code-review/review-procedure.md](../code-review/review-procedure.md) |
| 10 | Answer review comments already on an open PR | `code-review`, the receiving part |
| 11 | Run the outside or adversarial passes the review plan asks for | `code-review`, independent reviewers |
| 12 to 14 | Version, changelog, commits | [release-versioning-changelog.md](release-versioning-changelog.md), [commits-and-messages.md](commits-and-messages.md) |
| 14.5 | Fix the docs the change made wrong, before the push | [documentation-release.md](documentation-release.md) |
| 16 | Final verification of the frozen candidate | [verify-and-push.md](verify-and-push.md) |
| 17 | Push | [verify-and-push.md](verify-and-push.md) |
| 18 and 19 | Find or open the PR and write its body, or hand off without one | [pull-requests.md](pull-requests.md), [verify-and-push.md](verify-and-push.md) |
| 20 to 22 | Record the run and print one final status line | [verify-and-push.md](verify-and-push.md) |

Every run repeats steps 1 to 16. The version, push and PR steps check for their own earlier effect, so a second run never bumps twice, pushes twice or opens a second PR. They never skip a verification.

Routine work needs no yes. Committing your own uncommitted changes, a patch level version bump, the changelog entry, splitting commits, fixing what the review found. Anything in the stop list of the hub card still needs one.

### What blocks a step

Only a finding that would fail a test, break production, or lose data or secrets blocks. Everything else becomes a note in the PR body. An outside review that reports unverified or unavailable is listed as missing coverage, never as a pass. The full severity rules are in [../code-review/severity-and-reporting.md](../code-review/severity-and-reporting.md).

## Keep a ship log

Keep one private Markdown file outside the project tree for the run, and note its absolute path in your first message. A run that stops halfway can then resume from it, by you or by a fresh agent. Use these headings.

- Release. The old and new version, the bump level, the reviewed tree hash and how many attempts each step has used.
- Decisions. Each approval with the finding, the files and the exact action it allowed. Reuse an approval only for that same scope. A repair never widens it.
- Reviews. Each review pass, when it started, how it ended, its output and the fixes it queued.
- Checks. Each command with its label, result, counts, time, log path and the tree it ran on.
- Documentation. The docs audit, its attempts and what was accepted or blocked.
- Next steps. One ordered work list, with the current step marked.

A receipt is the saved proof of one check. The command, the result and the content it ran on. Later steps cite receipts instead of rerunning when the content has not changed.

### A fingerprint of the content

Commits do not identify what was tested, since uncommitted and untracked files count too. Take a tree hash of the whole working state, tracked and untracked but not ignored, without touching the real index.

```bash
wtree() {
  local idx; idx="$(git rev-parse --git-dir)/ship-tree-index"
  rm -f "$idx"
  GIT_INDEX_FILE="$idx" git add -A && GIT_INDEX_FILE="$idx" git write-tree
  rm -f "$idx"
}
wtree   # prints a tree hash; equal hashes mean equal content
```

On a clean tree it prints the same hash as `git rev-parse HEAD^{tree}`. Compare two saved hashes with `git diff <old-tree> <new-tree>`. Verified in Git Bash with Git 2.55.

### The work list and repairs

You own the order. Helpers and subagents return evidence, never permission to move on.

1. Start with the steps above in order, including 6.5, 11.5 and 14.5 when they apply. Advance only when the current step's gate is clear.
2. When a step needs a repair, expand the repair into its steps and insert them before the pending work. The interrupted step's result stays in the log.
3. Another repair inside a repair repeats rule 2 and keeps the pending work.

Example. A fix made during step 11 inserts 9, 10 and 11 again before 11.5. If a later step 9 fix touches what steps 6 to 8 checked, the list becomes 5, 6, 7, 8, 9, 10, 11, 11.5, then the release steps. Attempt counts carry across the whole run and never reset on a repair.

## Step 1. Preflight

### Find the base

The base is the branch this work will land on. Settle it before any diff, merge or PR. Take the first that answers.

1. The request or the plan names it.
2. GitHub. `gh pr view --json baseRefName -q .baseRefName` gives the base of an open PR for this branch. Without a PR, `gh repo view --json defaultBranchRef -q .defaultBranchRef.name` gives the default branch.
3. GitLab. `glab mr view -F json` and read `target_branch`, then `glab repo view -F json` and read `default_branch` (not verified here).
4. Plain git. `git symbolic-ref --short refs/remotes/origin/HEAD` prints `origin/main` or similar. Strip `origin/`. If origin's HEAD is not set, `git remote set-head origin -a` sets it.
5. `git rev-parse --verify origin/main`, then `origin/master`.
6. Fall back to `main` and say so.

Tell the host from `git remote get-url origin`. A URL with github.com is GitHub, one with gitlab is GitLab. Otherwise `gh auth status` succeeding means GitHub Enterprise, `glab auth status` means a self-hosted GitLab, and neither means plain git only. Print the base you chose. In every command below, `<base>` is that name and `origin/<base>` is its remote ref. More on choosing a base is in [branching-and-worktrees.md](branching-and-worktrees.md).

The `gh` commands in this file follow the gh 2.x flags. gh was not installed on the machine these files were checked on, so they were not run here.

### Check the branch

1. `git branch --show-current`. Save it as the branch name.
2. On the base or the default branch, do not ship from there. Create a feature branch named the way the repo names them and carry the work over. The hub card's rule wins over aborting, since a new branch is safe and reversible.
3. On a detached HEAD, note it and name a branch before the push.
4. An Apple app headed for TestFlight or the App Store takes a different path from the current branch. See [app-store-release.md](app-store-release.md). Read `Package.swift` and the entry point to tell an app from a library or a command line tool. If unclear and nobody can answer, treat it as a repository landing and say so.

### Read the tree

1. `git status --short`. Your own uncommitted changes for this task are part of the ship. Commit them in the commit step, without asking.
2. Changes you did not make, or that belong to another task, stay out. Leave them unstaged and name them in the report.
3. Untracked files that look like debug output, temp files or local settings stay out too.

### Fetch and size the change

```bash
git fetch origin <base>
git diff --stat origin/<base>...HEAD | tail -1
git rev-list --count origin/<base>..HEAD
```

If the fetch fails, stop and report the error. Shipping against a stale base proves nothing. Fix the access first.

Over about 200 changed lines with no plan review on record, suggest an engineering plan review before the next large change. See [../write-plan/review-eng-scope-challenge.md](../write-plan/review-eng-scope-challenge.md). A frontend diff (components, styles, templates, including Lit or htm templates in plain `.ts` or `.js`) with no design review on record gets a note that the review step will run only a light design check.

### Reuse a check only for the same change

An open PR may already carry a full verified ship, and the only new thing may be a merge of the base. Then the branch's own change is the same, and a full review is wasted. Prove it with a patch id of the branch's change against the merge base.

```bash
pid() { git diff "$(git merge-base origin/<base> HEAD)" HEAD | git patch-id --stable | cut -d' ' -f1; }
pid   # save it with the receipt of the verified run, compare it now
```

Verified in Git Bash. Merging an unrelated base commit leaves the patch id unchanged.

When the patch id matches the one recorded with the last verified ship, skip the review and docs audit. Still fix what the merge broke (the changelog order, size limits), commit, push, wait for CI on the new head and run the tests. Any failed check, a moved HEAD, or no recorded patch id means the full run from step 2.

### Earlier reviews

Earlier reviews show readiness. They never replace the review step.

- A diff review counts only if it ran on exactly the current content. Compare its recorded tree hash with `wtree`. A different hash, or no hash, means stale or unverified. Never count a review because HEAD matches or because few commits passed since.
- A plan review counts for 7 days. If it recorded a commit, report the drift with `git rev-list --count <commit>..HEAD`. A failed command means unknown, treated as stale.
- Show missing, stale, disabled and unavailable reviews as such. Never show them as clear. An older success never hides a newer failure.

## Step 2. Release pipeline for a new artifact

This step is for a new standalone thing users download or install, such as a command line binary, a package or a tool. A web service that already deploys is out of scope.

1. List files the branch adds, untracked included.

```bash
git diff origin/<base> --diff-filter=A --name-only
git ls-files --others --exclude-standard
```

2. Read each candidate. A new `package.json` or `Cargo.toml` alone is not a publishable artifact. Also check existing manifests for a newly declared binary (`bin` in `package.json`, `[[bin]]` in `Cargo.toml`) or a new package export. Look for an existing release workflow under `.github/workflows/` or the CI config.
3. Gate only when a new distributable has no pipeline. Users cannot download it after merge. The choices are to add the release workflow now, to record a follow-up for it, or to mark it as not needed (internal, web only, or covered by an existing deploy).
4. Adding one follows the repo's CI conventions. Ask for unknown targets, registries or access. Never invent credentials, and never publish a release during the ship. The new workflow goes through the tests and the review like any other change. See [ci-pipelines.md](ci-pipelines.md).

Headless default. Record the missing pipeline as a follow-up in the report and the PR body, and do not add a publish workflow unasked.

## Step 3. Merge the base before the tests

Tests and reviews must cover the code as it will land.

1. `git merge origin/<base>`. Report up to date when nothing came in. Use a rebase only where the repo does and only on a branch nobody else pulled. See [branching-and-worktrees.md](branching-and-worktrees.md).
2. Resolve simple mechanical conflicts yourself. A version file, a generated schema dump, the order of changelog entries. Keep both sides' entries.
3. A conflict in logic, or one you cannot explain from both sides, stops the run. Show the choices and wait for an answer before any edit. Headless, stop and report the files and both sides. Never pick a side to make the conflict go away.
4. After a resolution, commit the merge and run the preflight again.
5. If the merge changed a manifest or release config that step 2 looked at, repeat step 2 on the merged content.

A project may keep a ship policy, for example in its instruction file, that changes later steps (who bumps the version, review depth). Read it now. It binds the rest of the run.

## Steps that need a third-party site

Some ships need an action in a vendor dashboard. Registering an API key, creating an OAuth app, adding a webhook, verifying a domain. This grants no new authority.

1. Ask one explicit question before any browsing, naming the site and the action. Offer to drive the user's browser, to give manual steps, or to defer. The answer covers this task only.
2. Touch only the named site and actions. Passwords, new account credentials, payment, `CAPTCHA` and identity checks are done by the person. Wait until they say done. Never create Apple ID or App Store Connect credentials for them.
3. A captured secret never appears in chat, logs or shell history. Write it to a file the user approved with owner-only permissions (`chmod 600`), or to their secret store, and keep it out of version control. Dashboards often show masked placeholders, so test the key with one call that changes nothing before you claim it works.
4. If the person declines or no browser is usable, give manual steps and mark the step blocked on them.

See [../brainstorm/third-party-accounts.md](../brainstorm/third-party-accounts.md) for the same rules at planning time.

## Do not start what cannot finish

A ship has long steps, such as a full suite, paid evals or several review passes. Before each step, check that it fits what is left of any limit the owner set, in money, time or context. If it does not fit, do not start it.

- Stop at a clean boundary, after a step finished, never in the middle of one. Write the ship log first.
- To continue in a fresh context, hand the next range of steps to a new agent with a written brief. The base, the branch, the reviewed tree hash, the ship log path, the steps to run and the last step it may reach. It returns a short report, at most about 40 lines, and writes the details into the log.
- Reconcile from the log, never from the child's transcript. A child that ends refused or incomplete means regenerate the brief or stop. Keep the nesting shallow, three levels at most.
- Raising a limit is the owner's call. Report the stop, what is done and the exact resume point.

Background on budgets and handoffs is in [../handoff/context-budget.md](../handoff/context-budget.md) and [../split-work/spend-ceilings-and-audits.md](../split-work/spend-ceilings-and-audits.md).

## Headless defaults

State each chosen reading in the report.

- Base unclear. Use the detection order above and name the result.
- On the default branch. Create a feature branch.
- Changes that are not yours. Leave them out and list them.
- New artifact with no pipeline. Record a follow-up.
- A logic conflict in the merge. Stop and report.
- Pushing or opening a PR when the request did not ask. Stop at a clean, verified tree and say what is ready.

## Common mistakes

- Running the tests before merging the base, then landing code nobody tested.
- Trusting a review because HEAD did not move, while the working tree did.
- Treating a fetch failure as a warning.
- Committing someone else's work in progress with your own.
- Adding a publish workflow and publishing during the ship.

## Related

- [ship-tests.md](ship-tests.md) shares "ship flow". The next steps, running the suites on the merged code.
- [verify-and-push.md](verify-and-push.md) shares "push". The last steps of the same flow.
- [branching-and-worktrees.md](branching-and-worktrees.md) shares "base branch". Choosing the base and keeping the branch current.
- [pull-requests.md](pull-requests.md) shares "open a PR". The PR that the flow ends with.
- [../code-review/review-procedure.md](../code-review/review-procedure.md) shares "review". The review step inside the ship.
- [../split-work/ready-contract-and-merge-trains.md](../split-work/ready-contract-and-merge-trains.md) shares "land". Landing many lanes on one base.
- [../handoff/context-budget.md](../handoff/context-budget.md) shares "handoff". Stopping at a clean boundary when context runs short.
