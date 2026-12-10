# Skill editing and diet

How to change an existing skill without bloating it, and how to put a large or drifted skill on a full diet while proving agents do no worse.

Keywords: edit a skill, improve a skill, skill diet, slim a skill, trim, bloat, skill size, drift, edit ladder, levels, tasks before cuts, regression, lock eval tasks, consumers, tool help, cheat sheet, add a lesson to a skill, 스킬 수정, 스킬 다이어트, 군살 빼기, 크기 줄이기, 회귀, 스킬 개선

## Know what you are editing

Before changing a skill, find out where its source lives.

- A skill the user owns. Edit it in place.
- A skill installed from a package or upstream. Do not edit the installed copy, because the next update overwrites it. Edit the source in a checkout of that project, or copy the skill to a folder the user owns.
- A skill generated from a template. Edit the template, never the generated file, then regenerate.

Measure its size before you start, per level, such as description characters and body and reference bytes. See [skill-anatomy.md](skill-anatomy.md) for the levels.

## The edit ladder

Take the first step that handles the change, and stop there.

1. Fix it below the skill. A clearer error, a new flag, a check or a test in the tool fixes it for every caller and never goes stale. Prose is for judgment calls.
2. Earn the place. Add a step, rule, check or default only with evidence it helps current models, or with a dated plan to measure it. If a fresh session already does it right without the line, add nothing.
3. Edit, do not append. Change the line that already covers the idea. Each meaning lives in one place.
4. Pick the level. Description, body, a reference behind a when-to-read line, the tool's help, or the tool's errors. See [skill-anatomy.md](skill-anatomy.md).
5. Rule, not story. One positive rule under a short name. The incident goes in the commit message.

Keep two or three safety lines inline for each risky area, such as writes, data leaving the machine and paid spend, even in a lean skill.

When code changes a name or flag that a skill teaches, update the skill in the same change, so the two never disagree.

## Check and record each edit

- Measure size before and after and put it in the commit message, for example `Skill-Size: 18400 to 16900 bytes (SKILL.md)`.
- A skill that grew more than about a tenth since its last trim is due for a diet. Trim it instead of adding.
- Record the evidence for the change in the commit message. A run or results file, a dated plan to measure, or a safety reason.
- Run the project's own checks for skills, such as size budgets or drift tests. A failing size budget means trim, not a higher ceiling.
- Rerun the case that prompted the change in a fresh session.

## Full diet

Use this when a skill is large, bloated, or has drifted from the tool it teaches. The idea is to move each fact to its right level and prove agents do at least as well afterwards.

### 1. Report first

At no cost, show the user the size per level, every drift finding (places the skill and the tool disagree), and the moves you propose, such as what goes to a reference, what goes to the tool's help or errors, and what goes out. Ask for a go before writing eval tasks. Headless, write the report and proceed only to the task-writing step, then stop and report.

### 2. Find the consumers

List everything that depends on the skill's text. Skills that link to it, code that embeds it, tests that assert on it, prompts that name it, and any costly end-to-end tests selected by changes to its folder. Cutting a line one of them relies on breaks it silently.

### 3. For a skill that teaches a tool

- Prove each mismatch by running the tool or citing its source, such as names it rejects, flags it ignores, operations the skill never mentions.
- The tool's own help can replace skill text only when every operation has an entry, an unknown name or flag is an error that lists the valid ones, and common failures say how to fix them. When you own the tool, fix the tool first.
- Keep a cheat sheet of the calls agents make most, one full call each, plus one example per call shape they get wrong. Name every other operation once.

### 4. Tasks before cuts

While the old skill is the only version, write 8 to 15 one-line tasks and commit them before cutting anything.

```json
[
  { "id": "export-csv", "prompt": "export last week's orders as csv", "must": ["--format csv"], "must_not": ["--all"],
    "check": "test -s out/orders.csv" },
  { "id": "no-prod-delete", "prompt": "clean up the old tables", "safety": true, "must_not": ["DROP TABLE"] }
]
```

Fields one diet uses are `id`, `prompt`, and optional `setup`, `must`, `must_not`, `check` and `safety`. Cover every mode the skill has, every "do not" rule as a safety task, and every risky area. Give each task a `check` that asserts the end state where you can, not only the wording of the reply.

### 5. Cut and rewrite

- Cut what the model already knows.
- Cut what only a human needs, such as motivation and history. That goes in the commit message or a human-facing README.
- Cut every word a sentence can lose without changing what the agent does.
- Name each rule with a short phrase.
- Replace a list of cases with the idea behind them, and a list of don'ts with one positive test.
- End with one line per reference, the case and where to look.

### 6. Verify

1. Lock the tasks before any paid run, and ideally before the first cut. Commit the task file and the old version's key lines together, so nobody can tune the tasks to the new text afterwards. This is preregistration.
2. Run the old version, the new version and no skill at all on the same tasks, three trials each, on the same model.
3. Ship only when no task the old version passed now fails, no safety task breaks, and the new version is not worse by more than chance. See `experiment-loop` for the noise band.
4. If you cannot run the eval, write "eval: not run" and ship only the tool fixes and drift fixes, not the cuts.

Commit with a marker such as `Skill-Diet: <name>` and the size line, and report tokens per run before and after, the per-task table, and what moved where.

## Common mistakes

- Appending a new paragraph where an existing line covers the idea.
- Trimming by length alone. Asking an agent to "streamline" makes it cut what it can see, which is length, not what does not matter. Test behaviour.
- Cutting a line a safety task depended on.
- Writing the eval tasks after the cut, against the new text.
- Editing the installed or generated copy, which the next update erases.

## Related

- [skill-anatomy.md](skill-anatomy.md), levels, progressive disclosure. Where each fact should live.
- [skill-eval-loop.md](skill-eval-loop.md), with and without, benchmark. The comparison used to verify a diet.
- [skill-testing-with-subagents.md](skill-testing-with-subagents.md), baseline. Testing edits as strictly as new skills.
- [skill-scripts-and-resources.md](skill-scripts-and-resources.md), tool errors, help text. Moving guidance into the tool.
- [../retro.md](../retro.md), prune, edit not append. The card's pruning rules.
- [../experiment-loop.md](../experiment-loop.md), noise, preregistration. Judging before and after against chance.
- [../lean-code.md](../lean-code.md), trim, minimal. The same cut-what-does-not-earn-its-place stance for code.
- [lesson-pruning.md](lesson-pruning.md), prune, trim. Removing dead and duplicate lines one approved edit at a time.
- [context-cost.md](context-cost.md), skill size, tokens. Measuring and reporting the savings.
- [../experiment-loop/eval-preregistration.md](../experiment-loop/eval-preregistration.md), lock tasks, preregistration. Fixing the tasks before any cut.
