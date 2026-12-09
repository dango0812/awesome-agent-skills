# Reading engineering retro numbers

How to turn the period metrics into findings about time, pace, quality, focus and people, and which extra inputs to fold in when they exist.

Keywords: retro analysis, commit time distribution, peak hours, work sessions, deep work, fix ratio, ship fast fix fast, hotspots, churn, pr size, focus score, ship of the week, team breakdown, praise, growth, ai-assisted commits, week over week, review bot signal, backlog health, shortcut debt, lead time, 회고 분석, 커밋 패턴, 집중도, 팀원 분석, 칭찬, 성장 포인트, 기술 부채

Compute the numbers first with `git-retro-data.md`. Every finding below must point at commits, files or a metric line. A pattern you cannot tie to the record does not go in.

## Time and sessions

1. Draw the hour histogram in local time, one row per hour that had commits, with a bar of the same character repeated once per commit.

   ```
   Hour  Commits
    09:    4      ####
    14:    7      #######
    22:    5      #####
   ```

2. Call out the peak hours, the dead zones, whether the day is two-humped (morning and evening) or continuous, and any cluster after 10pm.
3. Report sessions with the deep, medium and micro split, total active time, average session length and lines per active hour.
4. Read what drives the peak. Ask whether sessions grow or shrink over the window, estimate team hours of active coding per day, and note whether people work at the same time or in shifts.
5. Late nights and long bursts are facts, not virtues. Frame them as a sustainability question when they are a pattern.

## Shipping pace

1. Show the commit type mix as counts, shares and bars.
2. A fix share above half suggests shipping fast and fixing after, which can point at review gaps. Say so as a question to look at, with the commits that drove it.
3. Look for fix chains, several fix commits in a row on the same area. A chain is often one under-tested change paid for in installments.
4. Report the size buckets and what they say about cadence. Many extra large commits make review hard. Many micro commits may be fine or may be thrashing, so look at what they touched.
5. Version discipline. How often the version file and the changelog moved, and whether releases match what shipped.

## Code quality signals

1. Test share and its trend. Below 20 percent is a growth area worth naming, with the module that most needs tests.
2. Hotspots. Flag files changed five or more times. Note whether the hotspot list is mostly tests or mostly production code, and whether the same files churn across retros.
3. Changes worth a second look. List explicit reverts first, then the 48 hour follow-ups with their top files, framed only as clues. Keep the wording "unavailable" where the data was incomplete.
4. Test health. Test files in the repo, test files changed, and the commits that added a regression test, each listed. When a prior retro has the same fields, show the change.

## Focus and highlights

1. Focus score with its folder, such as 62 percent in `app/services/`. High means deep work in one place. Low means spread across many, which may be planned or may be context switching.
2. Ship of the week. The largest change in the window, with its pull request number and title when the subject names one, its size, and why it matters, judged from the message and the files.

## People

1. The current user gets the deepest view. Their commits, lines, test share, session pattern, peak hours, focus areas and biggest ship, written to them directly.
2. Each teammate gets two or three sentences on what they shipped and how they work, then praise and one growth point.
   - Praise is one or two specific things, each tied to commits. Name what was good and why. "Split the auth rewrite into three small, reviewable pull requests" is praise. "Great work" is not.
   - Growth is one suggestion tied to data and framed as worth the investment, such as "the payment module has almost no tests, and the next feature lands on top of it."
3. Never compare teammates against each other in a negative way. Each section stands on its own.
4. A solo repo skips the team part. The retro is personal.
5. Credit human co-authors from `Co-authored-by` trailers next to the main author. Report AI-assisted commits as one neutral team number, such as "40 percent of commits were AI-assisted", never as a person and never as praise or blame.

## Trends inside the window

For a window of 14 days or more, show per week the commits (total and per author), lines, test share, fix share and sessions. Point out the biggest change from week to week.

## Extra inputs, when present

Read each only if it exists. Skip its section quietly when it does not.

| Input | What to do with it |
|---|---|
| A context file the user wrote for the retro, such as meeting notes, decisions or calendar events | Fold the parts that explain the commits into the story. Git does not show why a week was slow |
| History of an automated review bot, with each comment marked as fixed, false positive or already fixed | Per bot, keep entries in the window and compute signal as fixed plus already fixed, divided by fixed plus already fixed plus false positives. Skip lines you cannot parse. Report it as "bot X, 83 percent signal, 5 real catches, 1 false positive" |
| A backlog file, such as `TODOS.md` | Count open items, leaving out any completed section, split by priority (P0 and P1 together, then P2). Count items completed in the window by their dates and items added in the window from commits that touched the file |
| A log of skill or tool use | Keep entries in the window, separate deliberate uses from automatic hook firings, and count per name |
| A log of moments of insight that other tools flagged | List each with where it came from, the branch and the insight in one line |
| Records of plan completion from earlier shipping runs | Count branches that shipped with a plan, average completion as done items over total items, and the kind of item most often skipped if the data shows one. See `../write-plan.md` |
| Shortcut markers in the code | See the shortcut ledger below |
| Hosting service data, read only | See the delivery scorecard below |

### Shortcut ledger

Some teams mark deliberate shortcuts in the code, for example a comment such as `shortcut(dec-42): in-memory cache, ceiling 1k users, upgrade when we add a second server`. If the repo uses such a marker, search for it with `grep -rn`, leaving out `.git`, dependency, vendor and build folders.

1. Drop hits that only document or test the convention.
2. Write one row per real marker. The file and line, what was simplified, its ceiling and its upgrade trigger.
3. Join markers that carry a decision id with the decision record, and count each shortcut once.
4. Tag markers without an id as unlinked, and markers without an upgrade trigger as no trigger. The no-trigger ones are the ones that rot quietly.
5. End with the count, such as "4 markers, 1 with no trigger." Zero markers is the healthy result. Say "No shortcut debt."

### Delivery scorecard

When the hosting service is reachable with read access, add what git cannot show. Merged pull requests from the team and from outside, lead time from open to merge and from ready to merge, review rounds per pull request, CI runs and their known cost, how often the main branch build went red, flaky test events, issues opened versus closed, and releases. Keep it read only and free of spend. A missing line says unavailable with the reason.

## Related

- [git-retro-data.md](git-retro-data.md), shares metrics and hotspots. Where every number here comes from.
- [retro-report.md](retro-report.md), shares praise and growth. Where these findings are written up.
- [retro-history-compare.md](retro-history-compare.md), shares week over week. Trends across retros rather than inside one.
- [fix-levels.md](fix-levels.md), shares review gaps. Turns a pattern found here into a check, a pointer or a standard.
- [../code-review.md](../code-review.md), shares review bot signal. How review findings are judged in the first place.
- [../write-plan.md](../write-plan.md), shares plan completion. How the plans that this counts are written.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md), shares flaky test events. Logging and fixing flakes the scorecard counts.
- [../split-work/ready-contract-and-merge-trains.md](../split-work/ready-contract-and-merge-trains.md), shares red main build. How batches land without a red base.
- [../write-plan/executing-a-plan.md](../write-plan/executing-a-plan.md), shares plan completion. The plan ledger whose completion this counts.
