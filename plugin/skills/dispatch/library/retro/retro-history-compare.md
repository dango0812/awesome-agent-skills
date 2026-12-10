# Retro history and comparing windows

How to save each period retro as a snapshot, compare it with the last one of the same length, score earlier recommendations, and compare two windows side by side without saved history.

Keywords: retro history, snapshot, trends, compare mode, current vs prior period, week over week, deltas, percentage points, recommendation follow-through, addressed, partial, open, first retro, json snapshot, 회고 기록, 비교, 지난주 대비, 추세, 변화량, 개선 추적, 권고 이행

## Where history lives

Keep snapshots in one folder per project that every working copy of the repo shares, outside the work tree, so worktrees and fresh clones see the same history. A folder in the user's home for agent state, keyed by the repo name, works. Name each file by today's date with a number that goes up when the name is taken, such as `2026-03-08-1.json`, then `2026-03-08-2.json`. Use the same today the rest of the run used. When no such folder exists and the user gave no place, use a `retros/` folder under the project's notes folder and say where you saved it.

Cross-project retros save to their own folder, see `retro-global.md`.

## The snapshot

Save after all metrics, the streak and the comparison are done, and after drafting the one-line summary and the three things to improve. The report reuses these exact texts.

```json
{
  "date": "2026-03-08",
  "window": "7d",
  "metrics": {
    "commits": 47, "contributors": 3, "prs_merged": 12,
    "insertions": 3200, "deletions": 800, "net_loc": 2400,
    "test_loc": 1300, "test_ratio": 0.41, "active_days": 6,
    "sessions": 14, "deep_sessions": 5, "avg_session_minutes": 42,
    "loc_per_session_hour": 350, "feat_pct": 0.40, "fix_pct": 0.30,
    "peak_hour": 22, "ai_assisted_commits": 32
  },
  "authors": {
    "Sam": { "commits": 32, "insertions": 2400, "deletions": 300, "test_ratio": 0.41, "top_area": "web/" },
    "Alex": { "commits": 12, "insertions": 800, "deletions": 150, "test_ratio": 0.35, "top_area": "api/services/" }
  },
  "version_range": ["1.16.0", "1.16.1"],
  "streak_days": 47,
  "user_streak_days": 32,
  "tweetable": "Week of Mar 1: 47 commits (3 contributors), 3.2k lines, 38% tests, 12 PRs",
  "recommendations": [
    { "category": "testing", "text": "Stabilize the auth fixture in test/fixtures/ that fails about 1 run in 4" }
  ]
}
```

Rules for the fields.

- `streak_days` is the live team streak, zero when broken. The personal streak goes in `user_streak_days`.
- `prs_merged` is null when hosting data was unavailable.
- `recommendations` is always present. One object per item of the three things to improve, a one-word lower case category and the item text exactly as reported. An empty list when there were none. Never pad it.
- Optional blocks appear only when they have data in the window. Review bot counts per bot (fixed, false positives, already fixed, signal percent), test health (total test files, regression test commits, test files changed), and backlog (open, P0 and P1, P2, completed in the period, added in the period). Leave a block out rather than filling it with zeros.

## Trends against the last retro

1. List earlier snapshots, newest first, and skip empty ones.
2. Load the newest one with the same window, 7d against 7d. If none matches, say so and skip the deltas.
3. Show a table of the key numbers with last, now and change. Counts change by percent, ratios change in percentage points, and say which direction is better where it is not obvious.

   ```
                     Last     Now    Change
   Test share        22%      41%    +19 pp
   Sessions          10       14     +4
   Lines per hour    200      350    +75%
   Fix share         54%      30%    -24 pp (better)
   Commits           32       47     +47%
   Deep sessions     3        5      +2
   ```

4. Score each saved recommendation from that snapshot as addressed, partial or open, judged against this window's commits, changed files and metrics, with the evidence for each. Report a summary line, such as "2 of 3 earlier recommendations addressed", then one line per item. Skip quietly when the old snapshot has no recommendations.
5. With no earlier snapshot, skip the section and add "First retro recorded. Run again next week to see trends."
6. If loading history fails, say why, skip the comparison and do not save a new snapshot over a broken history.

## Compare mode

Compare mode needs no saved history, so it works on the first run.

1. Compute the current window as usual, with its freshness guard.
2. Compute the prior window of the same length, ending one second before the current one starts. For a seven day window starting 2026-03-11, use `--since="2026-03-04T00:00:00" --until="2026-03-10T23:59:59"`. For hour windows, fix one end timestamp, subtract the hours once for the current start and twice for the prior start, and end the prior window one second before the current start. Git includes both bounds, so this avoids counting the boundary commit twice.
3. Compute every windowed metric for both, kept apart. Streaks and the shortcut ledger are not window metrics. Streaks use full history and the ledger scans the current code, so report them only for the current window.
4. Apply the freshness guard only to the current window. A quiet prior window is valid data.
5. Show a current against prior table for commits, logical lines, test share, sessions and fix share, with the absolute change and the percent change, ratio changes in percentage points. When the prior value is zero, write not applicable for the percent.
6. Point out the biggest improvements and the biggest slides in the narrative.
7. Save the snapshot and record learnings for the current window only. Do not save the prior window as history.

## Related

- [git-retro-data.md](git-retro-data.md), shares since and until. How each window is computed.
- [retro-report.md](retro-report.md), shares recommendations. Where the comparison and the follow-through line appear.
- [retro-global.md](retro-global.md), shares snapshot. Cross-project history follows the same window rule.
- [learnings-store.md](learnings-store.md), shares history. The other store a retro writes to.
- [../experiment-loop.md](../experiment-loop.md), shares before and after comparison. Comparing two periods is a weak experiment, and that card covers stronger ones.
- [../data-analysis/descriptive-stats-and-trends.md](../data-analysis/descriptive-stats-and-trends.md), shares trends. Reading a trend through noise.
