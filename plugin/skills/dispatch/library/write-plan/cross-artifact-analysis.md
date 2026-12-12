# Cross-artifact analysis

How to read the spec, the plan and the task list together, without changing any of them, and report every gap, duplicate, vague term and conflict with a severity before anyone starts building.

Keywords: consistency check, consistency analysis, cross-artifact analysis, spec plan tasks, requirement coverage, unmapped tasks, duplicate requirements, terminology drift, conflicting requirements, severity, pre-implementation check, read-only analysis, coverage percent, 일관성 분석, 교차 검증, 요구사항 커버리지, 누락 작업, 중복 요구사항, 용어 불일치, 상충 요구사항, 심각도, 구현 전 점검

## Where it sits

The self-review in `plan-templates.md` checks the plan against the spec as you write it. This analysis comes after the task list exists and before the first line of code. It reads all three documents side by side, because most gaps live between them. The spec says one thing, the plan quietly assumes another, and the task list forgets a third. It runs on every plan, small ones included. On a three-task plan it takes minutes.

## The one hard rule, read only

The analysis changes nothing. It reads and it reports. Fixing is a separate step afterward, so the report shows the state the documents were really in, and so nobody edits a spec they do not own on the strength of their own reading.

- For documents you wrote in this task, fix the findings after the report, then run the analysis again.
- For documents the owner or another agent wrote, propose the edits and wait for approval. Headless, leave their documents as they are, write a ruling for each finding in your plan or ledger, and list them in the report.

## Step 1, load only what the checks need

| From | Take |
| --- | --- |
| Spec | The overview, every user story with its priority and scenarios, the functional requirements, the success criteria, the edge cases |
| Plan | The architecture and stack choices, the data model references, the phases, the technical constraints |
| Task list | Each task id, its description, its phase, its parallel mark and the files it names |
| Data model, when one exists | Each entity and field, and its rules, such as maximum length, required or optional, allowed values and validation |
| Project rules, when they exist | Every must and should statement from the repo's standing rules, such as its contributing guide, its agent instructions or its constraints file |

If the spec, the plan or the task list is missing, stop and say which one, and how to produce it. Do not analyze a partial set. A missing optional document, such as the data model, is not a finding. Skip the checks that need it.

## Step 2, build four inventories

Keep these as working notes. Do not paste the documents into the report.

1. Requirements. One key per functional requirement and per buildable success criterion, using its id when it has one, such as `FR-003`. Leave out outcome criteria that are measured after launch, such as fewer support tickets. See `traceability-ids.md`.
2. Stories. Each story and each of its acceptance scenarios.
3. Task map. For each task, the requirements and stories it serves, from the ids it cites or, failing that, from clear matching phrases. Mark each match as cited or inferred.
4. Rules. Each project rule and each data field rule, with where it is defined.

## Step 3, run the six checks

| Letter | Check | What counts as a finding |
| --- | --- | --- |
| D | Duplication | Two requirements that say nearly the same thing. Name the clearer wording to keep. |
| A | Ambiguity | Soft adjectives with no number, such as fast, scalable, secure, intuitive or robust. Placeholders left in, such as to-do notes, question marks or open markers. |
| U | Underspecification | A requirement with a verb but no object or no measurable result. A story whose scenarios do not match its requirements. A task that names a file or component neither the spec nor the plan defines. |
| R | Project rules | Any requirement, plan choice or task that breaks a must rule of the project. A section or quality gate the rules require that is missing. |
| C | Coverage, both ways | A requirement with no task. A task that serves no requirement or story. A buildable success criterion, such as a speed, security or uptime target, with no task to build or measure it. A data field with rules that no task cites from the data model. |
| I | Inconsistency | The same concept named differently across documents. An entity in the plan that the spec never mentions, or the reverse. Task order that contradicts dependencies, such as wiring before the foundation with no note. Two requirements that cannot both hold, such as one naming one framework and another a different one. A task that states a field rule different from the data model. |

For each finding, cite the exact place, such as `spec.md` line 48 to 57 or task `T014`, and one concrete instance. A finding with no location is an opinion. Never report a section as present when you did not find it, and never report it missing when you only skimmed.

## Step 4, grade each finding

| Severity | When |
| --- | --- |
| Critical | It breaks a must rule of the project, a core document is missing, or a requirement that the basic product depends on has no task |
| High | Duplicate or conflicting requirements, a vague security or speed target, an acceptance criterion nobody could test, a field rule cited wrongly or contradicted by a task |
| Medium | Terminology drift, a quality target with no task, an edge case left vague |
| Low | Wording and style, redundancy that does not change what gets built or in what order |

A project rule is not up for debate inside this analysis. A conflict with one is critical, and the fix is to change the spec, the plan or the tasks. If the rule itself should change, that is a separate, explicit decision by the owner, outside this analysis.

## Step 5, write the report

```markdown
## Plan analysis report

| Id | Check | Severity | Where | Finding | Fix |
| --- | --- | --- | --- | --- | --- |
| D1 | Duplication | High | spec.md L48 to L57 | FR-004 and FR-009 both define password rules | Merge into FR-004, withdraw FR-009 |
| C1 | Coverage | Critical | spec.md FR-006 | Export permission check has no task | Add a task in the US1 phase |
| I1 | Inconsistency | Medium | plan.md, tasks.md | Plan says invoice, tasks say bill | Use invoice everywhere |

Coverage

| Requirement | Has a task | Task ids | Note |
| --- | --- | --- | --- |
| FR-001 | yes | T005, T006 | |
| FR-006 | no | | see C1 |

Unmapped tasks: T017 (no requirement or story)

Metrics
- Requirements: 14
- Tasks: 22
- Coverage: 13 of 14 requirements have at least one task (93%)
- Ambiguity findings: 2
- Duplication findings: 1
- Critical findings: 1

Next actions
- Fix C1 before building.
- Medium and low findings can be fixed now or listed as rulings.
```

- Give each finding an id made of its check letter and a number, such as `C1`. Running the analysis again on unchanged documents must give the same ids and the same counts, so findings can be tracked across runs.
- Cap the table at about fifty rows. Summarize the rest by check and severity in one line each, so the report stays readable. Critical and high findings always get their own rows.
- When a data model exists, add a second coverage table, one row per field with rules, its source location, the tasks that cite it, and any mismatch.
- When nothing is wrong, say so plainly and still show the coverage table and the metrics. A clean result with no numbers cannot be checked.

## Step 6, decide what happens next

- Any critical finding blocks building. Fix it first, then run the analysis again.
- High findings are fixed before building too, unless the owner rules otherwise for a stated reason. This set aims to get it right the first time, so a known high finding is not carried into the build.
- Medium and low findings are fixed when the fix is quick. Otherwise each one is written as a ruling with the reason and the cost if wrong, and listed in the report.
- Then offer concrete edits for the top findings, as proposals. Do not apply edits to documents you do not own without approval.

## Headless runs

Run every step. Fix your own documents for critical and high findings, rerun until both counts are zero, and record each fix. For documents you do not own, write rulings instead of edits. A ruling does not lift the block. A critical finding in a document you do not own, such as an owner's spec that breaks a project rule, still stops the build of every task it touches. Build the tasks it does not touch, and put the finding first in the report as the decision the owner has to make. The report shows the first run's numbers and the last run's numbers, so the reader sees what changed.

## Common mistakes

- Editing while analyzing. The report then describes a document that no longer exists.
- Matching tasks to requirements by gut feel, with no ids. Two people get two different coverage numbers.
- Counting a task as coverage because it mentions a word from the requirement. Check that it actually does the work.
- Calling the result clean without showing coverage and counts.
- Reporting fifty low findings and burying the one critical one. Sort by severity.
- Inventing a missing section to analyze it, or reporting a section missing that is there.
- Treating a project rule as a suggestion when the plan breaks it.

## Related

- [traceability-ids.md](traceability-ids.md), traceability, the ids and the coverage script this analysis relies on, and the check of the code against the ids after the build.
- [ambiguity-coverage-pass.md](ambiguity-coverage-pass.md), ambiguity, the earlier pass on the spec alone before planning.
- [plan-templates.md](plan-templates.md), self-review, the lighter check you run while writing the plan.
- [spec-quality-gate.md](spec-quality-gate.md), quality gate, the standards a spec meets before it goes out.
- [constraint-driven-development.md](constraint-driven-development.md), project rules, where the written quality bar comes from.
- [review-eng-findings-and-decisions.md](review-eng-findings-and-decisions.md), severity, scoring a finding and turning it into one decision.
- [executing-a-plan.md](executing-a-plan.md), rulings, where accepted deviations are recorded.
- [../code-review/requesting-review.md](../code-review/requesting-review.md), review, the same outside-read discipline applied to code.
