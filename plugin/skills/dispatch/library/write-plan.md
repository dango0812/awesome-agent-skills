# write-plan

Breaks work into small tasks that each end with a check.

## Core

- A plan is good when a fresh agent with no memory of this chat could carry it out.
- One plan, one deliverable, with success stated as something you can run.
- Cut thin vertical slices. Each task works alone and ends with a check.
- Every requirement maps to a task, and nothing is in the plan that nobody asked for.

## Before the tasks

- One plan, one deliverable. Unrelated goals get separate plans.
- Read the code the plan touches and follow the patterns already there.
- Check the official docs for any API you are not sure about. Do not plan from memory.
- State success as something you can run. A test, a command, a page that shows the result.

## Slice

- Cut vertical slices. Each task delivers a thin working path through every layer it needs and can be shown or tested alone.
- Size a task to fit one fresh context. If describing it takes the word and twice, split it.
- An enabling refactor goes first, as a task of its own.
- Mark what blocks what. Tasks with no shared files and no blocking edge can run in parallel. See `split-work`.

## Write each task

- What it delivers, in the words of the user.
- The files to create or change.
- Steps as single actions. Write the failing test, run it, write the code, run it, commit.
- The check. The command to run and the output that means it passed.
- Acceptance criteria as a checklist.

## Review the plan before building

- Every requirement maps to a task and every task maps to a requirement.
- Names, types and signatures match across tasks.
- Edge cases, failure paths and the data model are covered.
- Nothing is in the plan that the request did not ask for.

Save the plan as a file where the repo keeps such notes. Keep one progress line per task so a later session can pick it up.
