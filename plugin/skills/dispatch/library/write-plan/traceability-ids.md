# Traceability ids

How to give user stories, requirements, success criteria, tasks and findings stable ids, so every task traces to what was asked and every ask traces to a task, a test and a commit.

Keywords: traceability, traceability matrix, requirement ids, requirement numbering, user story id, functional requirements, success criteria, task ids, acceptance scenarios, given when then, story priority, independent test, coverage check, 추적성, 요구사항 추적, 추적 매트릭스, 요구사항 번호, 사용자 스토리 번호, 작업 번호, 성공 기준, 인수 시나리오, 우선순위

## Why ids

A plan is checked by matching. Every requirement needs a task and every task needs a requirement. Matching by prose fails quickly, because the same thing gets described three different ways across the spec, the plan and the task list. A short id that never changes makes the match exact, lets a script count it, and lets a commit, a test name or a review finding point at the exact line it serves.

## The id scheme

| Kind | Form | Lives in | Example |
| --- | --- | --- | --- |
| User story | `US1`, `US2` | Spec | `US1` Export invoices (P1) |
| Acceptance scenario | `US1/AC2` | Spec, under its story | Given a draft invoice, when I export, then it is skipped |
| Functional requirement | `FR-001` | Spec | `FR-003` Fields that contain a comma are quoted |
| Success criterion | `SC-001` | Spec | `SC-002` 95% of exports of 10,000 rows finish in under 2 s |
| Task | `T001` | Task list or plan | `T014` Quote fields in `src/export/csv.ts` |
| Checklist item | `CHK001` | A review checklist | `CHK007` Every error state has a message |
| Finding | Category letter and number | An analysis or review report | `C3` for the third coverage finding |

If the project already numbers requirements another way, keep its scheme. The rules below matter more than the letters.

## Rules that keep ids stable

1. Assign an id once and never change it. A renamed requirement keeps its number.
2. Never reuse a number. A dropped requirement stays in the list with the word withdrawn, the date and the reason on its line, so old commits and tests still resolve. Strike it through too if you like, but keep the word, since the coverage script below skips lines that carry it.
3. New items take the next free number, even when they belong in the middle of the list. Order in the file is for reading. The number is for reference.
4. Pad to three digits, so `FR-010` sorts after `FR-009` in every tool.
5. Task ids follow execution order when the list is first written. After that they are fixed too. A task added later gets the next free number and a note on where it runs.
6. One id, one thing. A requirement that says two things gets split into two ids at once, while nothing refers to it yet.

## User stories with priority and an independent test

Write each story so it could ship alone and still be worth something to a user. That is what makes `US1` alone a minimum viable product and lets later stories land one at a time.

```markdown
### User story 1, export invoices to CSV (priority P1)

A bookkeeper exports this month's invoices to open in a spreadsheet.

Why this priority: month-end closing is blocked without it.

Independent test: export a month with three invoices and open the file
in a spreadsheet. Three rows appear with the right totals.

Acceptance scenarios
1. US1/AC1. Given three sent invoices in March, when I export March,
   then the file has a header row and three data rows.
2. US1/AC2. Given a draft invoice in March, when I export March,
   then the draft is not in the file.
```

- Order stories by priority, P1 first. P1 is the one the release cannot ship without.
- The independent test says how to show the story works with no other story built.
- Acceptance scenarios use given, when and then, one observable result each. Number them so a test name can cite `US1/AC2`.

## Requirements and success criteria

- A functional requirement states one behavior the system must have, testable as pass or fail. `FR-004` Users can reset their password by email.
- When a requirement is still open, keep the id and mark the gap in the text, such as `FR-007` Keep user data for `[open: retention period]`. The `ambiguity-coverage-pass.md` topic settles it.
- A success criterion is a measurable outcome seen from the user or the business, with a number, and no framework or database in it. Users see search results in under one second, not the cache hit rate is above 80%. The number can then be checked whatever the design turns out to be.
- Split success criteria into two kinds. Buildable ones need work in this release, such as a load test, a timing check or a security audit step, and they need tasks. Outcome ones are measured after launch, such as support tickets falling by half. Tag those `[outcome]` so coverage checks skip them, and say in the spec who measures them and when.

## Tasks that cite what they serve

Each task line carries its id, a parallel marker when it can run alongside others, the story it belongs to, the requirement ids it serves, and the exact file.

```markdown
- [ ] T001 Create the export module skeleton in src/export/index.ts (enables US1)
- [ ] T005 [P] [US1] Write the failing quoting test in tests/export/csv.test.ts (FR-003)
- [ ] T006 [US1] Quote fields in src/export/csv.ts (FR-003, depends on T005)
- [ ] T009 [US1] Time a 10,000 row export in tests/export/perf.test.ts (SC-002)
```

- `[P]` only when the task touches different files from every unfinished task and depends on none of them.
- Setup and foundation tasks name what they enable, such as enables `US1`, `US2`, so nothing in the list traces to nothing.
- A task with no file path, no id and no story is not a task yet. Write it out.
- Tests come first in each story and must fail before the code is written. See `test-first`.

When the plan uses the full task block from `plan-templates.md`, put the id in the heading, such as `### T006: quote fields that contain a comma`, and add a line `Covers: FR-003, US1/AC2`.

### Data rules cite their single source

When a data model document defines a field and its rules, such as its maximum length, whether it may be empty, its allowed values or its validation, the task that implements the field cites it as `data-model.md` with the exact `Entity.field`, instead of copying the rule.

- A mention of the field in a task that cites the data model for some other field is not a citation of this one.
- A bare field name, a reference to the whole document or entity, or a citation that only a test task makes does not count either. At least one task that builds the field has to cite it.
- A task may narrow a rule and must say that it narrows it. It never contradicts the source. A task that says the remark can be 500 characters when the model says 200 is a defect.
- Two fields with the same name on different entities are different fields.

## Ordering by story

Group the task list so each story can be built, tested and shown alone.

1. Setup. Project structure and tools.
2. Foundation. What every story needs, such as the schema or auth. No story work starts until this is done, so keep it as small as you can.
3. One phase per story, in priority order. Inside a story, tests first, then models, then services, then endpoints or screens, then wiring. End each phase with a checkpoint that runs that story's independent test.
4. Polish. Work that touches several stories, such as docs, cleanup and hardening.

With this layout you can stop after `US1` and ship a working product, or hand `US2` and `US3` to two builders at once after the foundation lands. See `split-work`.

## The traceability matrix

Keep one table, in the plan or beside it, that the analysis and the final review read.

```markdown
| Id | Kind | Tasks | Tests | Status |
| --- | --- | --- | --- | --- |
| US1 | story P1 | T005 to T009 | export.e2e: US1 independent test | built |
| FR-003 | requirement | T005, T006 | csv.test: quotes a field with a comma (FR-003) | built |
| SC-002 | success, buildable | T009 | perf.test: 10,000 rows under 2 s (SC-002) | open |
| SC-004 | success, outcome | none | measured 30 days after launch by support lead | not in this release |
```

Put the id in test names and commit messages, such as `feat(export): quote comma fields (FR-003)`. Then a search for `FR-003` finds the spec line, the task, the test and the commit.

## A quick coverage script

This checks the two directions of the matrix for a spec and a task list in the formats above. It lists stories, requirements and buildable success criteria with no task, tasks that cite nothing, tasks that cite an id the spec does not define, and task ids used twice. It reads tasks in either form, a checklist line or a plan heading such as `### T001:` with its `Covers:` line. It exits with 1 when anything is wrong. It was run with Node 24 on sample files with Windows and Unix line endings, including the story and task examples above, a withdrawn requirement and a plan in the full task block form.

```js
// Usage: node trace-check.mjs <spec.md> <tasks-or-plan.md>
import { readFileSync } from 'node:fs';

const [specPath, tasksPath] = process.argv.slice(2);
const read = (p) => readFileSync(p, 'utf8').replace(/\r/g, '');
const idPattern = /\b(US\d+|FR-\d{3}|SC-\d{3})\b/g;
const idsIn = (text) => [...text.matchAll(idPattern)].map((x) => x[1]);

// Requirements: every id the spec mentions, minus withdrawn lines
// and success criteria tagged [outcome].
const required = new Set();
for (const line of read(specPath).split('\n')) {
  if (/withdrawn/i.test(line)) continue;
  const story = line.match(/user story (\d+)/i);
  if (story) required.add('US' + story[1]);
  for (const id of idsIn(line)) {
    if (id.startsWith('SC-') && line.includes('[outcome]')) continue;
    required.add(id);
  }
}

// Tasks: checklist lines (- [ ] T001 ...) or plan headings (### T001: ...)
// followed by a Covers: line.
const cites = new Map();
const problems = [];
let current = null;
for (const line of read(tasksPath).split('\n')) {
  const m = line.match(/^\s*- \[[ xX]\] (T\d{3})\b(.*)$/) || line.match(/^#{2,4} (T\d{3})\b(.*)$/);
  if (m) {
    const [, task, rest] = m;
    if (cites.has(task)) problems.push(`${task} is used twice`);
    else cites.set(task, new Set());
    for (const id of idsIn(rest)) cites.get(task).add(id);
    current = line.startsWith('#') ? task : null;
  } else if (current && /^covers:/i.test(line.trim())) {
    for (const id of idsIn(line)) cites.get(current).add(id);
  } else if (/^#{1,4} /.test(line)) {
    current = null;
  }
}

const covered = new Set();
for (const [task, refs] of cites) {
  if (refs.size === 0) problems.push(`${task} traces to no requirement`);
  for (const id of refs) {
    if (!required.has(id)) problems.push(`${task} cites ${id}, which the spec does not define`);
    covered.add(id);
  }
}
for (const id of required) if (!covered.has(id)) problems.push(`${id} has no task`);

const met = [...required].filter((id) => covered.has(id)).length;
const pct = required.size ? Math.round((100 * met) / required.size) : 100;
console.log(`requirements ${required.size}, tasks ${cites.size}, coverage ${pct}%`);
for (const p of problems) console.log(p);
process.exitCode = problems.length ? 1 : 0;
```

Story headings are found by the words user story and a number, in any case. Any spec line with the word withdrawn is skipped, so a task that still cites a withdrawn id shows up as citing an undefined one. Scenario ids such as `US1/AC2` count toward their story only. Adjust the patterns if your project numbers things another way. The script checks ids, not meaning. A task that cites `FR-003` and does something else passes it. The reading in `cross-artifact-analysis.md` catches that.

## After the build, check the code against the ids

When the tasks are done, walk the matrix again against the code itself, not against the checkboxes. A ticked box is a claim, not evidence. For every story scenario, requirement, buildable success criterion and plan decision, look at the code and the test that should prove it, and sort each gap into one of four kinds.

| Gap | Meaning | Usual severity |
| --- | --- | --- |
| Missing | Nothing in the code does it | High, critical when it blocks a P1 story |
| Partial | Something exists but does not meet the requirement fully | High on a core requirement, medium or low otherwise |
| Contradicts | The code does something the spec or a project rule forbids | Critical when it blocks a P1 story or breaks a project rule, high otherwise |
| Unrequested | The code does something nobody asked for | Medium when its reason is unclear, low otherwise |

Each gap becomes a new task with the next free id, citing the id it closes, appended after the existing tasks. Never rewrite, renumber or delete the earlier tasks, since the ledger and the commits refer to them. Unrequested code gets a task to justify it or remove it, never a silent delete. When nothing is left, change nothing and report that the build matches. Keep this check to the files the plan and tasks name, plus what a search for each requirement's concepts turns up.

## Related

- [cross-artifact-analysis.md](cross-artifact-analysis.md), traceability, the read-only check that uses these ids before building.
- [ambiguity-coverage-pass.md](ambiguity-coverage-pass.md), requirement ids, open markers on ids and new requirements from answers.
- [spec-templates.md](spec-templates.md), user stories, the spec formats these ids number.
- [plan-templates.md](plan-templates.md), task ids, the task block that carries the covers line.
- [task-breakdown-and-sizing.md](task-breakdown-and-sizing.md), task list, sizing and parallel marks for the tasks that carry ids.
- [executing-a-plan.md](executing-a-plan.md), ledger, where finished task ids and their commits are recorded.
- [definition-of-done.md](definition-of-done.md), success criteria, the standing bar under each criterion.
- [../verify-work/evidence-by-claim.md](../verify-work/evidence-by-claim.md), requirements met, what counts as proof that an id is really done.
- [../split-work.md](../split-work.md), parallel tasks, handing stories to builders once the foundation lands.
