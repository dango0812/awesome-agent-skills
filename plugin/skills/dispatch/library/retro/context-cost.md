# Cutting an agent's token cost

How to find where an agent's tokens go, apply fixes that lower the cost without making the agent worse, and report savings honestly.

Keywords: token cost, context cost, token usage, reduce tokens, prompt caching, cache reuse, heavy claude.md, unused skills, recurring context, offload to memory, skill distillation, holdout, a/b test, savings, spend, context window, 토큰 비용, 토큰 절감, 컨텍스트 비용, 캐시, 비용 절감, 메모리 이전, 절감 효과

The rule of this file is to never make the agent dumber to save tokens, and never claim a saving you did not measure. The analysis is read only. Edits happen one at a time with the user's yes.

## 1. Measure where tokens go

Read the session logs for a window and rank the sinks. Use the tool's own usage records where they exist. Claude Code transcripts under `~/.claude/projects/` record token usage per message. A provider's token counting endpoint or tokenizer gives exact counts for a file. As a rough guide, English prose runs about four characters per token, so use it only for ranking, never for a claim.

Sort each sink into a class, because each class has its own fix and its own proof.

| Class | Examples | Fix |
|---|---|---|
| Reducible | A heavy always-loaded instruction file, a skill whose description loads every session but never fires, duplicate rules | Trim, with the gate in step 3 |
| Recurring context | The same large block pasted or rebuilt in session after session | Move it to a memory store and leave a pointer, step 4 |
| Repeated procedure | The same sequence of tool steps rebuilt across sessions | Maybe a skill, tested with a holdout, step 5 |
| Memory health | Duplicate rules, orphans, truncation, broken imports, stale paths, buried rules | See `lesson-pruning.md` |
| Load-bearing | Setup the agent relies on | Never touch. It shows in the report only so the picture is honest |

Some numbers are views, not sinks.

- Cache efficiency is the effective cost of a million input tokens after cache reuse. It is a rate the other sinks are priced at, not a volume, so never add it to anything.
- Tool output mix shows which kinds of call fill the context, ranked.
- The share of tokens in sessions with no commit in their window is only a correlation. A session without a commit is not wasted. Say that out loud whenever you show it.
- The share of context spent in subagents is for visibility. Do not turn it into advice to use fewer subagents.

Present behavioral findings as observations. State the number as fact and the suggestion softly. Never turn one into an order.

## 2. Showing money

If the analysis prices the window, lead with it, under these rules.

- Spend is what the window cost. It is never what a fix would return.
- Name the window it covers. Never scale it to a month, a year or a run rate.
- If some models had no price, say the total is a floor and name them.
- On a flat-rate subscription the marginal cost is zero, and the figure is what the tokens would cost through the API. Say so.
- Never call any of it verified. Local numbers are estimates.

## 3. Trimming with a gate

For a reducible sink the user picks.

1. Build the candidate edit without touching the file.
2. Show the concrete diff and the tokens per turn before and after.
3. Ask yes or no. On yes, apply it.
4. Recount the touched file. If tokens per turn did not drop, revert and report. Never keep an edit that does not lower the per-turn load.

## 4. Moving recurring context to memory

For a block that keeps coming back, store it once and recall it when needed.

1. Locate the exact block in its source, such as a section of the instruction file or a turn in a transcript. Check that it still matches what the analysis saw, for example by comparing a SHA-256 hash of the block with the recorded one. If it changed, drop this item.
2. Write the block byte for byte to a temporary file, then pass the file to the memory tool on standard input. Never put the block on a command line, where the shell would run its backticks, expand its variables and cut it at the first quote. Delete the temporary file once the memory id comes back.
3. Measure honestly. Before is the block's tokens per turn. After is the pointer's tokens per turn plus the cost of a recall. If after is not lower, remove the stored copy, leave the source alone and stop.
4. Trim the block from its source and write a short pointer in its place that names how to recall it, both the compact form and the exact original. For a block the user pastes by hand, tell them what to stop pasting.
5. Before finishing, confirm that a recall returns the content and that the pointer is in place. If either fails, revert both. Removing context without a working way back is the one failure this whole flow exists to prevent.
6. Measure again and report the confirmed reduction and the recall path.

## 5. Turning a repeated procedure into a skill

A skill loads its description every session and pays back only in sessions that need it, which is the same shape as the dead load step 3 removes. So it is judged differently.

1. Do not use the per-turn gate. It recounts a file and cannot see a cost and a benefit that land in different places.
2. Show the candidate first. The steps, how many sessions it recurred in, the tokens those spans used. Say plainly that the payback is unproven.
3. If the user wants it, write the skill and start a holdout at once. Run with it on for a stretch, then off for a comparable stretch. Each arm needs at least five sessions before any verdict. The off arm is also the run without the skill that the core rule of `retro` asks for.
4. Compare median tokens per session between the arms. If the on arm has more tool errors per turn, lead with that, because a cheaper session that fails more is not a saving.
5. Not enough data means keep going. Never present it as a small win. A regression means delete the skill, said directly.

See `experiment-loop` for running a fair comparison.

## 6. Reporting savings

Group every claimed saving by how it was measured. The grouping is the strength of the claim.

| Evidence | Meaning | Strength |
|---|---|---|
| Re-measured file | The edited file was recounted | Strongest local evidence |
| Before and after sessions | Sessions before the fix against sessions after, no control | Weaker, other things changed too |
| Unattributed | The fix is recorded but nothing can be tied to it yet | Not a saving. Say so |
| Holdout | The change on against off on this machine | Reported on its own, next to the others, never added to them |

- Never add across these rows and never give one blended savings headline.
- Read out the confounders for any row you present as a win, such as a change in workload or model over the same period. They matter most when the news is good.
- Check that the edit is still there. If someone edited past it, part of the change is not yours, so say so. If the target is gone, the change cannot be tied to the fix at all, and it is not your result.
- A regression gets no money figure. Present the verdict and offer the exact way to undo the edit. Do not soften it and do not leave it out.
- Keep a record of each applied fix, with its size before, so later checks can say improved, unchanged, regressed or not enough data.

## Binding rules

- Consent per edit. No "apply all" that hides the separate diffs.
- Every edit is reversible. Report exactly what changed and how to undo it.
- Local numbers are estimates, never verified.
- The analysis writes nothing. Only the editing step writes, and only after a yes.

## Related

- [lesson-pruning.md](lesson-pruning.md), shares trim claude.md and memory health. The pruning audit this extends with costs.
- [writing-for-agents.md](writing-for-agents.md), shares context load. Why every always-loaded line costs on every turn.
- [retro-global.md](retro-global.md), shares ai coding sessions. Reading the same session logs for output.
- [../experiment-loop.md](../experiment-loop.md), shares holdout and a/b test. Running fair comparisons.
- [../data-analysis.md](../data-analysis.md), shares confounders. Reading before and after numbers without fooling yourself.
- [../handoff/context-budget.md](../handoff/context-budget.md), shares context window. Managing context inside one long session.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md), shares holdout. Telling a real difference from run to run spread.
