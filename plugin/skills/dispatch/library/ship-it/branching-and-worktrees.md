# Branching, worktrees and finishing a branch

How to pick a branching strategy, name and start a branch from the right base, keep it current, run several branches at once with worktrees, and finish a branch by merging, opening a PR, keeping it or, only on request, discarding it.

Keywords: branch, branching strategy, trunk based development, feature branch, release branch, hotfix, gitflow, branch naming, base branch, default branch, rebase, merge, worktree, git worktree, finish branch, cleanup, delete branch, stale branches, detached head, 브랜치, 브랜치 전략, 트렁크 기반 개발, 기능 브랜치, 릴리스 브랜치, 워크트리, 브랜치 정리, 브랜치 마무리

## When to open this

- Before the first commit of new work, or when you find yourself on the default branch with changes.
- Choosing or explaining a branching model, or setting up release branches.
- Running parallel work in several checkouts.
- The work is done and the branch needs to land, wait, or go away.

Creating a worktree for a parallel agent, with the isolation checks and the clean baseline, is in [../split-work/worktree-isolation.md](../split-work/worktree-isolation.md). This file covers the rest of the worktree life and the branch around it.

## Branching strategies

### Trunk based, the default

Keep the default branch (`main`) deployable at all times. Do the work on short-lived branches that merge back within one to three days. Teams that integrate this often tend to deliver faster with fewer failures, which the DORA research has reported for years.

```text
main  o---o---o---o---o---o---o---o   always deployable
           \     /   \     /
            o---o     o---o           short-lived branches, 1 to 3 days
```

- Every day a branch lives it drifts further from `main` and its merge gets harder.
- Incomplete work ships behind a feature flag that is off, instead of waiting weeks on a branch. See [feature-flags-and-rollout.md](feature-flags-and-rollout.md).
- Delete the branch after it merges.

### Release branches

Acceptable when a release must stabilize while `main` moves on, for example a mobile app in store review, a library that supports an older major, or an on-premises product with customers on several versions.

1. Cut the branch from the release tag or the commit you will ship. `git switch -c release/1.4 v1.4.0`.
2. Only fixes go on it. Fix on `main` first, then bring the fix across with `git cherry-pick -x <sha>`. The `-x` adds a "cherry picked from commit" line, so anyone can trace it back.
3. When a fix only makes sense on the release branch, commit it there and decide on purpose whether `main` needs its own version of it.
4. Tag patch releases from the release branch (`v1.4.1`, `v1.4.2`). See [release-versioning-changelog.md](release-versioning-changelog.md).
5. Retire the branch when its version leaves support. Say so in the release notes.

### Hotfix

On trunk based work, a hotfix is just a very short branch from `main` with the fix and its regression test, reviewed and merged first. When production runs an older tag, branch from that tag, fix, tag a patch release, and bring the same fix to `main` so it cannot come back in the next release.

### Gitflow and other long-lived models

Some teams keep `develop`, `release/*` and `hotfix/*` branches. Follow the model the repo already uses. The commit discipline carries over unchanged, atomic commits, small changes and clear messages, and matters more than which model you pick. Do not introduce a new model unasked.

## Branch names

Follow the pattern in `git branch -r`. Without one, use a type prefix and a short description.

```text
feature/task-creation
fix/duplicate-tasks
chore/update-deps
refactor/auth-module
release/1.4
```

Lower case, hyphens, no spaces, no issue titles pasted whole. Add the issue number when the repo does, such as `fix/412-duplicate-tasks`.

## Starting a branch

1. Find the default branch.

```bash
git symbolic-ref --short refs/remotes/origin/HEAD    # prints origin/main
git ls-remote --symref origin HEAD                   # asks the remote directly
```

   If the first fails, run `git remote set-head origin --auto` once and try again.
2. Branch from the latest base, not from a stale local copy.

```bash
git fetch origin
git switch -c fix/short-description origin/main
```

3. Already on the default branch with uncommitted work? `git switch -c <new-branch>` carries the uncommitted changes onto the new branch, and the default branch stays untouched. Checked with git 2.55.
4. On a detached head, note it. Either create a branch now with `git switch -c <name>`, or name one when you push (`git push origin HEAD:refs/heads/<name>`).

Never start implementation on the default branch without the owner's explicit consent.

## Knowing the base

The base is the branch the work started from, not always `main`. Merging into the wrong base is expensive to undo, so settle it before you merge or open a PR.

Look in this order. The plan or the request. The branch's upstream, `git rev-parse --abbrev-ref @{upstream}`. The open PR, `gh pr view --json baseRefName -q .baseRefName`. The default branch. With someone to ask and any doubt, ask "This branch split from `<guess>`, is that right?". Headless, use the first source that answers and state it in the report.

## Keeping the branch current

1. `git fetch origin`.
2. Check how far behind you are, `git log --oneline HEAD..origin/main`.
3. Bring the base in the way the repo does. A merge (`git merge origin/main`) is always safe. A rebase (`git rebase origin/main`) gives a straight history but rewrites your commits, so use it only on a branch nobody else has pulled, and only before you push or with the owner's yes for a pushed branch. When unsure, merge.
4. Resolve conflicts by understanding both sides. Never take one side wholesale to make the conflict go away. Search for leftover markers before you commit. `git diff --check` (unstaged) and `git diff --cached --check` (staged) name each leftover conflict marker and exit nonzero, as does `git grep -n '^<<<<<<< '`.
5. Run the tests again on the result. A clean merge can still break behavior.

## Worktrees

A worktree is a second checkout of the same repository on its own branch. It shares the object store, so it costs little disk, and two pieces of work never trample each other's files. Creation, the ignore check, project setup and the baseline test run are in [../split-work/worktree-isolation.md](../split-work/worktree-isolation.md). Prefer the host's own worktree tool when it has one.

Command reference. All of these were run with git 2.55 on Windows.

| Need | Command |
|---|---|
| New branch in a new worktree | `git worktree add -b feature/x ../project-x` or `git worktree add ../project-x -b feature/x` |
| Existing branch | `git worktree add ../project-x feature/x` (path first) |
| Look at another revision read-only | `git worktree add --detach <temp-dir> <sha>` |
| List them | `git worktree list`, or `--porcelain` for scripts |
| The main checkout's path | first `worktree` line of `git worktree list --porcelain` |
| Keep one from being pruned or removed | `git worktree lock --reason "<why>" <path>`, later `git worktree unlock <path>` |
| Move one | `git worktree move <old> <new>` |
| Fix links after a folder was moved by hand | `git worktree repair <new-path>` |
| Forget worktrees whose folder is gone | `git worktree prune` (add `-v` to see what it drops) |
| Remove one | `git worktree remove <path>` |

Rules worth knowing.

- A branch can be checked out in only one worktree at a time. Trying a second time fails with "is already used by worktree at". `git branch` marks such branches with `+`.
- You cannot delete a branch that a worktree has checked out. Remove the worktree first.
- `git worktree remove` refuses when the worktree holds modified or untracked files. That refusal protects files that exist nowhere else. See the cleanup steps below.
- A locked worktree refuses removal until it is unlocked.
- Run `remove` from outside the worktree, normally from the main checkout.
- A folder moved without `git worktree move` shows as `prunable` in the list. Run `repair` with the new path rather than letting `prune` drop it.

### Worktrees on Windows

These differ from macOS and Linux. Each was seen in practice on Windows 11 with git 2.55 unless marked.

- Removing a worktree while a shell, editor or dev server has it as its current folder deletes the files and the registration but leaves an empty folder behind, with "Permission denied". Change to the main checkout first, then delete the empty folder.
- A file held open by another program (an editor, a running `node` process, an indexer or antivirus) makes `git worktree remove` fail with "contains modified or untracked files", even though `git status` in that worktree is clean. Close the program and retry. Do not reach for `--force`.
- Paths longer than 260 characters can fail inside deep worktrees, especially with `node_modules`. `git config core.longpaths true` in the repository lets git handle them. Windows itself may also need long paths enabled (not verified here).
- `git rev-parse` prints `C:/...` paths while Git Bash's `pwd` prints `/c/...`. Compare paths from the same source. `git rev-parse --path-format=absolute --git-dir --git-common-dir` gives both in one form.
- Symlinks in the repository check out as plain files unless `core.symlinks` is on and the account may create symlinks (Developer Mode or admin rights). A worktree inherits the same behavior (not verified here).
- PowerShell and Git Bash quote differently. The `$(...)` snippets here are for Git Bash. In PowerShell, assign with `$x = git rev-parse ...` instead.

## Finishing a branch

Run this when the implementation is done.

### 1. Verify the tests

Run the project's full suite on the tree you are about to integrate, such as `npm test`, `cargo test`, `pytest` or `go test ./...`. A green run earlier in the session only proves the tree it ran on. If anything fails, report the failures and stop. The options below come after a green suite.

### 2. Detect where you are

Capture these now, from inside the working copy, because the next steps change folder.

```bash
GIT_DIR=$(git rev-parse --path-format=absolute --git-dir)
GIT_COMMON=$(git rev-parse --path-format=absolute --git-common-dir)
WORKTREE_PATH=$(git rev-parse --show-toplevel)
BRANCH=$(git branch --show-current)      # empty on a detached head
```

| State | Options | Cleanup |
|---|---|---|
| `GIT_DIR` equals `GIT_COMMON`, a normal checkout | the three below | no worktree to remove |
| Different, on a named branch, a linked worktree | the three below | depends on who created it |
| Different, detached head | two, no local merge | the host manages it, leave it |

A submodule also shows different values. `git rev-parse --show-superproject-working-tree` prints a path inside a submodule, so treat that case as a normal checkout.

### 3. Settle the base

See "Knowing the base" above.

### 4. Choose the landing

Named branch, three options.

```text
Implementation complete. What would you like to do?

1. Merge back to <base> locally
2. Push and create a pull request
3. Keep the branch as it is (I'll handle it later)
```

Detached head, two options.

```text
Implementation complete. You're on a detached HEAD.

1. Push as a new branch and create a pull request
2. Keep as it is
```

With someone to ask, present exactly these and wait. The integration decision belongs to the owner. Discarding is never on the menu. It happens only when the owner asks for it in so many words.

Headless, do what the request said. If it said nothing about landing, keep the branch, which is option 3, and report what is ready.

### 5. Carry out the choice

**Merge locally.**

```bash
MAIN_ROOT=$(git worktree list --porcelain | sed -n '1s/^worktree //p')
cd "$MAIN_ROOT"
git switch <base>
git pull
git merge <branch>
<run the full test suite again>
```

If the merged result fails, stop. Leave the branch and the worktree in place and investigate. Nothing was pushed, so the merge is local and recoverable. A merged-result failure is never waved off as flaky without the rerun rule in [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md). Once the merged result is green, clean up the worktree (step 6), then `git branch -d <branch>`. Pushing the base is a separate step that needs its own yes.

**Push and open a PR.**

```bash
git push -u origin <branch>
# from a detached head, name the branch on the remote
git push origin HEAD:refs/heads/<new-branch>
```

Then open the PR against the base, see [pull-requests.md](pull-requests.md), and report its URL. Keep the worktree. Review feedback gets fixed there.

**Keep as it is.** Report "Keeping branch `<name>`. Worktree kept at `<path>`." and stop.

**Discard, only on an explicit request.** List what will be lost and wait for a clear confirmation. With a person present, ask them to type the word `discard`. A casual "yeah, get rid of it" is not enough.

```text
This will permanently delete:
- Branch <name>
- Commits: <list from git log --oneline <base>..<name>>
- Worktree at <path>

Type 'discard' to confirm.
```

After confirmation, go to the main checkout, clean up the worktree (step 6), then `git branch -D <branch>`. Headless, never discard. Report it as a step for a person.

### 6. Clean up the worktree

Runs after a local merge and after a confirmed discard. A PR or a kept branch keeps its worktree.

1. Work from the main checkout, never from inside the worktree you are removing.
2. Normal checkout, nothing to do.
3. Remove only worktrees you created, for example those under `.worktrees/` or `worktrees/` that this task made. A worktree the host or another person created belongs to them. Leave it, and use the host's exit tool if it has one.
4. Remove it.

```bash
git worktree remove "$WORKTREE_PATH"
git worktree prune
```

5. If removal is refused because of modified or untracked files, those files exist nowhere else. Never add `--force` on your own. Show what is there and ask.

```bash
git -C "$WORKTREE_PATH" status --porcelain -uall
```

```text
Worktree removal refused. These files were never committed:
<file list>

1. Commit them to <branch> first
2. Move them into <main checkout>
3. Delete them (cannot be undone)
```

   Headless, leave the worktree and list the files in the report. On Windows, first rule out an open file handle, see above.

### Quick reference

| Option | Merge | Push | Keep worktree | Delete branch |
|---|---|---|---|---|
| Merge locally | yes | no | no | yes, `-d` |
| Push and PR | no | yes | yes | no |
| Keep as it is | no | no | yes | no |
| Discard, explicit request only | no | no | no | yes, `-D` after confirmation |

## Cleaning up old branches

- Merged into the base: `git branch --merged main` lists them. `git branch -d <name>` deletes a branch only when it is merged, so it is the safe default.
- Remote branch already deleted: after `git fetch --prune`, `git branch -vv` shows `[origin/<name>: gone]`. A script can use `git for-each-ref --format='%(refname:short) %(upstream:track)' refs/heads`.
- Squash merged or rebase merged: git does not see the branch as merged, so `-d` refuses with "not fully merged". For a single-commit branch, `git cherry <base> <branch>` prints `-` when an equivalent patch is already in the base. Otherwise confirm the PR merged (`gh pr view <branch> --json state,mergedAt`, not verified here since gh was not available when this was written). Deleting it then needs `-D`, which discards commits if you are wrong, so ask first.
- Never delete branches you did not create, and never delete remote branches without a yes. See [destructive-command-guardrails.md](destructive-command-guardrails.md).

## Headless defaults

| Question | Default |
|---|---|
| Strategy | Whatever the repo shows, else trunk based with short-lived branches |
| Branch name | `type/short-description` |
| Base | Plan, then upstream, then open PR, then default branch |
| Merge or rebase to catch up | Merge |
| Worktree for this task | Follow stated preference, else only for parallel writers |
| Landing choice with no instruction | Keep the branch and report |
| Worktree removal refused | Leave it and list the files |

State the chosen reading of each in the report.

## Excuses to refuse

| Excuse | Reality |
|---|---|
| "It is small, I'll commit straight to main" | Branch first. Small changes break things too |
| "Tests passed earlier" | Run them on the tree you are about to integrate |
| "They obviously want it merged" | Integration is the owner's call. Present the options or keep the branch |
| "The base is obviously main" | Check the plan, the upstream and the PR. Wrong base is costly |
| "The PR is up, the worktree is clutter now" | Feedback gets fixed there. It stays until the work lands |
| "That other worktree looks stale" | Remove only the worktrees you created |
| "Removal refused, `--force` finishes the job" | The refusal means files exist only there. Ask |
| "Push rejected, a force push fixes it" | The remote moved. Fetch and look. Force only on an explicit request |

## Related

- [../split-work/worktree-isolation.md](../split-work/worktree-isolation.md) shares "worktree". Creating isolated worktrees for parallel agents.
- [../split-work/final-review-and-merge.md](../split-work/final-review-and-merge.md) shares "merge order". Bringing many units back together.
- [commits-and-messages.md](commits-and-messages.md) shares "commit". What goes on the branch.
- [pull-requests.md](pull-requests.md) shares "stacked branches". Opening the PR and stacking branches.
- [release-versioning-changelog.md](release-versioning-changelog.md) shares "release branch". Tags and patch releases from a release branch.
- [destructive-command-guardrails.md](destructive-command-guardrails.md) shares "branch -D". Which branch and worktree commands need a yes.
- [feature-flags-and-rollout.md](feature-flags-and-rollout.md) shares "trunk based development". Shipping unfinished work behind a flag instead of a long branch.
- [ship-preflight.md](ship-preflight.md) shares "base branch". The checks before anything lands.
