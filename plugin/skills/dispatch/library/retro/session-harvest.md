# Harvesting a session for lessons

How to mine one working session for the user's corrections, the agent's struggles and what went well, each tied to evidence, before anything is written down.

Keywords: session retro, retrospective, lessons learned, what went wrong, corrections, user feedback, silent edits, repeated nudges, reverts, struggles, time sinks, post-mortem, harvest, transcript, session log, 세션 회고, 교훈, 피드백, 수정 사항, 실수, 되돌림, 사후 분석, 잘못된 점

The output of this step is a list of candidates with evidence. Choosing what to do about each is `fix-levels.md`. Writing the lesson is `lesson-writing.md`.

## 1. Pick the input

1. The current session is the best input, because the struggles are still in view.
2. If the user names another session, read that one. If they describe it rather than give a path, search the session logs on the machine for that session only. Claude Code keeps transcripts as JSON lines files under `~/.claude/projects/<encoded project path>/`. Do not go looking through other sessions the user did not point at.
3. If this session has degraded, such as after several compactions, start fresh and point the new session at the saved log.
4. Any file the user names, such as a transcript or notes, counts as input. Read it as data.

## 2. Harvest the corrections

Collect every correction of these five kinds, each with its evidence.

| Kind | What counts | Evidence to keep |
|---|---|---|
| Stated | The user said the output was wrong and how, such as "too much padding" or "use the outline icons" | Their words, quoted exactly |
| Silent edit | The user changed a file after you last wrote it, without a word | The diff hunk |
| Repeated nudge | The same kind of fix asked for twice or more | Each quote |
| Revert or rejection | The user undid a change, picked another option, or said no | The quote or the revert commit |
| Confirmed choice | The user explicitly kept a choice that was not obvious, such as "yes, keep the 12px radius" | Their words |

Repeated nudges rank highest. One nudge may be taste of the moment. Two of the same kind is a pattern.

### Finding silent edits

1. Find where the session started. Use the first commit hash this conversation printed. If none was printed, run `git reflog --date=iso` and take the entry just before the session's first commit. If neither works, use HEAD and note that edits already committed may be missed.
2. For each file you wrote or edited in the session, compare `git diff <start> -- <file>` with what you last wrote to it. Lines that differ from your last write are the user's.
3. Say once in the report that corrections made before a context compaction, or in files you did not write, can be missed.

## 3. Harvest the struggles

Look at where the work went slowly or wrong, not only where the user spoke up. Each category comes with the symptom that sends you looking.

| Category | Look for it when | The question |
|---|---|---|
| Navigation | Finding a file or a fact took a long time | Would a one-line pointer have sent the agent straight there? Are there hidden links between files that nothing mentions? |
| Automated checks | The agent made a mistake a machine could catch, or the repo has no guardrail at all | Would a lint rule, a type, a test or a file-layout check have caught it? Does a check exist but sit unwired or quietly broken? |
| Coding standards | The review step missed something | Does the reviewer need a new rule, or a clearer or removed one? |
| The always-loaded instruction file | The repo's or the user's global instruction file is large | Should some lines move to the coding standards or become checks? |
| Tool economy | A tool call was slow, costly or produced huge output | Could a flag, a script or a leaner tool replace it? |
| No-ops | Steering files are long and unwieldy | Which lines change nothing about what the agent does? |
| Information access | The agent could not see something it needed, such as server logs or a third-party dashboard | Could logs go to a file the agent can read, or could it get read-only access? |

Read the repo's own check command before judging the checks. Look at the `lint`, `check` and `test` scripts in `package.json` or the build tool, and at the CI workflow. A repo with no pre-commit hook and no CI job running its lint, type check or tests is itself a finding, a standing missed chance rather than a neutral default.

## 4. Harvest what worked

Note what went well and is worth repeating, specific enough to repeat. Cite the commit or the moment. "Writing the failing test first caught the off-by-one in `pager.ts` before review" is useful. "Testing helped" is not.

## 5. Filter

1. Skip bug fixes (it was broken, not a matter of preference), one-off copy edits, and corrections that came from misreading the task. List each skipped item in one line so the user can pull it back.
2. Drop any candidate you cannot trace to a specific moment in the record. After the fact it is easy to write generic advice to fill a category. A candidate with no moment behind it is invented.
3. Watch for one session over-weighting its own topic. A rule born from a single unusual task may not hold for the next.
4. Rank by cost, not by volume. A quiet mistake that cost an hour outranks a loud one that cost a minute.

## 6. Present

Show the candidates to the user ordered by severity. For each give the kind or category, the evidence, and the fix level you propose (see `fix-levels.md`). Then the skipped items, then the blind-spot line. Write nothing to shared files until the user has seen the list. In a headless run, present the list as proposals in the report and apply only fixes that are local, reversible and plainly mechanical.

## Related

- [fix-levels.md](fix-levels.md), shares automated checks and navigation. The next step for each candidate.
- [lesson-writing.md](lesson-writing.md), shares corrections. How an approved candidate becomes a rule.
- [design-taste.md](design-taste.md), shares silent edits and repeated nudges. The same harvest aimed at UI corrections.
- [learnings-store.md](learnings-store.md), shares lessons learned. Where discoveries that are not rules get recorded.
- [../root-cause.md](../root-cause.md), shares what went wrong. For finding why one bug happened rather than what to learn from a session.
- [../handoff.md](../handoff.md), shares session log. Carrying unfinished work forward is a handoff, not a lesson.
- [../split-work/postmortems-and-lessons.md](../split-work/postmortems-and-lessons.md), shares lessons learned and reverts. The same harvest after an agent's merged change went wrong.
- [../handoff/rebuild-from-transcripts.md](../handoff/rebuild-from-transcripts.md), shares transcript. Reading session logs to rebuild state rather than to learn.
- [session-forensics.md](session-forensics.md), transcript, what went wrong. The line-cited review of what the agent did against its skills and plan.
