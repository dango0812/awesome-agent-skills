# Choosing the level of a fix

How to decide whether a lesson becomes a check, a tool change, a pointer, a reviewer standard, a skill or a line in the instruction file, and which file each belongs in.

Keywords: fix level, guardrail, lint rule, pre-commit hook, ci check, automated check, navigation pointer, coding standards, reviewer, instruction file, agents.md, claude.md, steering file, tool economy, information access, mechanical rule, judgment call, 수정 단계, 자동 검사, 린트 규칙, 코딩 표준, 지침 파일, 가드레일, 리뷰어

## The ladder

Ask of each candidate what would have prevented it, and stop at the first level that handles it.

| Level | Fits | Examples |
|---|---|---|
| 1. A check | A mechanical rule. A fixed syntax pattern, a banned call, an import shape, where a file must live | A custom lint rule, a type, a test, a pre-commit hook, a CI job |
| 2. A tool or a source | The agent lacked a good tool or could not see something | Clearer error messages, a better flag, logs written to a file the agent can read, read-only access to a service, a script that replaces a costly sequence of calls |
| 3. A pointer | A slow hunt for a file or a fact | One line where the agent looks first, naming the file and when to open it |
| 4. A reviewer standard | A judgment call | A rule in the coding standards the reviewer reads |
| 5. A skill or card | A technique that was not obvious and will be reused across projects | Never for a one-off, a project convention, or anything a check can enforce |
| 6. A line in the instruction file | Mostly navigation | Last, because every session pays for every line and each line dilutes the others |

## Mechanical or judgment

Classify the violation before choosing.

- Mechanical means a machine can decide it. A fixed pattern, a banned API, an import shape, a file-location rule. It gets a deterministic check. Build the check rather than write the rule. Pick whatever the repo's language and existing guardrails make cheapest, such as a custom rule in the linter it already runs, a new pre-commit hook, or a new CI job.
- Judgment means no check can stand in for a person. Consistency across files, matching the style around it, whether a name reads well. It goes in the coding standards for the reviewer.

A check can fail the build. A sentence can only be ignored.

## Look at what exists first

1. Read the repo's own check command. The `lint`, `check`, `typecheck` and `test` scripts, the build tool's tasks, the CI workflow, any pre-commit setup.
2. A check that exists but is not wired into a hook or CI, or is quietly broken, is the finding. Wire or fix it before inventing a new one.
3. A repo with no guardrail at all, no pre-commit hook and no CI job running lint, types or tests, is a finding in itself.
4. Try a new check against the whole repo before it blocks anything. Fix or allow-list the existing hits, then turn it on.
5. A check that fires all the time on good code trains people to ignore it. Narrow it or remove it.

## Why the reviewer holds the standards

Work goes through two stages, building and review.

- The builder carries the most context pressure. It explores, writes code and debugs failures, so every rule loaded into its context competes with the task.
- The reviewer carries the least. It gets a diff, needs no exploration, and often writes no code. It sees the change with fresh eyes.

So standards that need judgment belong with the reviewer, not in the builder's always-loaded instructions.

## Which file holds what

| File | Read when | Use it for |
|---|---|---|
| The always-loaded instruction file (`CLAUDE.md`, `AGENTS.md` or the tool's equivalent) | Every turn of every session in the repo | Very sparingly. Mostly pointers to other files |
| The user's global instruction file | Every session in every repo | Only what holds everywhere for this person |
| The coding standards file, such as `CODING_STANDARDS.md` | During review | Judgment calls. Once it passes about 1,000 lines, move detail into docs and leave pointers |
| Docs | When a pointer sends the agent there | Reference material. Look for an existing doc before writing a new one |
| Skills or cards | When their description matches the task, or when the user calls them | Reusable techniques and user-invoked commands. See `writing-for-agents.md` |

When the instruction file is large, look at each line and ask whether it should be a check, a coding standard, or a pointer to a doc instead.

## Worked choices

| What happened | Level chosen | Why not higher |
|---|---|---|
| The agent imported from an internal path twice | A lint rule banning that import path | Mechanical, so a check wins |
| The agent spent ten minutes finding where routes are defined | One pointer line in the instruction file | No check can help navigation |
| The reviewer let a mismatched error format through | A rule in the coding standards | Judging consistency across files needs a reader |
| The agent could not see why the dev server crashed | Write the dev server output to a log file and point at it | An information gap, not a behavior gap |
| The agent ran the full test suite to check one file | Document the single-file test command next to the scripts, or add a script | A tool fix, cheaper than a rule |

## Related

- [session-harvest.md](session-harvest.md), shares automated checks and navigation. Where the candidates come from.
- [lesson-writing.md](lesson-writing.md), shares instruction file. How to word a rule once it has a level.
- [lesson-pruning.md](lesson-pruning.md), shares instruction file and checks. Keeping the files and checks lean over time.
- [writing-for-agents.md](writing-for-agents.md), shares context pointer. How to word the pointer or skill this picks.
- [../code-review.md](../code-review.md), shares coding standards and reviewer. How the reviewer applies the standards.
- [../lean-code.md](../lean-code.md), shares lint rule. Keeping the code and its tooling small.
- [../split-work/postmortems-and-lessons.md](../split-work/postmortems-and-lessons.md), shares check or rule. Choosing a check over a rule after a bad merge.
- [skill-anatomy.md](skill-anatomy.md), shares skill. What a skill holds once level 5 is chosen.
- [learning-loop.md](learning-loop.md), cheapest durable form. Moving a lesson up the ladder when it comes back.
