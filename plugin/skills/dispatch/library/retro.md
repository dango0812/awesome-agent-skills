# retro

Turns mistakes, corrections and lessons into lasting changes, and writes and tests skills and instructions for agents.

## Core

- A lesson that is not written where the next session reads it is lost.
- Harvest from the record. Corrections in the user's words, silent edits, repeated nudges, reverts and time sinks, each cited.
- Fix each at the strongest level that fits. A check, then a tool or pointer, then a skill, then a line in the instruction file.
- One lesson, one line, saying what to do, when and why. Edit the existing line instead of adding a second.
- No new skill and no skill edit without first watching an agent fail at the task without it.
- Never change an instruction file such as `CLAUDE.md` or `AGENTS.md`, agent settings or another shared file on your own. Show the exact diff and apply it only after the person approves it.

## Topics

The full working detail lives in `retro/index.md`. Open the file that matches the task.

- `retro/session-harvest.md`. After a hard session or when asked what went wrong. The five kinds of correction, finding silent edits with git, the struggle categories, filtering and presenting by severity.
- `retro/fix-levels.md`. Before writing any rule. The ladder from check to instruction line, mechanical against judgment, existing guardrails, and which file holds what.
- `retro/lesson-writing.md`. Turning an approved candidate into text. One positive rule with its reason, duplicates and conflicts, the numbered approval list, and the all-or-none write.
- `retro/design-taste.md`. Learn my taste, or after corrections to UI work. Rules in the design rules file, lint proposals, and taste prune.
- `retro/learnings-store.md`. Recording, searching or pruning learnings. Record fields, types, sources, confidence, modes, and a stale and conflict check.
- `retro/lesson-pruning.md`. An instruction or memory file has grown, or rules are ignored. What to remove, the memory and rule file audit, one yes per edit.
- `retro/context-cost.md`. Asked to lower token cost or trim a heavy instruction file. Sinks by class, honest money, the per-turn gate, moving context to memory, skills with a holdout, savings by evidence strength.
- `retro/writing-for-agents.md`. Writing or editing an instruction file, prompt, skill or doc for agents. Pointers, the two budgets, the information ladder, done conditions, leading words, positive phrasing, pruning, invocation.
- `retro/git-retro-data.md`. A weekly retro or what did we ship. The window, base branch and freshness guard, git commands, every metric, and tested scripts.
- `retro/git-retro-analysis.md`. After the metrics are computed. Time, pace, quality, focus, people, trends, extra inputs, shortcut ledger, delivery scorecard.
- `retro/retro-report.md`. Writing up a period retro. Section order, tone with examples, the weekly changelog for users, closing status.
- `retro/retro-history-compare.md`. Saving a retro, showing trends, or comparing with the prior period. Snapshot schema, recommendation follow-through, compare mode.
- `retro/retro-global.md`. A retro across all projects. Repos from AI tool session logs, global streak, context switching, the personal card.
- `retro/skill-anatomy.md`. Before creating or restructuring a skill. When a skill is worth writing, kinds, folder, frontmatter limits, loading levels, body sections.
- `retro/skill-descriptions-and-discovery.md`. Writing a description, or a skill that never loads or loads wrongly. Triggers, names, token budgets, one router, the trigger eval and its scripts.
- `retro/skill-body-patterns.md`. Drafting or revising skill text. Degrees of freedom, form for the failure, templates, examples, checklists, feedback loops, flowcharts, anti-patterns.
- `retro/skill-scripts-and-resources.md`. A skill needs code or bundled files. Which folder, run or read, error handling, constants, dependencies, shell helper conventions.
- `retro/skill-testing-with-subagents.md`. Before writing or editing any skill or instruction. Baseline, smallest passing text, loopholes, micro-tests, pressure scenarios, meta-testing.
- `retro/skill-bulletproofing.md`. The agent knows a rule and skips it under pressure. Named loopholes, spirit versus letter, rationalization table, red flags.
- `retro/skill-persuasion-principles.md`. Choosing how firm the wording should be. The seven principles, combinations by kind of skill, honest use.
- `retro/skill-eval-loop.md`. Building a skill with checkable results or proving a new version is better. Runs with and without, assertions, grading, benchmark, human review, iteration.
- `retro/skill-grader-and-comparator.md`. Grading eval runs or comparing two versions. Grader, blind comparator, analysts, record shapes.
- `retro/skill-editing-and-diet.md`. Adding to or trimming an existing skill. Edit ladder, size and evidence records, the full diet with tasks before cuts.
- `retro/skill-from-a-workflow.md`. "Turn this into a skill" or "make this permanent". Six steps, and codifying a procedure with fixture test, staging and approval.
- `retro/skill-adoption-and-catalogs.md`. Introducing skills to a project or maintaining a collection. Loading by phase, new versus established codebase, layered catalog checks.
- `retro/measuring-a-skill-change.md`. Before claiming a skill or prompt change helps, or when with and without tie. Real tasks plus hardest failures, headroom, noise floor, preregistered effect, off, on and placebo arms, discriminating checks only, a dated ledger.
- `retro/session-forensics.md`. Why a session went wrong, a skill or topic file skipped, a plan ignored, a done claim unproven. Reading transcripts safely, parallel analyst passes, a report with a cited line per finding.
- `retro/learning-loop.md`. After solving a problem worth remembering, and at the start of planning or review. The lesson schema, the read-back search, repeats moving up to checks.

## When to use

- Use it after a hard session, after the user corrected you more than once, after a revert, or when asked what went wrong or what to learn.
- Use it for a periodic review of a stretch of work, such as a week of commits.
- Use it to write a new skill, card or instruction file, or to improve or trim one.
- Skip it after a smooth session. Easy sessions teach little, and a retro after every session produces rules nobody needed.
- A half-finished task to carry forward is a `handoff`, not a lesson.

## 1. Collect

1. Pick the input. The current session is best, because the struggles are still in view. If the session has degraded, start fresh and point at its saved log.
2. Harvest corrections, each with its evidence.
   - Stated. The user's own words, quoted.
   - Silent edit. The user changed a file after you last wrote it. Compare your last write of each file with its current state. Lines that differ are theirs.
   - Repeated nudge. The same kind of fix asked for twice or more. These rank highest.
   - Revert or rejection. The user undid a change or picked another option.
   - Confirmed choice. A non-obvious choice the user explicitly kept.
3. Harvest struggles. Long hunts for a file or a fact. Hidden links between files. Mistakes a check could have caught. Things a reviewer missed. Expensive or slow tool calls. Information you could not reach, such as logs. Steering text that was bloated or did nothing.
4. Harvest what worked and is worth repeating. Be specific and cite the commit or moment.
5. Skip bug fixes, one-off copy edits and corrections caused by misreading the task. List each skipped item in one line so the user can pull it back.
6. Discard any candidate you cannot trace to a specific moment in the record. After the fact, it is easy to invent generic advice to fill a category.
7. Note the blind spots. Corrections before a compaction or in files you did not write may be missing.

For a period review, also compute from the history. Fix the window first, seven days by default, starting at local midnight, with today taken from the session's date. Commits, contributors, merged changes, lines added without blanks and comments, the share of test lines, the mix of change types, change sizes, the ten most changed files, and files changed five or more times. More than half fixes suggests shipping fast and fixing after. Follow-ups to the same file within two days are clues, never a defect rate. Write unavailable for missing data, never zero. Compare only with a prior window of the same length, and score each earlier recommendation as addressed, partial or open.

## 2. Choose the level of the fix

Ask of each item what would have prevented it. Stop at the first level that handles it.

1. A check. A mechanical rule, such as a banned call, an import shape or where a file must live, gets a test, lint rule, type, hook or CI step. A check can fail. A sentence cannot. First look at the checks the repo already has. One that exists but is not wired up, or is quietly broken, is the finding.
2. A tool or a source. Clearer error messages, a better flag, logs written to a file the agent can read, a script that replaces an expensive sequence.
3. A pointer. A slow hunt for a file or a fact gets a one-line pointer where the agent will look first.
4. A reviewer standard. A judgment call goes into the coding standards the reviewer reads, because the reviewer sees the diff with fresh eyes.
5. A skill or card. Only for a technique that was not obvious and will be reused across projects. Never for a one-off, a project convention, or anything a check can enforce.
6. A line in the instruction file. Last, because every session pays for it and every line dilutes the others. Mostly for navigation.

## 3. Write the lesson

1. Pick the narrowest class that would have prevented the next mistake. Toolbar icon buttons use the outline set, not fix the share button and not outline icons everywhere.
2. Write one positive rule under a short name. Say the target behavior. A ban alone pulls attention toward the banned thing. Keep a ban only as a hard guardrail, paired with what to do instead.
3. Give the reason. Use the user's words. If you infer a reason, mark it inferred and get it confirmed before it becomes a rule.
4. A preference the user stated goes in as they said it, with the date.
5. Search for an existing rule on the same subject. A duplicate is dropped or turned into a sharper version of the old line. A conflict shows both and asks which wins. Never keep both.
6. Tell the story of the incident in the commit message, not in the rule.
7. Record the source and the confidence. A preference the user stated is certain. Something observed and verified is strong. An inference is weak and must be marked.

## 4. Prune

- Remove lines that point at files that no longer exist, that a check now enforces, that a later decision contradicts, or that change nothing.
- Make vague lines concrete. Consistent spacing becomes a number.
- Merge lines that say the same thing.
- Remove a check that fires all the time on good code.
- Try a new check against the whole repo before it blocks anything.
- A healthy result over time is a shorter instruction file and more repeat mistakes caught by checks.

## 5. Write for an agent

1. Add only what the model lacks. Test every sentence. Does it change behavior compared with no sentence? If not, delete the whole sentence.
2. Use one term per concept, everywhere.
3. Give one default with an escape, not a menu of options.
4. End every step on a done condition that is clear and demanding. Every changed caller accounted for drives work. Produce a list does not.
5. Match the form to the failure. Knows the rule but skips it under pressure gets a firm rule plus a list of excuses and their answers. Output in the wrong shape gets a positive recipe with its parts in order. A missing element gets a slot in a template. Behavior that should depend on a condition gets a condition the agent can observe.
6. Avoid nuance clauses such as unless it matters. Make a real exception its own condition.
7. Explain why by default. Save absolute wording for discipline failures that tests have shown.
8. Set the degree of freedom. Prose for open judgment, a template for a preferred pattern, an exact command for fragile or order-critical steps.
9. Disclose in layers. What every use needs goes in the body. What some uses need goes in a reference file behind a line saying when to read it. Keep references one level deep, since agents only skim nested ones.
10. Do not restate what the environment already says, such as scripts, config or help text. It goes stale. Write only what cannot be looked up.
11. The description decides whether a skill loads. Write the triggers and symptoms in the words a user would type, in third person. Do not summarize the workflow there, or the agent follows the summary and skips the body. Lean a little pushy, since agents tend to under-trigger.
12. Keep it short. A skill body under 500 lines. A description well under 1024 characters. Long reference material in its own file with a table of contents.
13. Edit, do not append. A file that grew more than about a tenth since its last trim gets trimmed, not extended.

## 6. Test a skill or instruction

1. Run without it first. Give a fresh agent two or three realistic tasks, phrased the way a user would, that tempt the failure. Record its choices and its excuses word for word. If it does not fail, there is nothing to fix. Stop.
2. Write the smallest text that answers those failures. Nothing for hypothetical ones.
3. Run with it, on the same tasks, at least three to five times each. Variance between runs means the wording does not bind yet. Tighten the form before adding words.
4. For discipline rules, test under pressure. Combine three or more, such as time, sunk cost, authority or fatigue. Force a concrete choice with real paths, and ask what the agent does, not what it should do.
5. For every new excuse, add an answer in the text, a red flag and a symptom in the description. Repeat until no new excuse appears.
6. Write assertions that can be checked objectively and would fail on a wrong output. The right filename with empty content fails. Drop assertions that pass with and without the skill, since they discriminate nothing.
7. Compare fairly. Blind the judge to which version produced which output, and score content and structure.
8. Read the transcripts, not only the outputs. Remove parts that make the agent waste effort. Bundle a helper script that every run rewrote.
9. Test triggering. About twenty queries, half that should load the skill and half near misses that share its words. Run each a few times. Choose the description by a held-out set, not the queries you tuned on.
10. When trimming, write eight to fifteen one-line tasks against the old version first. Ship the trim only if nothing the old version passed now fails and no safety task breaks.
11. Generalize from what you saw. A rule that fixes only the test case is overfitting.

## Headless runs

- Collect, choose levels and draft as usual. Apply only fixes that are local, reversible and clearly mechanical, such as wiring an existing check.
- Write everything else as a proposal with its evidence and a recommended choice, and name it in the report.
- Never write a rule with an unconfirmed inferred reason. Never treat silence as approval.

## Cases to cover

- A new lesson contradicts an old one.
- A one-off versus a pattern. Repeated nudges are the strongest signal.
- A stated preference versus one you inferred.
- A quiet, costly mistake that ranks below a loud, cheap one.
- One session over-weighting its own topic.
- Too many rules, or rules nobody reads.
- A check exists but is not wired up.
- A skill that never loads, or loads for the wrong requests.
- An agent following the description instead of the body.
- A rule that passes the tests only because it fits the test cases.

## Red flags

- Add a line to the instruction file. Usually wrong. Look for a check or a reviewer standard first.
- The rule is obviously clear. Clear to you is not clear to an agent. Test it.
- It is just a small edit to the skill. Edits need the same test as new skills.
- I will test it if problems come up. Problems mean agents already failed.
- Write all the rules now. Show the list first, then write only what was approved.
- A generic improvement with no moment in the record behind it. Drop it.
- Padding a list to reach three. Write fewer.
- Streamline it, as an instruction. Agents cut what they can see, which is length. Test behavior, not length.

## Check

- Every proposed change cites a moment in the record and names its level.
- No duplicate or conflicting rule remains. Each rule has a reason that is stated or confirmed.
- The user saw the exact diff, file and position, before shared files changed.
- For a skill, a run without it failed, runs with it pass, and no new excuse appeared on the last round.
- The case that prompted the change was rerun in a fresh session and now goes right. See `verify-work`.
