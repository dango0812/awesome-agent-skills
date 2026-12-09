# Cross-project retro

How to run a retro across every repo a person worked in during a window, found through their AI coding tool sessions, with a personal card, per-project breakdowns and context switching.

Keywords: global retro, cross-project retro, all projects, multi-repo, ai coding sessions, context switching, repos per day, focused days, fragmented days, personal card, global streak, tool usage, claude code, codex, 전체 회고, 프로젝트 전체, 여러 저장소, 컨텍스트 전환, 개인 요약, 작업 패턴

This mode does not need to run inside a git repo. It skips the repo-scoped steps of a normal retro, such as recorded learnings and the weekly changelog.

## Steps

1. Fix the window the same way as a normal retro, midnight aligned, seven days by default. See `git-retro-data.md`.
2. Find the repos. Read the session logs of the AI coding tools on the machine for the window and collect the working folders they ran in. Claude Code keeps one folder of session transcripts per project under `~/.claude/projects/`, named after the encoded project path. The Codex CLI keeps dated session files under `~/.codex/sessions/`. Other tools keep their own logs. Skip any tool that is not installed. Count sessions per tool and per repo as you go. Sessions with no repo still count for the tool. If there are no sessions in the window, suggest a 30 day window and stop.
3. For each repo, take the first recorded path that still exists and holds a `.git` folder. Skip repos with no valid path and note them.
4. Find each repo's default branch. Try `git symbolic-ref refs/remotes/origin/HEAD`, then common names (`main`, `master`), then `git rev-parse --abbrev-ref HEAD`. For a repo with a remote, run `git -C <path> fetch origin --quiet` first and read `origin/<default>`. For a local-only repo, skip the fetch and read `HEAD`.
5. Pull the history for each repo.

   ```bash
   git -C <path> log origin/$DEFAULT --since="<start>T00:00:00" --format="%H|%aN|%ai|%s" --shortstat
   git -C <path> log origin/$DEFAULT --since="<start>T00:00:00" --format="%at|%aN|%ai|%s" | sort -n
   git -C <path> shortlog origin/$DEFAULT --since="<start>T00:00:00" -sn --no-merges
   git -C <path> log origin/$DEFAULT --since="<start>T00:00:00" --format="%s" | grep -oE '[#!][0-9]+' | sort -u
   ```

   Repos that fail, such as deleted folders or network errors, are skipped and reported as "N repos could not be reached."
6. Global streak. For each repo, list commit dates over the last 365 days with `git -C <path> log origin/$DEFAULT --since="365 days ago" --format=%ad --date=format-local:%Y-%m-%d | sort -u`. Join the dates of all repos and count back from today the days with a commit in any repo. If it reaches the cap, write "365+ days". Compute the personal streak the same way over the user's own commits with `--author`.
7. Context switching. Group commits by local date and count distinct repos per day. Report the average and the maximum per day, and which days were focused (one repo) and which fragmented (three or more).
8. Tool patterns. Which tool was used in which repos, only one or shared, and sessions per tool. For example, one tool used only for one app and another for everything else.
9. Draft the report, then load history, then save the snapshot, then deliver.

## The report

Put the personal card first, then the full breakdown.

1. One-line summary, such as `Week of Mar 14: 5 projects, 138 commits, 25k lines | 48 AI sessions | streak 52d`.
2. Personal card. Only the user's own numbers, filtered by `git config user.name`, never team totals or context switching. Commits across how many projects, lines added, deleted and net, AI sessions per tool, the personal streak, then one row per repo the user committed to, sorted by commits, with full names (widen the column, never cut a name), commits, lines added in thousands such as `+64.0k`, and solo or team. Then the user's largest pull request across all repos as ship of the week, and the three main themes of the work. Draw it with a left border only, so it survives copying and screenshots.
3. All projects overview. Active projects, total commits from everyone, total lines added and deleted, AI sessions per tool, active days, global streak, average and maximum repos per day.
4. Per project, by commits. Its share of all commits, commits, lines, merged pull requests, top contributor, key work from the subjects, and AI sessions per tool. Then the user's part.

   ```
   Your part: 47 of 244 commits (19%), +4.2k / -0.3k lines
     Key work: writer chat, email blocking, security hardening
     Biggest ship: PR #605, writer chat replaces the admin bar (2,457 lines, 46 files)
     Mix: feat 3, fix 2, chore 1
   ```

   If the user is the only contributor, say "Solo project, all commits are yours." If the user made no commits there, say "No commits this period, N AI sessions only" and skip the part.
5. Patterns across projects. Time split across projects by the user's commits, peak hours across all repos, focused against fragmented days, and how switching changed.
6. Tool use, with sessions per tool and the repos each touched, plus sessions that could not be tied to a repo.
7. Ship of the week across all projects.
8. Three insights that only the cross-project view shows.
9. Three habits for next week, for the whole picture.

## History

Keep cross-project snapshots in their own folder, apart from per-project history, named `global-<date>-<n>.json`. Compare only with the newest earlier one of the same window. If it used another window, say "The last global retro used a different window, so no comparison." Show the change in total commits, lines, sessions, streak and repos per day. A tool missing from the older snapshot counts as zero. With no earlier one, say "First global retro recorded. Run again next week to see trends."

```json
{
  "type": "global",
  "date": "2026-03-21",
  "window": "7d",
  "projects": [
    { "name": "web-app", "remote": "https://github.com/org/web-app", "commits": 47,
      "insertions": 3200, "deletions": 800, "sessions": { "claude_code": 15, "codex": 3 } }
  ],
  "totals": {
    "commits": 182, "insertions": 15300, "deletions": 4200, "projects": 5, "active_days": 6,
    "sessions": { "claude_code": 48, "codex": 8 },
    "global_streak_days": 52, "avg_context_switches_per_day": 2.1
  },
  "tweetable": "Week of Mar 14: 5 projects, 182 commits, 15.3k lines | 56 AI sessions | streak 52d"
}
```

Store each remote in its HTTPS form so the same repo matches across machines.

## Related

- [git-retro-data.md](git-retro-data.md), shares git log and time window. The single-repo version of the same pull.
- [retro-report.md](retro-report.md), shares one-line summary. The structure this report adapts.
- [retro-history-compare.md](retro-history-compare.md), shares snapshot. The same rule of comparing only like windows.
- [context-cost.md](context-cost.md), shares ai coding sessions. Reading the same session logs for cost rather than output.
