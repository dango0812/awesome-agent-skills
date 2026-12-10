# Implementing from a spec

How to build a whole spec and its tickets on one integration branch with fresh subagents working the frontier, and how to hand a filed spec to an agent safely.

Keywords: implement spec, integration branch, task graph, frontier, implementer subagent, merger, worktree, context pointers, exploration notes, spawn agent from spec, coordinator contract, behavior changes, spend cap, draft pull request, 스펙 구현, 통합 브랜치, 작업 그래프, 서브에이전트 구현, 워크트리, 병렬 구현, 동작 변경 공지

## The goal

The whole spec implemented on a single integration branch, with every ticket resolved the way the tracker closes work. The tickets are not a list of steps. They form a task graph with blocking links, so at any moment there is a frontier of tickets ready to take. See `tickets-and-vertical-slices.md`.

## Roles

- You coordinate. All hands-on work, debugging included, goes to subagents, each started with a fresh context.
- Keep messages to and from subagents sparse. Communicate through context pointers, the path of the spec, the ticket, the research notes, earlier commits. Never paste what a pointer already reaches.
- Run builder subagents in the background where possible, so several frontier tickets move at once.

| Subagent | Job |
| --- | --- |
| Explorer, optional | Reads the code and outside docs the tickets need and saves Markdown notes in a folder outside the repo that every later subagent can read, so builders build instead of explore |
| Builder, one per ticket | Builds one ticket in its own worktree and branch |
| Merger | Merges a finished builder branch into the integration branch |
| Fixer, one at the end | Fixes everything the final review raised, in one fresh context |

## Steps

1. Read the spec and every ticket, and draw the task graph.
2. Optionally run the explorer, so notes exist before builders start.
3. Create the integration branch from the up-to-date base. If the tracker closes work through pull requests, or the owner asked for one, open a draft pull request after the first merge, marked as closing the spec and the tickets. A branch with no commits ahead of the base cannot open one.
4. For each frontier ticket, start a fresh builder in its own worktree on its own branch. Each builder
   - checks that its worktree is based on the integration branch, and resets onto it if not,
   - builds the ticket test first, see `test-first`,
   - merges the current tip of the integration branch into its own branch before reporting done, so conflicts are found by the builder, not the merger.
5. When a builder finishes, a merger merges its branch into the integration branch. Read the diff and run the tests yourself, since a builder saying it is done is a claim. See `split-work`.
6. If the merge changes the frontier, start builders for the newly unblocked tickets right away.
7. When every ticket is merged, run a code review of the whole integration branch. Hand every finding to a single fresh fixer. See `code-review`.
8. If a draft pull request exists, rewrite its body while keeping the closing references, add the review's report as a comment, and mark it ready for review. Otherwise close each ticket the way the tracker closes work, and report the integration branch.
9. Remove every builder worktree, `git worktree remove <path>`, and delete the merged builder branches.

Two builders that touch the same shared file, such as a registry or a type, need a blocking link or names fixed in advance in both tickets. Otherwise the merges collide.

## Handing a filed spec to an agent

Sometimes the spec is filed and a new agent session should start building it right away. Decide and announce the path first.

- If the owner asked only to file it, or the session is in planning mode, file only. Load the spec into the current plan so the work is on record.
- If the owner asked to run it, or the session is in execution mode with no instruction, file and start the agent. Say which path you took before doing it, so the person can interrupt. If neither mode can be read, treat it as execution mode and say you assumed that.

Then start it safely.

1. Dirty worktree check. Run `git status --porcelain`. If anything is uncommitted, offer three choices. Continue, and the agent works from the last commit without those changes. Stash and restore, with `git stash push -u -m "spec-run-<id>"`, which includes untracked files but not ignored ones, because ignored files such as build output and local env caches are meant to stay put. Or cancel, leaving the issue filed and the archive written.
2. Check again right before touching worktrees. Rerun `git status --porcelain` after the person answers. If the state changed, ask again. Never rely on an earlier reading.
3. Pin the commit with `git rev-parse HEAD` after the final check, and build from that commit, not from whatever HEAD is later.
4. Use a unique branch and path, for example with the process id as a suffix, so two runs never collide. `git worktree add -b spec/<slug>-<id> ../worktrees/<slug>-<id> <pinned-sha>`.
5. Ask one last time. Start the agent now? This is the last chance to revise the spec. Headless, skip this question only if the owner asked for the run.
6. If creating the worktree fails, say so and that the agent would see the in-progress changes if started in the current folder, and let the person cancel before falling back.
7. Start the agent in the worktree with the spec and the working contract below as its input. Record in the spec archive the worktree path, the branch and that it was executed. Print how to follow the run.
8. Never restore a stash automatically. The agent may run for hours. Tell the person the stash name and how to restore it later. Run `git stash list`, find the entry with that message, then `git stash apply stash@{N}` with its number, after checking that their worktree is clean. Do not drop the stash. It belongs to them. The shortcut `stash^{/message}` only searches the newest stash, so it fails once another stash has been pushed on top.

## The working contract every builder inherits

Give every builder, lane or spawned agent these rules word for word, so all of them work to the same bar.

- Merging. A builder never merges its own work, never rebases another builder's branch and never force-pushes. Work merges only when the required checks are green on the exact commit, no other open branch plans to change the same files, the pull request carries the checks' receipt, and the coordinator says merge.
- Behavior changes. Every user-visible behavior change outside the plan's own items is listed in the pull request body under a heading such as Behavior changes, with the file, the old behavior and the new one, before review starts. An unlisted change found in review is critical, whatever its size.
- Spend caps. Each builder runs under the budget the coordinator names. One that reaches it stops as incomplete, with the reason, and reports what it spent, what is reserved and what is unknown. Paid evaluations are never rerun just to change a verdict. A rerun needs a named fix. Spend that cannot be measured is reported as unknown, never as zero.
- Before done. Push a work-in-progress commit to the branch after each step, and check the pushed commit. Done means the project's full pre-merge checks pass on it.
- Report format. Identifiers first, in this order. The pull request link, or no pull request with the branch and commit. The result line. The check summary, passed, failed and skipped. Behavior changes, or none. Spend. Then what could not be verified. Use full ids, never short codes. Prose after the identifiers may be cut, the identifiers may not.
- Test and threshold changes. Any change to a test, validator, CI step, timeout, tolerance, threshold, snapshot or suppression comment goes first in the report, with its reason.

## Cases to cover

- A builder's branch no longer merges cleanly. The builder merges the integration tip and resolves it, not the merger.
- A ticket fails twice. Stop starting new work that depends on it, and report what can ship without it.
- A builder changed behavior outside its ticket. It must be in the behavior changes list, or it goes back.
- The final review finds a problem spanning several tickets. The single fixer handles it with a test that fails first.
- No subagent tool exists. Run the tickets yourself in frontier order and follow `executing-a-plan.md`.
- A builder's worktree was based on a stale branch. It resets onto the integration branch before starting.

## Related

- [tickets-and-vertical-slices.md](tickets-and-vertical-slices.md), frontier, how the tickets and their blocking links were made.
- [executing-a-plan.md](executing-a-plan.md), execution, the single-agent way to run the same work.
- [spec-quality-gate.md](spec-quality-gate.md), filing, the checks before a spec is published and handed off.
- [research-before-planning.md](research-before-planning.md), exploration notes, the notes builders read instead of exploring.
- [../split-work.md](../split-work.md), subagents, briefing and checking parallel builders.
- [../ship-it.md](../ship-it.md), draft pull request, how the integration branch lands.
- [../code-review.md](../code-review.md), final review, reviewing the whole integration branch.
- [../split-work/worktree-isolation.md](../split-work/worktree-isolation.md), worktree, one working copy per builder.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md), context pointers, what goes into a builder's brief.
- [../split-work/ready-contract-and-merge-trains.md](../split-work/ready-contract-and-merge-trains.md), coordinator contract, the ready signal and landing many branches.
- [../split-work/spend-ceilings-and-audits.md](../split-work/spend-ceilings-and-audits.md), spend cap, keeping the cost of many agents capped.
