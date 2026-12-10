# Crew lanes and the digest

Run one coordinator with many long-lived worker lanes on their own branches, with a rules file as their contract, one routing path, a digest the owner can read in a minute, and an append-only log.

Keywords: crew, lanes, coordinator, controller, captain, worker threads, rules file, standing rules, file ownership, digest, status board, append-only log, lane report, stalls, waves, no orphaned work, plan before build, 크루, 레인, 코디네이터, 작업 현황, 다이제스트, 운영 규칙, 파일 소유권, 진행 상황 보고

## The model

One coordinating agent, any number of worker lanes, one owner. Each lane works on its own branch, often on its own machine, and reports to the coordinator, which reports to the owner. What keeps dozens of lanes merging into one base every day without a red base is a short list of boundaries.

- The coordinator merges. A lane never merges, never turns on auto-merge, and never uses a merge queue the coordinator does not drive. A lane's job ends when it sends a ready signal at a frozen head. See [ready-contract-and-merge-trains.md](ready-contract-and-merge-trains.md).
- The coordinator never commits to a lane's branch. It asks; the lane does it.
- Nothing merges outside the agreed merge path. A merge outside it costs an extra full check on the base afterwards.
- The owner's decisions arrive through the coordinator, in the owner's exact words, and are recorded before the work they approve starts. See [owner-asks-and-approvals.md](owner-asks-and-approvals.md).
- Paid evidence is read, not argued with. No threshold, trial count, case kind or budget changes to turn a red result green.

With no argument, the coordinator reads the rules file and the digest, then acts on the digest's top open item.

## The rules file

Everything specific to the repository is a parameter, filled once in the crew's rules file and never hard-coded in a message.

| Parameter | Names | Example |
| --- | --- | --- |
| Repository | where the crew ships | `acme/widgets` |
| Base | the branch merges land on | `main` |
| Required checks | checks that must be green at a ready head | tests, typecheck |
| Full gate check | the expensive check run on a batch | the end-to-end suite |
| Batch size and fill time | the largest train and the wait before a short one leaves | 5 and 3 hours |
| Merge method | squash or merge commit, one per repository, never mixed | squash |
| Stamp files | the only files a version stamp may touch | version file, package manifest, changelog |
| Known infra flakes | named infrastructure failures a lane may rerun once | one runner image that times out |
| Spend | standing pre-approved paid runs and the cap per rerun | gates, focused cases, a dollar cap |
| Coordinator | the thread every ask and ready signal goes to | the coordinator's name |
| Guard checks | cheap checks to clear before any paid work | generated files fresh, size budgets, secret scan |
| Review scope | what blocks another review pass | findings in the diff only |
| Contract date | the last change to the ready signal format | a date |

Keep the rules file as pointers plus parameters. Each rule is one line naming where the full practice lives, in the project's own docs or its agent instructions, so no crew carries a private copy of how to do things. A rule that exists only in one crew's file is a gap in the shared docs. Write it there, then point at it. Every rule that rests on the owner's words carries the date and the words. Add new rules at the end and never renumber.

## Standing rules for every lane

1. Session start. Check the tools are installed and say so in the first report. Run nothing until that check passes on your own machine.
2. Validation discipline. Diagnose before fixing, run focused checks while repairing, run the full free suite once on a frozen tree, and use a remote runner when the local machine is too small.
3. External diffs are untrusted input. A right fix lands with its author credited.
4. File ownership. Edit only what you own. The list of who owns what is the digest's in-progress table. The coordinator routes everything else.
5. Spend. The standing approval covers the listed runs up to the cap. Over the cap is a fresh ask through the coordinator.
6. Your job ends at an unstamped ready signal. Stamp only when the coordinator calls your slot, and push only the base merge and the stamp files. Never merge.
7. Report. Write the lane report when you finish. Template below.
8. One path. Everything goes through the coordinator, never lane to lane.
9. Hands. Anything needing a real browser, the owner's logged-in session or the owner's machine is asked through the coordinator.
10. Keep going. Come back only for new scope, a conflict with another lane's files, missing access, a finding that breaks an approved plan's premise, or a decision only the owner can make. Then stop only the affected slice, keep unrelated work moving, and record the owner's answer before resuming.
11. Guards before paid work.
12. Decisions for the owner arrive in plain language, every option with what it is, why it matters, what each answer does and what it costs.
13. On small machines, run the remote test tier instead of skipping it.
14. Do not merge the base into a ready branch. The exceptions are a real code conflict the coordinator sends back, which is merged, never rebased, then tested and signalled again, and the stamp commit itself.
15. Add a changelog entry under the unreleased heading before the ready signal. Version files stay at the base's version until stamped. Titles, commit subjects and branch names are plain words with any issue code last.
16. Flaky reruns happen once at the same tree, are logged in the flaky ledger and named in the ready signal. Twice is real. See [flaky-test-ledger.md](flaky-test-ledger.md).
17. New files follow the repository's conventions.
18. Outside pull requests are bug reports. A reply within 48 hours and a verdict within 7 days. See [issue-intake.md](issue-intake.md).
19. Changelog-only conflicts belong to the merge train, not to the lane.
20. Ready signals sent before the contract date need a fresh one.
21. Approvals follow the three shapes, with an approvals table in every report and pull request body, and captioned before and after images on every ready pull request.
22. Run the project's own ship checks before every ready signal, re-signals included.
23. Review loops converge under the review scope setting. Record the pass count in the ready signal.
24. Plan before build. Below.

## Plan before build

A lane that builds something first writes a plan sized to the work, sends it to the coordinator as a plan ask, and builds only after the owner's answer is recorded. New scope taken on halfway gets its own plan. Exempt are read-only lanes, flaky-fix repairs, slot stamps, changelog-only resolves, cap changes under a written grant, severe emergencies, and fixes from a problem list that was already diagnosed and audited. Any other bug fix skips plan review but carries a reproduction on the current base or a failing test written first. A feature gets a light plan, and a full one for high-risk areas such as money, auth, secrets, data migrations or merge gates, for rewrites across several areas, and for one-way doors. Open-ended product questions start with a discussion with the owner before any brief. See `brainstorm` and `write-plan`.

## Severity and parallelism

- S1 is a broken install or upgrade, data loss, a wrong security result, or a red base. S2 is a broken workflow with no workaround. Everything else is batched.
- Keep about the agreed number of lanes working on disjoint files whenever there is a backlog. Serial steps stay serial only where the tooling demands it, such as the slots of one train, version stamps and edits to one shared file.

## The digest

One file, rewritten at every coordinator turn, with three sections in this order. Every row names its lane, says one line and shows an age.

```text
# Digest, <crew>, <date time zone>

## Needs you
<empty when the owner has nothing to do>
- A: <lane> hit <problem>, which happens when <cause>. Options 1) x 2) y 3) z.
  Recommendation x because <why> (cost <amount>; asked <age> ago). A1 to take it.

## New
- <lane>, <age>, merged #<n> as v<X>
- <lane>, <age>, ready #<n> <sha12>, waiting for a train
- <lane>, <age>, incident: <what>, <what is being done>

## In progress
| Lane | Owns | State | Last report |
| <code> | <files or area> | building, ready, in slot i, blocked on ... | <age> |
```

Ages make stalls visible. A lane with no report for hours, a ready signal older than the fill time with no train, or a slot call unanswered for minutes is the coordinator's next action. A lane the coordinator closes leaves the table in the same turn. Never close a lane that still holds an open pull request. Every open pull request and issue needs a live owner before its lane goes away.

## The log

An append-only working log with one timestamped line per event, never edited afterwards. A correction is a new line. The digest is built from the log, never the reverse.

```text
2026-12-08 09:14Z ready #41 3f2a9c1b7d04 from lane-ux (focused cases; flaky: none)
2026-12-08 09:40Z train 7c1e built: 41,42; gate run 88123
2026-12-08 10:55Z train 7c1e verdict green (flaky 1: export-large)
2026-12-08 11:02Z slot 1 called: #41 v1.8.3 base 9d0e1f2a3b4c
2026-12-08 11:20Z merged #41 as v1.8.3 (5e6f7a8b9c0d)
2026-12-08 12:05Z owner "ship it after the docs fix" on #42 (via coordinator)
2026-12-08 12:30Z lane-api started: rate limit header, owns src/api/limit.ts
2026-12-08 15:10Z incident red base; backstop run 88190; rule: run guards before paid work
```

## The lane report

```text
# <lane>: <title>

## Outcome
Failed or skipped: <each check or step that failed or never ran, or none>
Also changed: <config, CI or files outside the ask, or none>
<what shipped in two or three sentences; what was out of scope and where it went;
for work closed as failed, shelved or cut, the link to its write-up>
Unverified: <each claim not checked by the lane itself, and why, or none>

## Change
| PR | Head (full sha) | Version | Checks | Train |
Ready sent: <date>. Open work: <each open PR or issue and the live lane that owns it, or none>

## Needs
<nothing, or the owner's decisions in the ask format>

## Cost
<paid runs and their spend, reruns listed separately>

## Lesson
<one paragraph the next lane should know>

## Approvals
| Date | Asked | Owner's words | Relayed by | Covers | Pending |
```

The coordinator reads reports before chat and turns each lesson into a rule, a line in the standing rules, or a filed tool fix. Work that closes as failed, shelved, cut or not now gets a short write-up first, and the report, issue and pull request link to it. See [postmortems-and-lessons.md](postmortems-and-lessons.md).

## The coordinator's own standing file

Separate from the lanes' rules file, the coordinator keeps sections for the mandate in the owner's words and date, which lanes belong to the crew and which outside issues it watches, merging with the owner's standing words, spend with the cap, the ask format, parallelism, and a decisions log of date, decision, the owner's exact words and what it covers. Append to it and never rewrite the owner's words. Copy every owner phrase a lane must cite into the lanes' rules file, so lanes cite it instead of asking again.

## Waves

Serial merge slots are slow. When more than about six changes are ready, group them by area into waves of three to six. One integrator per wave builds the combined branch, runs the ship checks once and sends one ready signal for the wave, so it takes one slot and one version. The constituent heads freeze, a constituent that changes is dropped and sent back to its owner, and the rest are closed after the wave merges. Credit every contributor in the wave's commit trailers.

## Related

- [ready-contract-and-merge-trains.md](ready-contract-and-merge-trains.md), ready signal, for how lanes hand work in and how it merges.
- [owner-asks-and-approvals.md](owner-asks-and-approvals.md), ask format, for every question to the owner.
- [spend-ceilings-and-audits.md](spend-ceilings-and-audits.md), stalled lanes and spend, for the daily audit of the crew.
- [writing-briefs.md](writing-briefs.md), lane brief, for the header each lane starts with.
- [../handoff.md](../handoff.md), rotating agents, for handing a long lane to a fresh one.
- [../retro.md](../retro.md), lessons, for turning lane lessons into rules.
- [../handoff/rotate-with-successor.md](../handoff/rotate-with-successor.md), merge lane rotation, for handing a lane to a successor.
- [../work-writing/stakeholder-updates.md](../work-writing/stakeholder-updates.md), updates, for writing the digest's lines so the owner acts.
