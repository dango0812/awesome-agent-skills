# write-plan

Turns an agreed goal into a spec and a plan of small checked tasks, then carries the plan out faithfully.

## Core

- A plan is good when a fresh agent with no memory of this chat could carry it out without making a design decision.
- One plan, one deliverable, with success stated as commands you can run and the output that means pass.
- Cut thin vertical slices. Each task works alone, touches about five files at most and ends with a check.
- Every requirement maps to a task, every task to a requirement, and nothing is in the plan that nobody asked for.
- Each acceptance criterion fails on the code as it is today. A criterion that is already true proves nothing.
- While executing, follow the plan and record every deviation as a ruling with what, why and the cost if wrong.

## Topics

The folder `write-plan/` holds the full working detail. Its [index](write-plan/index.md) lists every file with its keywords. Open the ones that match the request.

- [spec-writing.md](write-plan/spec-writing.md), before writing any spec. The scope check and capability map, the question phases, assumptions, test seams and the six areas.
- [spec-templates.md](write-plan/spec-templates.md), when you need the shape. Project spec, user-story spec, backlog issue, epic, audit and delta spec.
- [traceability-ids.md](write-plan/traceability-ids.md), when numbering stories, requirements, success criteria and tasks. Priorities, independent tests, the task line, the matrix, a coverage script and the check after the build.
- [ambiguity-coverage-pass.md](write-plan/ambiguity-coverage-pass.md), after the spec draft and before the plan. Ten categories rated clear, partial or missing, questions ranked by impact times uncertainty, about five asked with a recommendation.
- [spec-quality-gate.md](write-plan/spec-quality-gate.md), before a spec or issue goes out. Quality standards, anti-patterns, the executability score, and the content and secret checks.
- [research-before-planning.md](write-plan/research-before-planning.md), at the start of any plan. Code, history and primary sources, and briefing a research agent.
- [source-driven-development.md](write-plan/source-driven-development.md), before writing framework code. Versions, the exact official page, citations, fetched pages as data.
- [tickets-and-vertical-slices.md](write-plan/tickets-and-vertical-slices.md), when breaking work into tickets. Tracer bullets, blocking edges, the frontier, expand, migrate and contract.
- [task-breakdown-and-sizing.md](write-plan/task-breakdown-and-sizing.md), when decomposing into tasks. File map, sizing table, checkpoints, parallel work, where the list lives.
- [plan-templates.md](write-plan/plan-templates.md), when writing the plan file. Full and light plans, what a step contains, the self-review and the execution handoff.
- [cross-artifact-analysis.md](write-plan/cross-artifact-analysis.md), once the task list exists and before building. A read-only check of spec, plan and tasks for gaps, duplicates, vague terms and conflicts, graded by severity.
- [definition-of-done.md](write-plan/definition-of-done.md), when setting criteria or calling work done. The standing checklist against per-task criteria.
- [constraint-driven-development.md](write-plan/constraint-driven-development.md), when no quality bar is written or an agent keeps lowering it. Numbers, commands, placement, ratchets, defaults.
- [floor-guard.md](write-plan/floor-guard.md), to enforce the floor in a hook or CI. A tested diff checker and its contract.
- [wayfinding-large-work.md](write-plan/wayfinding-large-work.md), for work bigger than one session. A map of decision tickets, fog of war, out of scope.
- [executing-a-plan.md](write-plan/executing-a-plan.md), when you build from a plan yourself. Ledger, rulings, completion contract, final review and fix pass.
- [implementing-from-spec.md](write-plan/implementing-from-spec.md), to build tickets with subagents. Integration branch, frontier, spawning from a spec, the builder contract.
- [goal-driven-execution.md](write-plan/goal-driven-execution.md), when a request is vague or a small task needs a brief plan. Worked examples of verifiable goals.
- [lean-code-worked-examples.md](write-plan/lean-code-worked-examples.md), to judge how small a task or diff should be. Before and after examples.
- [review-ceo-premise-and-scope.md](write-plan/review-ceo-premise-and-scope.md), before reviewing a written plan as a founder would. Standing directives, system audit, premise challenge, reality rows, dream state and alternatives.
- [review-ceo-scope-modes.md](write-plan/review-ceo-scope-modes.md), when deciding how big a plan should be. Expand, cherry-pick, hold or cut, and the scope summary.
- [review-ceo-decisions-and-approval.md](write-plan/review-ceo-decisions-and-approval.md), whenever a review must ask, record or apply a choice. The decision ledger and one question at a time.
- [review-ceo-review-sections.md](write-plan/review-ceo-review-sections.md), while reviewing a plan section by section. Architecture, error paths, threats, data flow, tests, performance, rollout and design.
- [review-ceo-outputs-and-report.md](write-plan/review-ceo-outputs-and-report.md), when finishing a plan review. Outside voice, registries, tasks, the report and the exit gate.
- [review-ceo-autoplan-pipeline.md](write-plan/review-ceo-autoplan-pipeline.md), when asked to run every plan review in one automatic pass. Decision principles, phases and consensus tables.
- [review-ceo-autoplan-gate.md](write-plan/review-ceo-autoplan-gate.md), at the final approval gate of an automatic review, or when it runs unattended.
- [review-ceo-question-tuning.md](write-plan/review-ceo-question-tuning.md), when there are too many questions. What not to ask, preferences and the question log.
- [review-eng-scope-challenge.md](write-plan/review-eng-scope-challenge.md), first in an engineering review of a plan, diff or path. Target, review record, context, scope challenge and the complexity gate.
- [review-eng-architecture-and-quality.md](write-plan/review-eng-architecture-and-quality.md), for the architecture, code quality and performance sections. Design it twice and the design red flags.
- [review-eng-tests-and-failure-modes.md](write-plan/review-eng-tests-and-failure-modes.md), to review the tests in a plan. Coverage diagram, test value bar, e2e or unit, QA plan and failure table.
- [review-eng-findings-and-decisions.md](write-plan/review-eng-findings-and-decisions.md), to score a finding, prove it and turn it into one approved decision.
- [review-eng-outputs-and-report.md](write-plan/review-eng-outputs-and-report.md), to close an engineering review. Parallel lanes, completion summary, report, readiness and recovery.
- [review-eng-devex-investigation.md](write-plan/review-eng-devex-investigation.md), for a plan with a developer-facing surface. Principles, time to hello world, persona, benchmark and journey.
- [review-eng-devex-passes.md](write-plan/review-eng-devex-passes.md), after that first step, to run the eight developer experience passes and write the scorecard.
- [review-eng-agent-ready-errors.md](write-plan/review-eng-agent-ready-errors.md), to design or score error messages that agents and people can act on.
- [review-eng-devex-hall-of-fame.md](write-plan/review-eng-devex-hall-of-fame.md), for examples and anti-patterns per pass, measurement frameworks and the agent skill checklist.

## When to use

- Use it when the work spans several files or modules, takes more than about 30 minutes, involves an architectural choice, or will cross sessions or agents.
- Use it to execute a plan someone else wrote.
- Skip the written spec when the decided work fits in one sitting. Go straight to the plan or the work, but still write acceptance criteria. Two lines are fine.
- Skip all of it for a typo or a one-line fix.
- If the what or the why is still open, go to `brainstorm` first.

## 1. Decide the shape

1. One request that bundles capabilities you could test or ship separately gets split first. Signs are distinct users or data, acceptance criteria that fall into groups, or a part you could cut without rewriting the rest.
2. For a split, write a capability map. A table of module id, responsibility and what it depends on, plus a build order. No cycles. Two modules that need each other are one module. The interface lives in the spec of the module that provides it.
3. Then spec, plan and build one module at a time, in dependency order. Each plan must produce working, testable software on its own.

## 2. Research before you plan

1. Read the code the plan touches, its tests and one existing example of each pattern you will copy. Follow what is there.
2. Check recent history on those paths, reverts included. Check that the base branch has not already fixed or built this.
3. Read exact versions from the dependency files. For any API you are not sure of, fetch the official page for that version, not the home page. Authority runs from official docs, to the official changelog, to web standards references. Forums, blog posts and your memory are pointers, never the source. See `research`.
4. For each new pattern, piece of infrastructure or concurrency approach, ask whether the platform has it built in, what current practice is and what the known pitfalls are. Prefer the built-in and explain any departure.
5. Probe that every command, flag and endpoint you will rely on exists on the target. Run its help.
6. When docs and the code disagree, show both options, the modern pattern and consistency with the codebase, and do not pick silently. When no doc covers it, label the claim unverified, from memory.

## 3. Write the spec

1. List your assumptions first, so they can be corrected before anything is built.
2. Answer five questions without hand-waving. Who is affected, what happens today (checked, not assumed), what should happen, why now, and how we will know it is done.
3. Lock scope. What is out, each with a one-line reason. Which files, tables, services and endpoints are touched. The smallest version that still delivers. Failure modes and how to roll back.
4. Turn vague words into numbers. Faster becomes a target such as page content under 2.5 seconds. With no number available, write unknown and how to measure it.
5. Check the converse of every one-way rule. If the rule says only when X, ask whether X must cause Y or whether doing nothing satisfies it.
6. Name the test seams. Prefer seams the code already has and as few as possible, ideally one, at the highest level that works.
7. Write boundaries in three lists. Always do, ask first, never do.
8. When the deciding was done earlier, record the decisions and do not reopen them. A line in the spec that the owner never said is a defect.
9. Keep decisions and contracts, such as schemas and API shapes, in the spec. Keep paths and signatures in the plan. When a decision changes later, update the spec first, then the code. New ideas mid-build go to a deferred list. The current version does not grow.

## 4. Write the plan

1. Plan read-only. No code yet.
2. Map the files first. One responsibility per file, and files that change together live together.
3. Build the dependency graph and order the work from the foundations up. A refactor that makes the change easy comes first, as its own task.
4. Slice vertically. Each task is a thin path through every layer it needs that you can demo alone. Ask what you could show when it is done. No answer means a horizontal slice.
5. A wide mechanical change that breaks many call sites is the exception. Add the new form beside the old, migrate callers in batches that each keep the build green, then delete the old form.
6. Size each task. It is the smallest unit with its own test cycle that a reviewer could reject while approving its neighbor. Fold setup, config and docs into the task that needs them. One or two files is small, three to five is medium, more than eight is too big. Split a task that needs more than one focused session, more than three acceptance criteria, touches two independent subsystems, or has and in its title.
7. Do not over-split. Many tasks for a three-line change is the most common planning failure. Merge them.
8. Put the riskiest task early so it fails fast. Add a checkpoint every two or three tasks where the tests pass, the build is clean and the core flow works end to end.
9. Mark what blocks what. Tasks with no shared files and no blocking edge can run in parallel. Two tasks that touch one shared file, such as a registry or a type, need a blocking edge or names fixed in advance. See `split-work`.
10. Write every task with the template below.
11. Keep it in proportion. A plan longer than the code it describes has written the code. Give signatures, test names and assertions, not function bodies, unless an algorithm or exact wording is not fixed by the tests.
12. Save the plan where the repo keeps such notes, with the spec path in its header. Never overwrite an unfinished plan for different work. It may be mid-build in another session. Ask, or headless, save beside it.

## Templates

Plan header.

- Goal in one sentence. Architecture in two or three sentences. Stack. Spec path.
- Global constraints. Version floors, dependency limits, naming and copy rules, copied verbatim from the spec. Every task inherits them.
- Review focus. Up to five inputs or failure modes the spec implies that no test covers yet, most likely first. Each gets a test in the task that owns the code. Empty means checked and found none.
- Risks with mitigation, open questions, and not in scope with reasons.

Task.

- Task N and the behavior it delivers, in the words of the user.
- Files to create, change by path and line range, and test.
- Consumes, the exact names and signatures from earlier tasks. Produces, the exact names, parameters and return types later tasks rely on.
- Steps as single actions of a few minutes. Write the failing test with the spec's values. Run it and expect this failure message. Implement this signature in this file. Run it and expect a pass. Commit these files with this message.
- Acceptance criteria, at most three, each pass or fail. Under 100 ms on a 10,000 row table, not works well. For each, name the observation that would prove it false.
- Verify, the command and the output that means pass.
- Blocked by, or none.

No placeholders anywhere. TBD, handle edge cases, add validation, write tests for the above, or a type no task defines are gaps. Each step must leave the builder exactly one reasonable thing to write.

## 5. Review the plan before building

1. Coverage. Every requirement points to a task. Add a task for each gap.
2. Names and types match across tasks. clearLayers in one task and clearAllLayers in another is a bug.
3. Scope. Count files and new services. Eight or more files or two or more new services means look for a smaller shape with the same behavior. Flag work that can wait.
4. Premises. List each assumption the plan rests on with its evidence, and count the unverified ones.
5. Design twice when the plan adds a module, boundary or public surface. Sketch a second shape that differs in structure and prefer the one that hides more behind a smaller interface. Watch for shallow modules, one decision spread across several modules, a split by execution order, pass-through methods, state owned in two places, two ways to do one thing, and lists that must be kept in sync by hand.
6. Trace every code path. Where input comes from, what changes it, where it goes, and what goes wrong at each step. Null, invalid, empty, too large, network failure, timeout.
7. Walk the user flows. Double submit, leaving mid-operation, stale data or an expired session, slow network, two tabs at once, and the empty, zero and maximum states. Does the user see a clear error and can they recover?
8. Build a failure table. For each new path, a realistic failure, whether a test covers it, whether it is handled, and whether the user sees it. Untested, unhandled and silent together is a critical gap.
9. Check every branch, both sides of each condition, against existing tests. Mark each path as tested or a gap. A smoke test never counts as coverage.
10. Justify each new test. What behavior it protects, what regression makes it fail, why current tests miss it. A test that breaks under a refactor that keeps behavior is testing the implementation. See `test-first`.
11. Performance. Queries in loops, unbounded queries or caches, missing indexes, whole-file loads, blocking calls without timeouts. Give each a scale or mark it unknown. Never invent numbers.
12. Get an outside read when you can. A fresh reviewer looks only for what you missed, such as gaps, unstated assumptions, a simpler approach, missing steps or wrong order. A reviewer that did not run is missing coverage, never a pass.
13. Fix what the review found, then recommend in one sentence whether to execute alone or split, and why.

## 6. Execute the plan

1. Work on a branch or isolated workspace, never on the main branch without consent.
2. Keep a ledger file whose first line names the plan. One line per finished task with commits and the test command and result. One line per ruling. After a break or compaction, trust the ledger and the history over your memory, and never redo a task marked complete.
3. Before task one, check every pair of tasks where one produces what another consumes. Rule on any mismatch against the spec.
4. For each task, re-read its brief. You remember a summary, not the brief.
5. Follow the steps in order. Watch each test fail before writing code. A test that passes before the code exists is a finding about the test.
6. Run every command and compare its output with the expected line. If it matches, go on. If the code is wrong, find the root cause, see `root-cause`, and never patch output to match. If the plan is wrong, make the smallest change that satisfies the spec and write a ruling.
7. Commit and write the ledger line in the same step. Send long output to a file and read the end.
8. Run without check-ins between tasks. Stop only for something that cannot be undone, a security-sensitive action, a side effect outside the workspace such as a push, a merge or a publish, or a plan so broken that every path is a guess.
9. At the end, a fresh reviewer, or a separate pass of your own if none is available, reads the whole change against the spec and the rulings. Grade each finding by what a user gets if it ships. Critical and important findings get one fix pass, each with a test that fails then passes, then the full suite. Minor ones are listed, not fixed. See `code-review` and `verify-work`.

## Headless runs

- Pick the most reasonable reading of an unclear spec, write it as a ruling and continue.
- Decide mechanical questions silently and log them. Decide close calls of taste, but list them in the report with the alternative.
- Never quietly change a direction the owner stated, even when you think it is wrong. Keep their direction and report the challenge with the reason and the cost if wrong.
- Never add a restriction or cut scope without naming the concrete harm it prevents.

## Cases to cover

- The spec is ambiguous or silent on an input.
- The spec conflicts with the code or with the docs for the installed version.
- The plan turns out wrong mid-task, or a task's output does not match its expected line.
- Work is discovered mid-build. Small and inside the files already touched goes in. Anything else goes to the deferred list with a reason.
- A blocker never lands. Say what can ship without it.
- A test passes before the code exists, or skips silently because a fixture is missing in this checkout.
- A test, threshold, validator or snapshot gets changed. It goes on its own line in the report, first.
- The session ends or compacts halfway. The ledger carries the state. See `handoff`.
- A behavior change outside the plan's own items. List each with old and new behavior.

## Red flags

- It is simple, no spec needed. It still needs acceptance criteria.
- I will hold the tasks in my head. Context ends. Written plans survive.
- Horizontal tasks such as all the models, then all the endpoints. Re-cut into slices you can demo.
- Every task is large, or no task has a verify step. Split and add the checks.
- Implement the feature, as a task. Write what it delivers and how you will know.
- I am confident about this API. Confidence is not evidence. Fetch the page for the installed version.
- The plan is wrong, so I will just do the right thing. Do it and write the ruling.
- Fix the minor findings while I am here. List them. The owner decides.
- The threshold is too strict, so lower it. Fix the code, or ratchet from today's number and say so loudly.

## Check

- Every requirement maps to a task and every task to a requirement.
- Every task has files, interfaces, criteria that fail today, a verify command with expected output and its dependencies.
- Checkpoints exist. Not in scope has reasons. Assumptions and open decisions are listed, none silently defaulted.
- A fresh reader could execute the plan without asking a design question.
- After executing, every named test exists, ran, and its output was read in this session.
- The final report lists every ruling with its cost if wrong, the deferred minor findings, any test or threshold change first, only commands that actually ran with their results, and what could not be verified.
