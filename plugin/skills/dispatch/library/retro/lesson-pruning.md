# Pruning instruction files, rules and memory

How to keep instruction files, rule files, checks and agent memory short and live, by removing dead, duplicate, vague and buried lines one approved edit at a time.

Keywords: prune, trim claude.md, trim agents.md, instruction file, steering file, memory file, memory.md, duplicate rules, stale references, broken imports, orphan files, no-op instructions, sediment, buried rules, rule cleanup, lesson pruning, 규칙 정리, 지침 파일 정리, 메모리 정리, 중복 규칙, 오래된 참조, 불필요한 지시

A healthy result over time is a shorter instruction file and more repeat mistakes caught by checks. Without a pruning habit, the default is sediment, stale layers that settle because adding feels safe and removing feels risky.

## What to remove or change

| Finding | What to do |
|---|---|
| A line that points at a file that no longer exists | Fix the path if the file moved, otherwise drop the line |
| A line a check now enforces | Drop it. The check is the source of truth |
| A line a later decision contradicts | Drop the older one and note the change |
| A no-op, a line that changes nothing compared with the model's default | Delete the whole sentence, not a few words of it. Whether a line is a no-op depends on the model, so settle disagreements by running with and without it, not by debate |
| A vague line | Make it concrete. Consistent spacing becomes a number |
| Two lines that say the same thing | Merge into one, kept in the single place it belongs |
| A line that restates the environment, such as scripts, config, folder layout or help text | Drop it unless the lookup is costly. It goes stale. Keep only what cannot be looked up, such as an unwritten convention or the reason behind a choice |
| A judgment rule in the always-loaded file | Move it to the coding standards the reviewer reads |
| A check that fires all the time on good code | Narrow it or remove it |
| A file that grew more than about a tenth since its last trim | Trim it before adding anything else |

Try a new check against the whole repo before letting it block anything, so turning a line into a check does not break every branch at once.

## Memory and rule file audit

Agents load instructions from several places. For Claude Code that is `CLAUDE.md`, `CLAUDE.local.md`, files under `.claude/rules/`, files pulled in with `@path` imports, and the auto memory index `MEMORY.md` with its linked topic files. Other tools read `AGENTS.md` or `GEMINI.md`. Audit them together, since the problems live between files.

| Problem | What it is | Fix, one edit per yes |
|---|---|---|
| Duplicate rules | The same rule loads from two files every turn | Keep the copy in the most specific file and remove the others, one diff per file. Recount what loads per turn afterward, and revert if it did not drop |
| Orphan memory files | Topic files the memory index never links | Show the first lines and ask whether to link it from the index or retire it. Linking adds index lines, so say so |
| Dead index links | Index lines that point at missing files | Fix the link or drop the line |
| Truncated index | The memory index runs past what the tool loads at session start, so its last entries are never seen | Condense the index first. One line per entry, merge stale entries, move detail into linked topic files. Show the new index and its line count against the limit before writing. Claude Code's documentation said the first 200 lines of `MEMORY.md` load at start when this was written. Check the current limit for your tool |
| Broken imports | An `@path` import points at nothing | Ask whether to fix the path (show the candidate file you found) or remove the import |
| Stale references | A path written in backticks no longer exists | Show the line and where the file likely moved. Update or drop only on a yes |
| Buried rules | Emphatic rules that sit far down a long file | A rough signal, so say so. Offer to move them nearer the top. Never reword them |

Never delete memory content without the user's yes. Each item is one edit with one yes. No "apply all" that hides the separate diffs.

## Lessons that pile up

- Search for overlap before every new lesson, see `lesson-writing.md`.
- Read the whole file at each retro, not only the new lines. Rules interact.
- When a mistake keeps coming back despite a rule, the rule is not working. Move it up the ladder to a check, or rewrite its form (see `writing-for-agents.md`), rather than adding a second rule.
- Watch rules nobody reads. A rule in a file no agent loads during the relevant work does nothing.

## Process

1. Read every instruction and memory file in scope, in full.
2. List each finding with the line, the file and the proposed edit, in one numbered list with a choice id (see `lesson-writing.md`).
3. Stop for approval. Write only the approved items.
4. After writing, recount what loads every turn and confirm it went down or stayed the same for a reason you can name.
5. Report every change exactly, so each can be undone.

## Related

- [writing-for-agents.md](writing-for-agents.md), shares no-op and sediment. The writing rules pruning enforces.
- [context-cost.md](context-cost.md), shares trim claude.md and duplicate rules. Measuring what each line costs in tokens.
- [lesson-writing.md](lesson-writing.md), shares duplicate rule. Avoiding duplicates when writing.
- [learnings-store.md](learnings-store.md), shares stale. Pruning the learnings record.
- [fix-levels.md](fix-levels.md), shares instruction file and checks. Where a pruned rule may move instead.
- [design-taste.md](design-taste.md), shares prune. Pruning a design rules file.
- [../handoff/compress-notes.md](../handoff/compress-notes.md), shares trim claude.md. Compressing an always-loaded file without losing facts.
- [skill-editing-and-diet.md](skill-editing-and-diet.md), shares trim. Trimming a skill body with tests before and after.
