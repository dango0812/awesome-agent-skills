# Save a handoff note

How to write a short checkpoint note that lets a later session or another agent continue the work without the chat.

Keywords: handoff, handoff note, save progress, save state, save my work, checkpoint, context save, session note, resume later, next steps, decisions, reversals, provenance marker, background agent, 인수인계, 인계 노트, 작업 저장, 진행 상황 저장, 체크포인트, 컨텍스트 저장, 세션 이어하기, 다음 단계

## When a note is worth writing

- The work has to travel where the live context cannot follow. A new session, another tool, another checkout or repo, a colleague, or a side task forked to a second agent while this one keeps going.
- The user asks to save progress, the context is filling up, the work switches to a different feature, or answers are getting worse.
- Same tool, same place, same task, and the host can compact the conversation in place? Compacting is enough. A note does not summarize better than compaction does. Its one advantage is that it is a file that outlives the session.
- A fact that stays true next month is not handoff material. It belongs in the project's instruction file. See `retro`.

## Save procedure

1. Stop at a clean boundary. Finish the current task or stop it cleanly. If an edit is half applied, say so in the note in plain words.
2. Change no code while saving. The note records state. It does not move the work forward.
3. Write in one quick pass from what is already in context. Skip long diffs, log dumps and directory listings. Run one short status check (for example `git status -sb`) only when the branch or the changed files are not already known.
4. Infer a title of three to six words from the work. Ask only when it truly cannot be inferred. Headless, pick one and move on.
5. If the user said what the next session is for, shape the note for that purpose and keep the reasoning that purpose needs. Notes fail most often by keeping what was done and losing why.
6. Fill the template below. Twenty to thirty lines is the target.
7. Back each claim about a file or a command with a read, a search or a run in this turn. Anything you only remember gets the assumed marker. Re-read the note once and downgrade every line you merely believe. A confident wrong line such as "the migration ran" becomes a false premise for every step that follows.
8. Remove secrets, tokens, passwords and personal data. The note may be pasted into another agent's prompt or read by someone outside the team.
9. Write the file with a file-writing tool. Never push the note text through a shell command such as `echo "..." > note.md`. Backticks, dollar signs and quotes in the text get run or expanded, and the note is cut short with no error.
10. Name it with a sortable timestamp and the title, such as `20261208-1430-auth-retry.md`. Make the title part safe for a file name (lower case, hyphens, no slashes or quotes). Never overwrite an earlier note. If the name exists, add seconds or a counter.
11. Store it where the project keeps such notes, for example a `notes/` or `handoffs/` folder the team agreed on, or the folder the user named. A note in the system temp folder may vanish after a reboot or a cleanup. Copy it somewhere durable if the next session is not soon. Everything the note points at must be durable too.
12. Confirm in one line. Title, branch, how many files are changed, the note's path, and how to resume (for example "open the note and run the restore procedure in `handoff`").

## Note template

```markdown
# Working on: <three to six word title>

Written <YYYY-MM-DD HH:MM> with time zone. Every line was true then. Check it against the repo before acting.

Branch: <branch>   Last commit: <full or short hash>   Working tree: <clean | N files uncommitted>
Project: <repo remote or root path>   Saved from: <folder, if not the root>

## Goal
<What the user wants, one or two sentences, and what done looks like.>

## Done
- <Finished item, with commit or path>

## Decisions
- <One binding decision per line, with its reason. Replace the line when it changes.>

## Reversals
- <Old approach> was dropped for <current choice> because <reason>.   (or: None.)

## State
- <What is half done.>
- Verify with `<exact command>`. Last result <pass, fail with the first error line, or not run>.

## Next
1. Open. <Exact file, symbol, command or deliverable> (path run, passed)
2. Open. <...> (path assumed)
3. Open. <...>

## Open questions and risks
- <Question, risk, or approval still needed, and from whom>

## Load next
- Cards or skills the next agent should read first, such as `verify-work`.

## References
- Spec, plan, ledger, issue, pull request, by path or link.
```

Why each part is there.

- The time line tells the reader the note is a snapshot, not the truth.
- The commit is what makes staleness detectable later. Without it, a restore cannot tell whether work landed after the save.
- Decisions hold only current choices. A superseded decision moves to Reversals, so the reader never has to work out which of two lines wins.
- Reversals stop the next session from retrying a path that was already rejected. Write "None." when there are none, so the reader knows the section was not forgotten.
- State carries the exact verification commands with their latest results, so the next session can re-run them instead of guessing.
- Load next names the cards or skills that apply, since the next agent starts with empty memory.
- References point at the spec, plan, decision records, issues, commits and diffs. Never copy their content in. Copies drift from the original, and the note bloats.

## Provenance markers on next steps

Each next step starts with `Open.` and ends with one marker in parentheses. Never mark a next step as done or executed. Done work goes under Done. Keep the marker words in English even when the note is in another language, so a restore can sort them mechanically.

| Kind of step | Allowed markers, strongest first |
| --- | --- |
| Writes data or state (migration, sync, insert, import, a dialog that changes settings) | `(target state checked)`, `(code read)`, `(path assumed)` |
| Names a concrete path (command, flag, config key and value, file or folder) | `(path run)` with the outcome, `(path read)`, `(path assumed)` |
| Anything else, an abstract step | no marker, `Open.` alone |

- `(path run)` means you ran it in this session and it gave the outcome you write next to it. A run from a previous session does not count.
- `(target state checked)` means you looked at the target itself, such as the table or the remote, not the code that would write it.
- `(code read)` on a write step is weaker than it looks. Reading the migration does not tell you whether it already ran.
- A missing or invalid marker gets fixed before the note is saved.

## Carrying open items forward

A quick save made after a small or non-code change may hold little. If an earlier note for the same branch still has open decisions, reversals or next steps, copy them into the new note instead of losing them. Drop an item only when it is resolved, and say so ("resolved, merged in <commit>"). Start clean only when the user says the earlier items are all settled.

## Listing notes

When asked to list saved notes, show a table with number, date, title and status, newest first by the timestamp in the file name. Default to the current branch. With an "all" request, add a branch column and include every branch. If none exist, say so in one line and offer to save one. If some notes look like they belong to another project, list them apart as unverified instead of hiding them.

## Seeding a fresh agent from the note

The same note can start a second agent that carries on while this session stays as it is.

1. Write the note to a file first, with the same template and the same redaction. The note becomes the new agent's whole prompt, so it must stand alone.
2. Shape it for what the new agent will do, if the user said.
3. Launch the agent with the file's contents as its prompt. Read the file into the command in a way that does not let the shell run backticks or expand dollar signs inside it. In sh and bash, a quoted command substitution such as `"$(cat note.md)"` passes the text through literally.
4. Give it a descriptive name, such as "Fix login retry", so it is easy to find in the list of running agents.
5. The new agent starts in the current folder. If it should work elsewhere, say so in the note.

Claude Code 2.1 example, checked when this was written with `claude --help`. `claude --bg --name "Fix login retry" -- "$(cat /path/to/note.md)"` starts a background session, and `claude agents` lists and manages them. Other agent hosts have their own launch command. Check their help before using one.

## Common mistakes

- A full recap of the session "so nothing is lost". Keep thirty lines and point at the rest.
- Writing "tests pass" because they passed an hour ago. Write the command, the result and when it ran.
- Keeping both the old and the new decision under Decisions.
- A next step like "finish the refactor". Name the file, the function and the check that proves it is finished.
- Saving the note only in the temp folder and then pointing at it from a durable place.
- Pasting the note text into a launch command instead of passing the file.

## Related

- [restore-note.md](restore-note.md) handoff, resume. The other half of this procedure, reading the note back safely.
- [rebuild-from-transcripts.md](rebuild-from-transcripts.md) no note. What to do when nothing was saved.
- [rotate-with-successor.md](rotate-with-successor.md) successor brief. A longer handoff for a long-running role.
- [context-budget.md](context-budget.md) context full, session boundary. When to save before quality drops.
- [compress-notes.md](compress-notes.md) notes file. Shortening a notes file without losing meaning.
- [../retro.md](../retro.md) lessons. Facts that outlive a session go to the instruction file instead.
- [../split-work.md](../split-work.md) subagent brief. Briefing a second agent on part of the work.
- [../write-plan.md](../write-plan.md) plan. A plan the next session can follow is referenced, not copied.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md) brief. What a brief for a fresh agent with no memory must hold.
- [../brainstorm/closing-and-handoff.md](../brainstorm/closing-and-handoff.md) handoff. Closing a design session and handing it on.
- [../write-plan/plan-templates.md](../write-plan/plan-templates.md) execution handoff. Handing a finished plan over for execution.
