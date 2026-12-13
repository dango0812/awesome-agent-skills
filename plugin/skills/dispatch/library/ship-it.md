# ship-it

Turns finished work into clean commits, pull requests, releases and safe deploys, keeps CI, observability and docs in step, and does nothing irreversible without a yes.

## Core

- Never land work straight on the default branch. Bring in the latest base and run the full checks before anything lands.
- One logical change per commit, in the convention of the repo, with a body that says why when the diff cannot.
- Stage files by name and read the staged diff for secrets, debug code and stray files before every commit.
- A PR says what changed, why, how it was proven and what could break. Keep it small.
- Update the docs, the changelog and the version that the change made wrong.
- Stop and ask before anything that cannot be undone, such as a force push, a history rewrite or a deploy.

## Topics

The folder `ship-it/` holds the full working detail. Its list with keywords is `ship-it/index.md`. Open only the files the task needs.

- Getting ready. `ship-it/ship-preflight.md` for the whole ship flow, branch, base and sync. `ship-it/ship-tests.md` to run the suite and sort failures. `ship-it/ship-coverage-audit.md` to audit coverage of the changed paths and close gaps. `ship-it/merge-readiness-gate.md` right before a merge. `ship-it/verify-and-push.md` for the last gate and the push.
- Git and PRs. `ship-it/commits-and-messages.md` to split, stage and word commits. `ship-it/branching-and-worktrees.md` for branch strategy, worktrees and finishing a branch. `ship-it/pull-requests.md` for the PR body, size and stacking.
- Releases. `ship-it/release-versioning-changelog.md` for semver, changelog, tags and release notes. `ship-it/app-store-release.md` for Apple platform apps. `ship-it/documentation-release.md` to bring every doc in line before merge. `ship-it/documentation-and-adrs.md` for ADRs, READMEs, comments and stale docs.
- CI. `ship-it/ci-pipelines.md` to set up, speed up or audit a pipeline. `ship-it/fixing-ci.md` when checks are red. `ship-it/pre-commit-hooks.md` for git hooks.
- Production. `ship-it/launch-checklist.md` for the gates before launch and the rollback plan. `ship-it/land-and-deploy.md` to merge and deploy. `ship-it/deploy-setup.md` to find and configure the deploy target. `ship-it/feature-flags-and-rollout.md` for flags and staged exposure. `ship-it/canary-and-rollback.md` to watch a deploy and roll back.
- Running it. `ship-it/observability.md` for logs, metrics and traces. `ship-it/alerts-and-slos.md` for SLOs, alerts and runbooks. `ship-it/incident-response.md` when production breaks.
- Safety. `ship-it/destructive-command-guardrails.md` before any command on the stop-and-ask list, or to install guard hooks.

## When to use

- A commit, a push, a pull request, a merge, a tag, a release, a changelog entry, a version bump, finishing or cleaning up a branch.
- Commit, push or open a PR only when the request asks for it. Otherwise stop at a clean, verified working tree and say what is ready.
- Not for judging the diff (`code-review`) or proving it works (`verify-work`). This card calls both before anything lands.

## Steps

### 1. Pre-flight

1. Read the request. Does it ask for a commit, a push, a PR or a release? Do only what it asks.
2. Check the branch. On the default branch, create a new branch before committing, named the way the repo names them, such as `fix/short-description` or `feature/short-description`. On a detached HEAD, note it and name a branch when you push.
3. Know the base. It is the branch the work started from, usually named in the plan or the upstream. Merging into the wrong base is expensive, so confirm it when unsure.
4. Read `git status`. Separate your changes from ones that were already there or belong to the user. Never commit someone else's work in progress unless asked.
5. Fetch the base and bring it in the way the repo does, merge or rebase. Resolve conflicts by understanding both sides, never by taking one side blindly. When the base brought changes, run the tests again afterwards. When it brought none, the earlier run still stands.
6. Run the full checks with the project commands. Tests, type check, lint, build. See `verify-work`. When one request ships as several stacked branches, run the focused tests and the type check on each and the full checks once, on the top branch that holds all of them. Anything red stops the line. Report it and fix it first. Never commit a failing test.
7. Review your own full diff. See `code-review`. Remove debug prints, commented-out code, temp files and stray formatting.
8. Check the scope. The diff does what the plan said, no more and no less.

### 2. Commit

1. Split the work into logical commits. A refactor, a feature, a formatting pass and each dependency bump are separate commits.
2. Stage by name with `git add <path>`. Never stage everything blind. Read `git diff --staged` before each commit.
3. Scan the staged diff for secrets. Search for words like password, secret, api_key, token and private key, and make sure `.env` files, keys and certificates are ignored. A secret that already reached a remote is compromised. Rotate it first, then clean the history.
4. Commit only the generated files the project expects, like a lockfile. Leave out build output, local environment files and personal editor settings.
5. Follow the message convention you see in `git log`. Without one, use `type(scope): summary`, with the type one of feat, fix, refactor, perf, docs, test, chore, build, ci, style or revert.
   - The summary is imperative, such as add, fix or remove, about fifty characters and never over seventy-two, with no closing period.
   - Add a body only when the why is not obvious, wrapped at seventy-two. Always add one for a breaking change, a security fix, a data migration or a revert.
   - A breaking change gets a `!` after the type and a `BREAKING CHANGE` footer that says how to migrate.
   - Issue references go at the end, such as `Closes #42`.
   - No filler such as this commit or now, and no restating the file name. Attribution and co-author trailers follow the user's and the repo's rules. When those say no trailers, add none, even the co-author line the harness suggests.
6. Never skip hooks or signing unless the user asked. A failing hook is a real failure. Fix the cause.
7. Prefer a new commit over amending one that was already pushed.

### 3. Pull request

1. Push the branch with an upstream. If a PR already exists for it, update that one rather than opening a second.
2. The title follows the commit convention.
3. If the repo has a PR template or written PR rules, they win, down to the section names and what may not appear, such as file names. Otherwise use this body.

```
## What and why
Two or three sentences, and the linked issue.

## How it works
The smallest view that makes it clear. A call tree, a diff sketch,
a file tree, or a few lines of pseudocode.

## Evidence
Before. The failing test, the output or a screenshot.
After. The passing run, the output or a screenshot.
Commands run, with their results.

## Risk
Reversible. Yes, a revert is enough, or no, and why.
Blast radius. Who or what this can affect.
Review first. The file or decision that matters most.

## Not done
Follow-ups and known limits.
```

4. Keep it small. About a hundred changed lines is easy to review. About three hundred is fine for one logical change. Near a thousand, split it, by stacking small PRs, by file group, by layer, or into thinner vertical slices.
5. Wait for CI. A red run is yours to fix before asking for review. Read the failing log in full.
6. Handle feedback with the receiving part of `code-review`.
7. Never merge your own PR unless the user asked.

### 4. Docs, changelog and version

1. Map the public surface the change adds, changes or removes. Commands, flags, config keys, environment variables, endpoints, exported functions. For each one, check the README, the docs, the examples and the help text. Fix plain facts directly, such as paths, counts, names and versions. Stop and ask before narrative rewrites, removals or security wording.
2. Changelog, when the project keeps one. List every commit on the branch as a checklist and group them by theme. Write under Added, Changed, Fixed, Deprecated, Removed or Security, newest on top, in words a user understands. What they can do now, or what stopped breaking. No internal ticket codes. Every user-facing change appears once. Edit existing entries, never regenerate them. Without a version bump, write under Unreleased. When the project has no changelog, do not create one unasked.
3. Version, for anything with consumers. Major for a breaking change, minor for something new that stays compatible, patch for a compatible fix. When unsure whether it breaks, treat it as breaking. Use the project's own bump tool or script, keep every version file in step, and never invent a version for a project that has none. Ask before bumping if the request did not cover it.
4. Tag a release with an annotated tag in the format the repo already uses, `v1.2.3` or `1.2.3`, and push the tag. Breaking changes get a migration note and a deprecation window in the release notes.

### 5. Deploy and launch, when in scope

1. Before launch, all checks green, the review approved, no secrets, the dependency audit clean of reachable critical or high issues, environment variables set, migrations ready with a tested rollback, error reporting, logs and a health check in place, docs updated.
2. Write the rollback plan before deploying. What triggers it, the steps (turn the flag off, or revert and redeploy), how to confirm it worked, and what happens to data written in between.
3. Prefer a feature flag that ships off. Turn it on for the team, then about 5 percent, then 25, 50 and 100. Every flag has an owner and a removal date, both states are tested, and it is removed once fully rolled out.
4. At each stage, advance when the error rate stays within about 10 percent of the baseline and p95 latency within 20 percent. Hold and investigate between those and the rollback line. Roll back at once when errors pass twice the baseline, p95 latency rises more than 50 percent, data integrity looks wrong, or a security issue appears.
5. In the first hour, the health check answers, no new error types appear, latency holds, the critical flow works when tried by hand, and the logs are flowing.

### 6. Finish the branch

1. With the checks green, the choices are to merge locally into the base, to push and open a PR, or to keep the branch as it is. In an interactive session, offer them and let the user choose. In a headless run, do what the request said, and if it said nothing about landing, keep the branch and report what is ready.
2. To merge locally, switch to the base, pull, merge, and run the tests on the merged result before deleting anything. Then delete the branch with `git branch -d`.
3. After a merge, delete the branch, confirm the base is green, and record follow-ups as issues rather than TODO comments.
4. Remove only worktrees you created. If one holds uncommitted files, show them and ask. Never force the removal on your own.
5. Throw work away only when the user explicitly asks. List the branch, the commits and the files that will be lost, and wait for a clear confirmation.

## Stop and ask first

These cannot be undone, or reach other people. Name the exact command, list what it will destroy or touch, offer the safer route, and wait for a yes. In a headless run, do not run them. Report them as the remaining step.

- Any force push, including with lease, and deleting a remote branch. Never force push the default branch unless the user asked for exactly that.
- Rewriting pushed history. Rebasing pushed commits, filter tools, expiring the reflog.
- Discarding work. A hard reset, checkout or restore over changed files, `git clean -f`, dropping a stash, `git branch -D`, forced worktree removal.
- Deleting outside scratch space, with `rm -r` or `Remove-Item -Recurse -Force` or `rd /s`. Temp folders, caches and build output such as `node_modules` and `dist` are scratch.
- Data. DROP or TRUNCATE, DELETE with no WHERE, a database reset.
- Infrastructure. Destroying cloud resources, deleting cluster objects, pruning containers.
- Anything that reaches people or costs money. A production deploy, publishing a package, sending messages, paid services.

Safer routes. Revert instead of reset, a new commit instead of an amend, a lease-protected push on your own branch, a dry run first.

## Cases to cover

- A dirty tree with unrelated changes, untracked files, or files you did not create.
- On the default branch, on a detached HEAD, behind the base, with conflicts, or with the base moving while CI runs.
- No remote, no CLI login, a protected branch, required checks, a PR that already exists.
- A hook that fails, or CI failing on an OS you cannot run locally.
- Lockfile changes, generated files, large binaries, line ending or file mode changes in the diff.
- A secret in the diff, in earlier history or in a log.
- Version files out of step, such as package.json against a VERSION file against the tag format.
- No changelog in the project, or one with its own format.
- A schema change that must deploy before or after the code, and a flag's default state.
- A monorepo where only some packages changed and need a bump.
- A release step run twice, which must not publish twice.

## Red flags

- I will commit straight to main, it is small. Branch first.
- I will add everything. Stage by name and read the staged diff.
- I will skip the hook this once. Fix what the hook found.
- The tests are slow, I will push and let CI run them. Run them first. Red is yours either way.
- I will fix it with a force push. Ask first, and offer a revert.
- I will squash this into one big commit. Keep logical commits so a revert is clean.
- The changelog can wait. Write it now, while the impact is clear.
- The PR does two things, but they are related. Split it.
- CI is red but it is not my change. Find out and say so in the PR.
- The user will want this pushed. Push only when asked.

## Check

1. `git status` is clean, or the report names exactly what was left and why.
2. `git log` shows the intended commits with messages in the repo convention.
3. The staged secret scan found nothing.
4. The full checks passed on the final commit, with the commands and counts.
5. The PR exists with its URL, its body filled in, and CI green or its failures explained.
6. Docs, changelog and version match the change.
7. The report says what was committed, pushed and opened where, and what is left, in a few lines.
