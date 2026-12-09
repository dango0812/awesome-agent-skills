# Ready signals and merge trains

How a lane hands finished work to the coordinator with a ready signal the coordinator can check field by field, and how the coordinator lands many changes on one base with one expensive gate per batch and no red base.

Keywords: ready signal, ready contract, merge train, merge queue, batch merge, gate, full gate, slot, version stamp, frozen head, head sha, bisect, prefix, backstop, freeze, red base, match head commit, waves, 머지 트레인, 머지 큐, 배치 병합, 레디 신호, 버전 스탬프, 빨간 빌드, 이분 탐색

## Why a ready signal

A green check list, a passing pull request page, "looks good" in chat and a cheap test pass are not ready. Only a ready signal puts a change into a train, and the coordinator checks every field before the change goes near one. A missing or wrong field sends the lane back, never into the train.

## Fields of a ready signal

| Field | Must read | Refuse when |
| --- | --- | --- |
| Pin | the change number and the full 40-character head commit | a short id, a fork head, a head pushed after the signal |
| Version | unstamped before the slot call, the allocated version after | a version the lane picked before its slot was called |
| Base | the agreed base branch | any other target |
| Checks | every required check green at the pin, with counts, passed, failed 0, pending 0 | a pending or failed required check, or a run on another head |
| Pre-gate | pass for the pin's tree, remote parts cleared with that head's own runs | incomplete, or a pass for another tree |
| Gate evidence | the lane's own focused paid cases, named with results, or the screen it asks for | a cheap tier offered as merge evidence |
| Ship receipt | written by the ship checks at the pin | none, invalid, or a receipt for another head |
| Screen choice | no screen with the focused cases that passed, or a screen with the reason | no choice, or no screen with no cases named |
| Flaky cases | each one already in the flaky ledger with both runs | an unlogged rerun, or a second failure called a flake |
| Plan | approved with its id, or exempt with the reason | missing, warning, or a plan other than the brief's |
| Statement | head frozen from now on | absent |
| Unverified | each claim the lane did not check itself, or none | never refused, ask for it |
| Failed or skipped | each check, case or step that failed or never ran, or none | never refused, ask for it |
| Also changed | each config, CI or out-of-scope file touched, or none | never refused, ask for it |

A crew may also require the gate run id and tree hash of the lane's own gate, the issue it closes, and the key before and after image.

```text
ready #41 <sha40> version=unstamped
base: origin/main@<sha40>
checks: green at <sha12> (passed=212 failed=0 pending=0 skipped=3)
pre-gate: pass tree=<tree12>
ship receipt: pr=41 head=<sha12>
plan: approved <id>
pin: <sha40>
Failed or skipped: none
Also changed: .github/workflows/test.yml (added a cache key)
screen choice: no screen, cases export-large and export-empty ran focused and passed
flaky: none
review passes: 2 (deferred: none)
Unverified: the Windows timing claim comes from another lane's run, not re-read here
Head frozen from now on. A push drops this from any train and I will signal again.
```

The unverified line is required and is about honesty, not blame. It lists a local test that timed out, a paid run that was skipped, a number a model reported, a claim inherited from another lane, and a review finding set aside on an untested assumption. "None" means the lane looked for each of these and found none. A missing line is asked for as a follow-up. It never holds a change out of a train and needs no new signal.

Every number, every "green" and every "ready" names where it came from, a run id, a commit or a command, read at the pinned head. Anything carried over from an earlier head goes under unverified until read again.

After the signal the head is frozen. A push drops the change from any train and needs a new signal at the new head, ship checks included. The only exception is the stamp commit.

## Merge trains

One full gate on the train's head covers up to the agreed number of ready changes.

1. Build. In a scratch worktree, merge the pins in slot order onto the base. Record the tree after each step. Call the base T0 and the train head Tk. Run the free tests, then dispatch the gate. Changes that asked for a screen take the first slots, then the rest in ready order. A short train waits until the oldest ready change reaches the fill time. One urgent change may go alone. Announce the order to the lanes.
2. Refuse before spending. A moved head needs a new signal. No receipt at that head. A fork head. A real code conflict, so rebuild without that change and send it back to merge the base, which is the only time a lane merges the base into a ready branch apart from its stamp. Free tests red on the train branch count as a red train with no paid spend.
3. Verdict. Green means a complete record bound to this train, its head and its tree, with the full gate passing on the head. The gate reruns a case that failed on its own verdict once, inside the same run. A pass on that rerun is green with the flaky cases named, which the daily flaky pass reads. Red lists cases that already failed twice. Incomplete, from infrastructure failures, partial shards or a missing record, is never green.
4. Slot by slot, in order. Call the slot. The lane merges the current base into its pin from slot 2 on, and at slot 1 if the base moved, commits only that merge and the stamp files, pushes, waits for required checks and answers with the stamped head and version. Verify that the change may merge as this slot. Merge with a guard that refuses if the head moved since you read it. Verify again that the base's tree is now the expected prefix. When every slot has merged, delete the train branch.

```bash
gh pr merge 41 --repo acme/widgets --squash --match-head-commit <stamped sha40>
```

`--match-head-commit` makes the host refuse the merge when the pull request head is not that commit. The flag is in the GitHub CLI manual as of December 2026; the command was not run here, since the CLI is not installed on this machine.

Never merge out of order, never merge anything else while a train is merging, and never skip the second verify. A mismatch there is what freezes the queue.

A stamp commit that changes one byte beyond the stamp files, a summary line, a wording fix, a reflow, even when a tool prompt asks for it, fails verification and freezes the queue for everyone.

### The slot call

```text
#41 slot 2, base <sha40>, remaining order 42,43
Merge the base into your pin first. Expect a changelog-only conflict and resolve it with
the project's changelog merge tool, never by hand. Search for conflict markers before
stamping. Commit only the base merge and these stamp files: <list>. Any other staged
file is not a stamp; unstage it and say so. No summary line, no wording fix, no reflow.
Push, wait for the required checks, then answer:
ready #41 <stamped sha40> version=<X>
The next slot waits on you.
```

If the stamp tool reports a stale result because the base or the order moved, run its recompute step and tell the coordinator. Never guess a version. A pin stacked on a change that merged earlier may conflict beyond the changelog where the parent's squash touched its lines. Take the pin's own bytes there, since verification checks the tree.

Some repositories keep changelog entries as fragment files instead of version stamps. Then there is no slot call. The coordinator lands each prefix itself, waits for required checks, merges with the head guard and confirms the base equals that prefix exactly.

### The tree rule

A gate covers a tree, not a commit. A head whose difference from the gated prefix touches only stamp files reuses the gate. That is what lets a lane stamp after the gate ran. Anything else is a new tree and needs a new gate.

### Options a crew picks once

- Who stamps. By default the lane stamps on call, so the coordinator never pushes to a branch it does not own. Or the coordinator stamps in its own clone, which saves a round trip and adds one more agent with push rights.
- Gate ahead. While slot i merges, slot i+1 gates on its branch plus slot i's head, stamped with its future version. If slot i lands as expected, the real merge is the same tree and the gate is reused. Worth it when slots are long and the queue is deep.
- Severe race. When several severe fixes are close and the next train will be urgent, tell all their lanes at once. The first complete ready signal takes that train and the rest join the next. Inside a built train the order is fixed, so the race is for a train, never a slot. Never hold a train for a change that has not signalled.

Crews also differ on squash or merge commits, a gate run id in the signal or the tool's receipt alone, a screen on every change or the lane's own focused cases, and whether reruns of a named infra flake are allowed at all. Write the crew's pick with a date and change it only with the owner's words.

## A red train

A red case already failed twice in the run, so it is real. Never rerun the whole gate.

Bisect by running only the red cases on every prefix, under a spend cap, after a dry run that shows the cost.

| Bisect result | Action |
| --- | --- |
| Red first at one change's prefix | rebuild the train without it and send that lane the case and both runs |
| Red on every prefix including the base | the base is broken. Fix forward first, through an urgent one-change train, or a repair build if the queue is frozen |
| Green on every prefix | exactly one unchanged rebuild. Report both runs. A second red goes to a repair lane |
| Any other pattern | no rebuild, a repair lane |
| Only infrastructure or incomplete results | one re-dispatch of the gate |

Bisect results never turn a train green. Nothing else is retried.

## The backstop and the freeze

A check on every push to the base asks whether a green train record covers the base's tree, ignoring stamps. If none does, because something merged outside a train or a slot drifted, it runs the full gate on the base. A red result writes a freeze record and opens an issue. While frozen, trains and merges refuse. One repair change at its exact head clears it, gated as base plus the repair. After it merges, verification reports the freeze cleared and the next train takes the waiting changes.

After each merge, watch the base's required workflows and the release until they publish. A red base freezes the queue until it is root-caused. Rerun only with proof the cause lies outside the merged change. Reruns on the base are never a way to get green.

## A train for another repository

For a repository with its own CI and no paid evaluation workflow, the same train works in a simpler form.

1. Turn it on once. Add the train settings to the repository's merge policy file in one pull request, together with the run-name and concurrency lines each gate workflow needs, and fix every warning the setup prints in that same change. A push trigger that matches the train branch prefix needs that prefix ignored. If the repository bumps its version on every change, adopt changelog fragments first.
2. After it merges, run the setup's self-check until it reports no findings.
3. Lanes signal ready with no screen and get no slot call. A lane whose ship checks paused on a red base signals with a pointer to the lane fixing the base, once that fixer has signalled. It never merges the base or waits by hand.
4. The coordinator builds the train and watches it, landing each landable slot in order. A culprit goes back to its lane and the rest ride the next train. Red on the base is fixed forward. A red result nobody can attribute means a repair or a new order, never the same train again.

## Related

- [crew-lanes-and-digest.md](crew-lanes-and-digest.md), lanes, for who sends ready signals and why lanes never merge.
- [flaky-test-ledger.md](flaky-test-ledger.md), flaky cases, for the rerun rules the train enforces.
- [owner-asks-and-approvals.md](owner-asks-and-approvals.md), merge ask, for what the owner sees before a merge.
- [final-review-and-merge.md](final-review-and-merge.md), bisect by prefix, for merging a handful of units without a train.
- [../ship-it.md](../ship-it.md), release, for versioning, changelog and pull request practice.
- [../root-cause.md](../root-cause.md), red base, for finding the cause before any rerun.
