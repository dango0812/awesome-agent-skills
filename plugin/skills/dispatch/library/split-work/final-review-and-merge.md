# Final review and merge

Bring the units together onto a green base, run the full suite once, have the strongest model review the whole branch, fix its findings in one wave, and hand every ruling to the owner.

Keywords: final review, whole branch review, merge base, integrate, merge order, fix wave, rulings list, finish branch, bisect by prefix, full test suite, merge conflict, cleanup, report to user, 최종 리뷰, 통합, 병합, 머지 순서, 전체 테스트, 판단 목록, 마무리

## Integrate the units

1. Check the units against each other. Overlapping edits, two different assumptions about one interface, a shared file both touched.
2. Merge in a fixed order, decided before you start, onto a base that is green. A unit whose code conflicts goes back to its owner to integrate with the current base and is reviewed again. Do not resolve a real code conflict yourself in the coordinating session.
3. Run the full test suite once on the merged result and read the whole output.
4. If it goes red, find the unit that broke it by testing prefixes of the merge order. Base alone, base plus the first unit, plus the second, and so on. The first red prefix names the unit. If the base alone is red, fix the base first, before anything else merges.
5. A failing test reruns once at the same state. A pass on the rerun is a flake. Log it with both runs. A second failure is real. Raising a timeout, weakening an assertion or skipping a case is not a fix. See [flaky-test-ledger.md](flaky-test-ledger.md).

For many lanes merging into one branch every day, batch them into trains with one gate per train. See [ready-contract-and-merge-trains.md](ready-contract-and-merge-trains.md).

## The final review

The final review gets a package too, built over the whole branch from the commit it started from.

```bash
MERGE_BASE=$(git merge-base main HEAD)
{ git log --oneline "$MERGE_BASE..HEAD"
  git diff --stat "$MERGE_BASE..HEAD"
  git diff -U10 "$MERGE_BASE..HEAD"; } > "<workspace>/final-review.diff"
```

- Dispatch it on the strongest model available, not the session default. This is design-level judgment.
- Use a full code review prompt. See `code-review`.
- Point it at the ledger lines for deferred minors and parked findings, so it decides which must be fixed before merge.

## One fix wave

If the final review returns findings, send one fixer with the complete list. Not one fixer per finding. Per-finding fixers each rebuild context and rerun suites, and in one real session the final fix wave cost more than every task before it combined.

Then run exactly one scoped re-review of the fix wave, over the range from the head the final review saw to the new head. Rule on any findings still open the same way the fix loop's breaker does. Park with a ruling, or rule on the load-bearing ones and log the decision. Only the four stop conditions halt you here. There is no second fix wave. Residual load-bearing findings go to the owner with the finishing options.

## Rulings reach the owner

Before you delete anything, collect every ledger line that holds a ruling. Preflight rulings, parked findings, breaker decisions, all of them. Put them in your final message under a heading such as "Rulings I made", in the order you made them, each with its cost if wrong. The list is complete. If the ledger holds a ruling, the list holds it. That list is the only place the decisions you took on the owner's behalf reach them. A ruling that dies with the workspace was a decision made in secret.

## Finish

- When the final review is clean and its fixes are in, delete this plan's workspace folder. The git history is the record now. Leave sibling folders of other plans alone.
- Finish the branch the way the project ships. Commit, push, open a pull request, or present the options to the owner. Merging, pushing to a shared branch and publishing are stop-and-ask actions unless the owner already said yes in words you can cite. See `ship-it`.
- Remove worktrees you created. See [worktree-isolation.md](worktree-isolation.md).

## The answer to the user

One piece, in this order.

1. The outcome, in the words of the request.
2. What they must decide, each with options and your recommendation.
3. Checks that failed or were skipped.
4. Files changed outside the agreed scope.
5. What is not verified, and why.
6. Every ruling you made, with its cost if wrong.

Every number and every passing claim names its source, a command, a run or a commit, read at the final state.

## Related

- [unit-review-and-fix-loop.md](unit-review-and-fix-loop.md), breaker, for the ruling rules the final wave reuses.
- [ledger-preflight-and-resume.md](ledger-preflight-and-resume.md), rulings, for where the ruling lines come from.
- [flaky-test-ledger.md](flaky-test-ledger.md), rerun once, for telling a flake from a real failure.
- [ready-contract-and-merge-trains.md](ready-contract-and-merge-trains.md), merge order, for merging many lanes safely.
- [../code-review.md](../code-review.md), whole branch review, for the review method.
- [../ship-it.md](../ship-it.md), finish branch, for commits, pull requests and release.
- [../verify-work.md](../verify-work.md), full suite, for reading the final run.
