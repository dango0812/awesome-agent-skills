# Writing the engineering retro report

The order, tone and parts of a period retro report, from the one-line summary to the habits for next week, plus the short user-facing changelog.

Keywords: retro report, weekly retro, retrospective template, one-line summary, team wins, things to improve, habits, praise, growth, your week, team breakdown, weekly changelog, what changed this week, release notes, chat format, telegram, slack, 회고 보고서, 주간 보고, 회고 양식, 개선점, 습관, 이번 주 변경 사항, 팀 성과

Write this after every metric is computed and compared (`git-retro-data.md`, `git-retro-analysis.md`, `retro-history-compare.md`). Draft the one-line summary and the three things to improve before saving the snapshot, then reuse them word for word in the report so the saved history and the report agree.

## Where it goes

- The report goes to the user in the conversation. The only files the retro writes are its history snapshot, an optional weekly changelog note, and any learnings it records.
- Never post to a social network or chat channel by itself. A draft for social media is a local file the user may post.
- Match the medium. In a chat app that does not render tables, such as Telegram, use bold labels and bullet lines instead of tables. In a terminal or a Markdown viewer, use tables for data and prose for the story.
- Do not read unrelated project docs to pad the story. The changelog, a context file the user wrote, and the extra inputs in `git-retro-analysis.md` are the exceptions.

## Order of sections

1. One-line summary, first, before any heading. Short enough to paste into a chat. For example `Week of Mar 1: 47 commits (3 contributors), 3.2k lines, 38% tests, 12 PRs merged, peak 10pm, streak 47d`.
2. Heading with the date range.
3. Summary table. Features shipped first, then commits, weighted commits, contributors, merged pull requests, logical lines, raw insertions, deletions and net, test lines and share, version range, active days, sessions, lines per session hour, bot signal, test health, and changes worth a second look. Then the per-author table, with the current user first as "You (name)" and the rest by commits.

   ```
   Contributor         Commits   +/-          Top area
   You (sam)                32   +2400/-300   web/
   alex                     12   +800/-150    api/services/
   kim                       3   +120/-40     tests/
   ```

   Add rows only when their data exists. Backlog health, tool and skill use, friction per tool (how often each one stopped to ask or was aborted), and moments of insight, each listed with where it came from.
4. Trends against the last retro, or current against prior period in compare mode, with the line on how earlier recommendations fared.
5. Time and session patterns, with the narrative from `git-retro-analysis.md`.
6. Shipping pace. Type mix, size buckets, fix chains, version discipline.
7. Delivery scorecard, only when it ran.
8. Code quality signals. Test share trend, hotspots, changes worth a second look, bot signal per bot.
9. Test health.
10. Plan completion, only when the data exists.
11. Focus and highlights. Focus score with its meaning, ship of the week.
12. Streaks. Team and personal, saying plainly when a streak broke and on which day it last shipped.
13. Shortcut ledger, or the clean-ledger line.
14. Your week. The section the user cares about most. Their numbers, sessions, peak hours, focus areas and biggest ship, then two or three things done well and one or two places to level up, each tied to commits.
15. Team breakdown, one subsection per teammate by commits, skipped for a solo repo. What they shipped, praise, one growth point, then the AI-assisted share as a neutral team number.
16. Top three team wins. What it was, who shipped it, why it matters for the product or the design of the system.
17. Three things to improve. Specific, mixing personal and team items, each naming a concrete file, script or check, phrased as how the team could get even better. These are saved as recommendations and scored next time, so each must be checkable.
18. Three habits for next week. Each takes under five minutes to adopt. At least one is for the whole team, such as reviewing each other's pull requests the same day.
19. Week over week trends, for windows of 14 days or more.

Fewer than three real items in a "three" section is fine. Write the real ones and stop. A section with nothing specific to say is cut, not padded. Size the report to the window and the team.

## Tone

- Encouraging and candid. No coddling and no generic praise.
- Every claim anchored in a commit, a file or a number.
- Praise sounds like something you would say in a one-to-one meeting. Specific, earned and sincere.
- Growth points sound like investment advice. "This is worth your time because the next feature lands on it," not "you failed at tests."
- Never rank teammates against each other.

Examples of the grain to aim for.

| Praise | Growth |
|---|---|
| Split the auth rewrite into three small pull requests that each reviewed in under an hour | The payment module has 8 percent test lines and the next feature builds on it |
| Added integration tests for every new endpoint, including the error paths | Most commits land in one late burst, so spreading the work may cut the context switching |
| Fixed the query that made the dashboard take two seconds to load | Every commit landed between 1am and 4am, and a steady pace protects code quality |

## The weekly changelog for people who use the project

Optional, for seven day repo retros only. Skip it in compare and cross-project runs and for other windows unless the user asks. Write it to a file only when the repo already keeps a folder of weekly notes, such as `docs/weekly/`, or the user asks. Otherwise show it in the report.

1. Pick one to three of the most important changes a user of the project would notice, from features shipped and merged pull requests. Fewer is fine. If nothing user-visible shipped, say so in the report and write no file.
2. Leave out internal refactors, CI changes, test-only work and tracker codes.
3. Heading `# Week of <YYYY-MM-DD>: Three things that changed`, then a one-line note with the date range.
4. Numbered items. Each has a bold lead naming the change, one to three plain sentences on what users can now do or what stopped breaking, and the pull request link or commit hash. Take links from git or the hosting service. Never make one up.
5. Before writing into the repo, check that the target folder and file are real files inside the repo, not links that point elsewhere. Ask first if the working tree has uncommitted changes, if you are not on an up-to-date base branch, if the fetch failed, or if a note for today already exists. Create the file only if it does not exist yet.
6. A social media draft is optional and lives outside the repo, in the folder where retro history is kept, under a dated name with a number added when the name is taken. Never post it.

## Status at the end

End with one of these.

- Done. Report delivered and history saved.
- Done with concerns. Delivered, but some data was missing, such as no prior retro to compare with or no hosting access. Name what was missing.
- Blocked. Not a git repo, no commits in the window, or the freshness guard stopped the run.

## Related

- [git-retro-analysis.md](git-retro-analysis.md), shares praise and growth. The findings each section is built from.
- [retro-history-compare.md](retro-history-compare.md), shares recommendations. How the three things to improve are saved and scored.
- [retro-global.md](retro-global.md), shares one-line summary. The cross-project version of this report.
- [../work-writing.md](../work-writing.md), shares status report. General rules for writing updates people read.
- [../plain-writing.md](../plain-writing.md), shares plain English. The sentence-level style of the narrative.
- [../meeting-notes.md](../meeting-notes.md), shares retrospective meeting. When the retro is a team meeting rather than a git report.
- [../work-writing/status-updates.md](../work-writing/status-updates.md), shares end-of-week wrap. Shorter weekly updates for readers outside the team.
- [../meeting-notes/meeting-templates.md](../meeting-notes/meeting-templates.md), shares retrospective. Templates for a retro held as a meeting.
