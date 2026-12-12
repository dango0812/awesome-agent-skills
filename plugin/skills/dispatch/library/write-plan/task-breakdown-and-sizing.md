# Task breakdown and sizing

How to decompose an approved spec into ordered, right-sized tasks with checkpoints, and where to record them.

Keywords: task breakdown, work breakdown, wbs, task sizing, estimate scope, dependency order, checkpoints, file structure, step granularity, parallel tasks, todo list, task list, plan mode, 작업 분해, 업무 분할, 태스크 크기, 작업 순서, 체크포인트, 일정 추정, 할 일 목록, 계획 수립

## When to use it

- A spec or clear requirements exist and need to become buildable units.
- A task feels too large or too vague to start.
- Work will be spread across several agents or sessions.
- Scope has to be explained to a person.
- The order of the work is not obvious.

Skip it for a single-file change with obvious scope, or when the spec already holds well-formed tasks.

## 1. Plan read-only

Before any code, read.

- The spec and the code the change touches.
- The patterns and conventions already in use, and one existing example of each pattern you will copy.
- The dependencies between the parts.
- The risks and the unknowns.

No code during planning. The output is a plan document and a task list.

## 2. Map the files

Before naming tasks, list which files will be created or changed and what each one is responsible for. This is where the decomposition gets decided.

- Each file has one clear responsibility and a clear interface.
- Prefer smaller, focused files. You reason better about code that fits in view at once, and edits to focused files are more reliable.
- Files that change together live together. Split by responsibility, not by technical layer.
- In an existing codebase, follow its patterns. If it uses large files, do not restructure on your own. If a file you must change has grown unwieldy, a split may be part of the plan.

The file map shapes the tasks. Each task should produce a self-contained change that makes sense alone.

## 3. Build the dependency graph

Write down what depends on what, then build from the foundations up.

```text
Database schema
 |-- API models and types
 |    |-- API endpoints
 |    |    `-- Frontend API client
 |    |         `-- UI components
 |    `-- Validation logic
 `-- Seed data and migrations
```

The graph gives the order. The tasks still cut vertically through it, one user-visible behavior at a time. See `tickets-and-vertical-slices.md`.

## 4. Size each task

A task is the smallest unit that has its own test cycle and is worth a reviewer's gate. Draw a boundary only where a reviewer could reasonably reject one task while approving its neighbor. Fold setup, configuration, scaffolding and docs into the task whose deliverable needs them. Every task ends with something you can test on its own.

| Size | Files | Scope | Example |
| --- | --- | --- | --- |
| XS | 1 | one function or one config change | add a validation rule |
| S | 1 to 2 | one component or one endpoint | add an API endpoint |
| M | 3 to 5 | one feature slice | the sign-up flow |
| L | 5 to 8 | a multi-component feature | search with filters and paging |
| XL | more than 8 | too large | split it |

Agents do best on S and M tasks. Break an L or larger task down. Split a task when any of these is true.

- It needs more than one focused session, roughly two or more hours of agent work.
- Its acceptance criteria do not fit in three bullets.
- It touches two or more independent subsystems, such as auth and billing.
- Its title has the word and in it. That is two tasks.

Do not over-split either. A dozen tasks for a three-line change is the most common planning failure. Merge tasks that no reviewer would judge apart.

## 5. Size each step

Inside a task, each step is one action of a few minutes with a result you can check.

1. Write the failing test.
2. Run it and see it fail for the expected reason.
3. Write the smallest code that makes it pass.
4. Run the tests and see them pass.
5. Commit.

A step is complete when the builder can write exactly one reasonable thing from it. See `plan-templates.md` for what each kind of step must contain.

## 6. Order and checkpoint

Arrange the tasks so that

1. dependencies come first,
2. each task leaves the system working,
3. the riskiest task comes early, so it fails fast,
4. a checkpoint follows every two or three tasks.

```markdown
## Checkpoint after tasks 1 to 3
- [ ] All tests pass
- [ ] The app builds with no errors
- [ ] The core user flow works end to end
- [ ] The owner has seen it, when someone is there to look
```

## 7. Mark what can run in parallel

| Kind of work | Parallel? |
| --- | --- |
| Independent feature slices, tests for code that already exists, docs | Safe to run at once |
| Database migrations, changes to shared state, chains of dependencies | Must run in order |
| Features that share an API contract | Define the contract first, then run them at once |

Tasks with no shared files and no blocking edge can run at the same time. See `split-work`.

## 8. Write the plan file and the task list

- The plan document is always a Markdown file, because design decisions, risks and open questions do not fit into tracker items. A common default is `tasks/plan.md`. Follow the repo's own convention first.
- The task list goes to one place, the task list target. The default is a checklist file next to the plan, such as `tasks/todo.md`. If the project's instruction files or the owner name an issue tracker, create one tracker item per task instead, with criteria and verification in the body and the dependencies as tracker links. Checkpoints become tracker items too, or a checklist in the plan when the tracker has nothing similar.
- When tasks live in a tracker, say so in the plan, such as tasks tracked in tracker project X, and keep the plan's task section as an ordered list of item links, not a second checklist. Never scatter tasks across both.
- Create the folder if it does not exist.

### Never overwrite an unfinished plan

Before writing, check whether a plan or task list already exists with unchecked items.

- It is the same work and you were asked to revise it. Update it in place.
- It is different work. Stop and ask. The unchecked items may be mid-build in another session. Do not delete, overwrite or rename it. Offer three ways out, finish the old plan first, discard it explicitly, or write the new plan somewhere else. Headless, write the new plan beside it under a different name and report the conflict.
- The same goes for a tracker. Never bulk-close or delete another plan's open items to make room.

## Red flags

- Starting to build with no written task list.
- A task that says implement the feature, with no criteria.
- No verification step anywhere in the plan.
- Every task is XL.
- No checkpoints between tasks.
- No thought given to dependency order.
- Overwriting a plan that still has unchecked tasks for different work.
- Writing a todo file when the project uses a tracker, or tasks spread across both.
- I can hold it all in my head. Context ends, and a written plan survives compaction and new sessions.
- I will figure it out as I go. Ten minutes of planning saves hours of rework.

## Check

- Every task has acceptance criteria and a verification step.
- Dependencies are named and the order respects them.
- No task touches more than about five files.
- Checkpoints sit between the phases.
- Tasks are recorded in exactly one place.
- No unfinished plan was overwritten.
- The owner approved the plan, or the report says no one was there to approve it.

## Related

- [tickets-and-vertical-slices.md](tickets-and-vertical-slices.md), vertical slice, cutting tasks through every layer.
- [traceability-ids.md](traceability-ids.md), task list, task ids, story phases and the line format that cites requirements.
- [plan-templates.md](plan-templates.md), plan template, the header and task format the breakdown fills.
- [definition-of-done.md](definition-of-done.md), definition of done, the bar every task clears.
- [executing-a-plan.md](executing-a-plan.md), checkpoints, how the tasks are carried out and recorded.
- [../split-work.md](../split-work.md), parallel tasks, running independent tasks with subagents.
- [../handoff.md](../handoff.md), plan file, how a written plan survives the end of a session.
- [../split-work/when-to-split.md](../split-work/when-to-split.md), parallel tasks, grouping parts and when to keep them in one context.
