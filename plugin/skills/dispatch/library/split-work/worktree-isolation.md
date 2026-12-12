# Worktree isolation

Give each editing agent its own working copy with git worktrees, detect isolation that already exists, keep the worktree folder out of commits, and start every copy from a clean, tested baseline.

Keywords: git worktree, worktree add, isolated workspace, parallel writers, branch per agent, check-ignore, gitignore, submodule, clean baseline, sandbox, git-common-dir, worktree remove, isolation, 워크트리, 격리 작업 공간, 병렬 편집, 브랜치 분리, 작업 공간, 깃 워크트리, 작업 충돌

## Why

Two agents writing in one working tree overwrite each other, see each other's half-finished files and break each other's test runs. A worktree is a second checkout of the same repository on its own branch, sharing one object store, so each writer gets its own files and its own branch at almost no disk cost. Read-only agents can share one tree freely.

Never start implementation on the main branch without the owner's explicit consent.

## Step 0, detect existing isolation

Check before creating anything. Harness-created worktrees and submodules both fool a quick look.

```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
BRANCH=$(git branch --show-current)
```

- `GIT_DIR` equal to `GIT_COMMON` means a normal checkout.
- Different values mean a linked worktree, or a submodule. Rule out the submodule with `git rev-parse --show-superproject-working-tree`. If it prints a path, you are in a submodule, so treat it as a normal checkout. If it prints nothing, you are in a linked worktree. Do not create another one. Go to setup.
- Report what you found. On a branch, say the path and the branch. On a detached head, say the path and that a branch must be created before finishing.

In a normal checkout, follow any stated preference about worktrees in the instruction files. With no stated preference and someone to ask, ask once whether they want an isolated worktree. Headless with no stated preference, create one for any parallel writer, since that is the only safe way to run two, and say so in the report. If the owner declines, work in place.

## Step 1, create the worktree

Prefer the host's own worktree tool if it has one, for example a tool, command or flag with worktree in its name, or an `isolation: worktree` setting on an agent definition. The host then owns placement, branching and cleanup. Creating one by hand when a native tool exists leaves state the host cannot see or clean up.

Fall back to git only when there is no native tool.

Pick the folder in this order. A folder named in the instruction files. An existing `.worktrees/` at the project root. An existing `worktrees/`. If both exist, `.worktrees/` wins. With none, default to `.worktrees/`.

Make sure the folder is ignored before creating anything inside it, or the whole tree gets committed.

```bash
git check-ignore -q .worktrees/ || echo "not ignored"
```

Test with the trailing slash. With the pattern `.worktrees/` in `.gitignore` and the folder not created yet, `git check-ignore -q .worktrees` without the slash exits 1 and reports it as not ignored, while `git check-ignore -q .worktrees/` exits 0. Checked with git 2.55 on Windows. If it really is not ignored, add it to `.gitignore` and commit that first.

```bash
git worktree add ".worktrees/$BRANCH_NAME" -b "$BRANCH_NAME"
cd ".worktrees/$BRANCH_NAME"
```

If creation fails with a permission error from a sandbox, say that the sandbox blocked it and work in the current folder instead, with the same setup and baseline steps. Then run parallel writers in sequence, since you no longer have separate trees.

## Step 2, set up the project

Install dependencies with the project's own package manager and lock file, for example `npm install` or `npm ci` where a `package.json` exists, `cargo build` for `Cargo.toml`, `pip install -r requirements.txt`, `poetry install` or `uv sync` per the project's Python tooling, and `go mod download` for `go.mod`. Skip this when there is nothing to install. Follow the project's own setup notes over this list.

## Step 3, prove a clean baseline

Run the test suite in the new worktree before any change.

- Green. Report the path, the test count and that it is ready.
- Red. Report the failures. With someone to ask, ask whether to go on or investigate. Headless, record the failing tests by name in the ledger as the baseline, so later failures can be told apart from these, and go on only if they are outside the work.

A dirty baseline makes every later failure ambiguous. That is why the baseline cannot wait.

Report shape.

```text
Worktree ready at <full path>
Tests passing (<N> tests, 0 failures)
Ready to implement <feature>
```

## Rules for agents in worktrees

- Name the exact working folder in every brief. An agent that guesses its folder may edit the main checkout.
- Keep git identity and config local to the repository, for example `git -C <repo> config user.name <name>`. Never change global git config from a subagent.
- Record the base commit before each writer starts, so its diff is exact.
- Do not put slash-command trigger words or hook keywords into a brief. They can switch modes or fire unrelated hooks inside the subagent.

## Many local workers

To run several workers on one machine with no hosted platform, give each its own worktree and its own process, with an explicit list of the tools and commands it may use. Remember that an allowed test runner executes the repository's code on your machine. Give every worker a spending cap and a wall-clock timeout, keep its state on disk so a crash can be resumed or stopped cleanly, and let none of them merge. Merges go through one coordinator. See [ready-contract-and-merge-trains.md](ready-contract-and-merge-trains.md).

## Cleanup

After the branch is merged or abandoned, remove the worktree with `git worktree remove <path>` and delete the branch if it is no longer needed. `git worktree list` shows what is left. Leave worktrees that belong to other plans or other people alone.

## Quick reference

| Situation | Action |
| --- | --- |
| Already in a linked worktree | skip creation |
| In a submodule | treat as a normal checkout |
| Native worktree tool available | use it |
| No native tool | git worktree fallback |
| `.worktrees/` and `worktrees/` both exist | use `.worktrees/` |
| Folder not ignored | add to `.gitignore`, commit, then create |
| Permission error on create | work in place, run writers in sequence |
| Baseline tests fail | report, record, and ask or decide |

## Related

- [when-to-split.md](when-to-split.md), parallel writers, since disjoint files are the precondition for parallel edits.
- [ledger-preflight-and-resume.md](ledger-preflight-and-resume.md), base commit, for recording where each writer started.
- [final-review-and-merge.md](final-review-and-merge.md), merge order, for bringing the worktrees back together.
- [../ship-it.md](../ship-it.md), branch, for finishing a branch once the work is done.
- [../verify-work.md](../verify-work.md), baseline tests, for reading the test run properly.
