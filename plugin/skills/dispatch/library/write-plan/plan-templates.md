# Plan templates

The full plan format, the task block with interfaces and steps, what each kind of step must contain, the self-review, and how to hand the plan over for execution.

Keywords: implementation plan, plan template, plan document, task template, interfaces, global constraints, review focus, self-review, plan header, step template, execution handoff, checklist plan, roadmap, 구현 계획, 계획서 양식, 작업 계획, 실행 계획, 계획 템플릿, 로드맵, 계획 검토

## Who the plan is for

Write for a capable engineer who has never seen this codebase or this spec. They write good code in the project's language once they know the exact interface and the exact test, and they make a sensible choice wherever the plan leaves one open. What they cannot know is what you decided. Which files, which names and signatures, which values from the spec, which tests prove each task. Write those down, as small tasks, and nothing more.

A plan is the set of decisions the builder cannot make alone. Two failures sit on either side.

- Too little. Lines that decide nothing, such as TBD, handle edge cases, add appropriate validation, write tests for the above, or a type no task defines.
- Too much. A plan longer than the code it describes has written the code. Give signatures, test names and assertions, not function bodies.

## Full plan, for a multi-task build

Save it where the repo keeps plans, with a dated name such as `docs/plans/2026-12-08-invoice-export.md`, unless the owner or the repo says otherwise.

````markdown
# <Feature> implementation plan

For the executor: work the tasks in order. Steps use checkboxes so progress can be tracked.

Goal: <one sentence on what this builds>
Architecture: <two or three sentences on the approach>
Stack: <key languages, libraries and versions>
Spec: <path to the spec this plan argues from; executors read both>

## Global constraints
<The project-wide requirements from the spec, one line each, values copied exactly.
Version floors, dependency limits, naming and copy rules, platform requirements.
Every task inherits these without repeating them.>

## Review focus
<Up to five inputs or failure modes the spec implies that no task's tests exercise,
most likely to hurt a user first. One line each, naming the input and the behavior
a reasonable person would expect. Then add a test for each line to the task that owns
the code. An empty section means you checked and found none.>

## Risks
| Risk | Impact | Mitigation |
| --- | --- | --- |

## Open questions
## Not in scope
<One line each, with the reason.>

---

### T001: <behavior it delivers, in the user's words>

Covers: <the requirement, story and success criterion ids it serves, such as FR-003, US1/AC2>

Files
- Create: `src/export/csv.ts`
- Change: `src/routes/invoices.ts` lines 40 to 62
- Test: `tests/export/csv.test.ts`

Interfaces
- Consumes: <exact names and signatures from earlier tasks>
- Produces: <exact names, parameter and return types later tasks rely on>

- [ ] Step 1. Write the failing test, in `tests/export/csv.test.ts`

    test('quotes a field that contains a comma', () => {
      expect(toCsvRow(['a,b', 'c'])).toBe('"a,b",c');
    });

- [ ] Step 2. Run it and confirm it fails
Run `npx vitest run tests/export/csv.test.ts -t "quotes a field"`.
Expected: fails because `toCsvRow` is not exported yet.

- [ ] Step 3. Implement `toCsvRow(fields: string[]): string` in `src/export/csv.ts`
Follow RFC 4180 quoting. One line on the approach only when the signature and the test leave a choice.

- [ ] Step 4. Run it and confirm it passes
Same command. Expected: 1 passed.

- [ ] Step 5. Commit
`git add src/export/csv.ts tests/export/csv.test.ts`
`git commit -m "feat(export): quote CSV fields that contain commas"`

Acceptance criteria (at most three, each pass or fail)
- <criterion> Proven false by: <the observation that would show it is not met>

Verify: <command> and <the output that means pass>
Blocked by: none
````

In a real plan, put each test and command in its own fenced code block with a language tag. The test is indented above only because the whole template sits inside one fence.

The Review focus exists because a spec describes what the software must do, not everything it will meet. The spec's silence on an input is not permission for that input to break the program. Write the list once with the spec open, then give each line its test in the owning task.

## What each kind of step contains

A step is finished when the builder can write exactly one reasonable thing from it. Unambiguous, not exhaustive.

| Step kind | It carries | It leaves out |
| --- | --- | --- |
| Test | the test name and its assertions as code, with the spec's exact values | setup the framework makes obvious |
| Code | the exact signature, the file, and the values the spec pins | the body, unless an algorithm or exact copy is not fixed by the signature and tests |
| Verify | the command and the output that means pass | commentary |
| Reference to another task | a pointer to that task's Interfaces block | a repeat of that task's code |

## Light plan, for a few tasks

When the work is a handful of tasks in one sitting, a lighter form is enough.

```markdown
# Implementation plan: <name>

Source spec: <path, or none>

## Overview
One paragraph.

## Architecture decisions
- <decision and why>

## Tasks

### Phase 1: Foundation
- [ ] T001 <title> (<the ids it serves, such as FR-001, US1>)
  - Acceptance: <what must be true>
  - Verify: <test command, build, or manual check>
  - Files: <paths>
  - Depends on: none
  - Size: S
- [ ] T002 ...

### Checkpoint: foundation
- [ ] Tests pass, build is clean

### Phase 2: Core features
- [ ] T003 ...

### Checkpoint: core
- [ ] The end-to-end flow works

### Phase 3: Polish
- [ ] T005 ...

### Checkpoint: complete
- [ ] Every acceptance criterion met
- [ ] Ready for review

## Risks and mitigations
| Risk | Impact | Mitigation |
| --- | --- | --- |

## Open questions
```

Task block for a tracker or a todo file.

```markdown
## T001: <short title>
Covers: <the ids it serves, such as FR-001, US1/AC2>
Description: one paragraph on what it achieves.
Acceptance criteria:
- [ ] <specific, testable>
Verification:
- [ ] Tests pass: <the repo's focused test command>
- [ ] Build succeeds: <the repo's build command>
- [ ] Manual check: <what to look at>
Dependencies: <task ids, or none>
Files likely touched: <paths>
Estimated scope: XS, S, M, L
```

For a small change that needs no file at all, state a brief plan in the reply, one line per step with its check. See `goal-driven-execution.md`.

## Self-review before handing it over

Run this yourself with the spec open. It is a checklist, not a second agent.

1. Spec coverage. For each requirement in the spec, point to the task that implements it, by id. Add a task for every gap. A task whose covers line is empty serves nothing, so cut it or name what it serves. See `traceability-ids.md`.
2. Step scan. Every step lets the builder write exactly one reasonable thing. A line that decides nothing is a gap. A function body the signature and tests already determine is a transcript. Fix both.
3. Names and types. The names, signatures and property names used in later tasks match what earlier tasks define. `clearLayers()` in task 3 and `clearFullLayers()` in task 7 is a bug.
4. Review focus. For each input class or failure mode the spec implies, some task's tests exercise it. The five most likely to hurt a user that nothing covers go in the Review focus section, each with its test added to the owning task.
5. Proportion. Compare the plan's length with the spec's. Several times longer, or mostly code blocks, means it is a transcript. Replace bodies with signatures, test names and assertions, and check each step is still unambiguous.

Fix what you find in place and move on. No second pass is needed for these fixes. Once the task list exists, run the read-only check across the spec, the plan and the tasks before building. See `cross-artifact-analysis.md`. The deeper review, with an outside reader, is described in the plan review topics listed in [index.md](index.md).

## Hand the plan over

Share the path and ask the owner to read it.

- If they already said how it should be executed, ask only whether the plan captures what they want, wait for their answer, then execute that way.
- Otherwise ask them to review it and choose how to execute, with your recommendation and one sentence of reason drawn from the plan itself. How much the tasks depend on each other's interfaces, how many there are, and what a shipped mistake would cost.

| Way to execute | How it works | Good for |
| --- | --- | --- |
| A subagent per task | A fresh builder per task and a fresh reviewer before the next task starts, then a review of the whole branch | The most thorough. Many tasks with tight interfaces, or a costly mistake. Costs a fresh context per task and per review. |
| Inline | You build every task in this session, then one fresh reviewer on the strongest model checks the whole branch | Cheapest and fastest. Mostly independent tasks. Runs well on a mid-tier model, since the plan carries the design. |

Headless, pick one using the same reasoning and state the choice and the reason in the report. See `executing-a-plan.md` for inline execution and `split-work` for the subagent form.

## Related

- [task-breakdown-and-sizing.md](task-breakdown-and-sizing.md), task sizing, how big each task in the template should be.
- [traceability-ids.md](traceability-ids.md), task ids, the id scheme behind the task heading and the covers line.
- [cross-artifact-analysis.md](cross-artifact-analysis.md), self-review, the fuller read-only check once the task list exists.
- [executing-a-plan.md](executing-a-plan.md), execution, running the plan written here.
- [definition-of-done.md](definition-of-done.md), acceptance criteria, the bar under each task's criteria.
- [spec-templates.md](spec-templates.md), spec, the document the plan argues from.
- [goal-driven-execution.md](goal-driven-execution.md), step and verify, the brief plan form for small work.
- [../test-first.md](../test-first.md), failing test, the red then green order every task follows.
- [../split-work.md](../split-work.md), subagent per task, the other way to execute.
- [../split-work/task-loop-and-reports.md](../split-work/task-loop-and-reports.md), execution handoff, running the plan with a fresh agent per task.
- [../brainstorm/decision-tree-grilling.md](../brainstorm/decision-tree-grilling.md), plan review, stress-testing the plan's decisions before building.
