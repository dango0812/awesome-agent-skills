# Checking work against the definition of done

How to check a change, a feature or a release against its done criteria, item by item, with the proof each item needs. The list itself lives in the `write-plan` card.

Keywords: definition of done, dod, done criteria, done check, acceptance criteria check, release checklist, feature complete, ready to merge, ready for ship, exit criteria, quality gate, 완료 정의, 완료 조건 확인, 인수 조건 검증, 릴리스 체크리스트, 출시 준비, 머지 준비

## Where the list is

The standing done list, how it differs from acceptance criteria, and how to write criteria that can fail are in `../write-plan/definition-of-done.md`. Read it there. This file is about checking work against it. A task is done only when its own acceptance criteria are met and the standing list holds. Either alone leaves work that only looks finished.

If the project has its own definition of done, in a contributing guide, a pull request template or the project's instructions, use that one. If it has none, use the standing list from `write-plan` and say so in the report.

## The proof each item needs

| Done item | Proof |
| --- | --- |
| Every acceptance criterion met | One line per criterion with its own check, marked proven, reasoned, failed or not checked |
| Runs and behaves as intended | The real thing exercised now, a request, a command, a browser flow, not only compiled or type checked |
| New behavior has tests that fail without it | Each new test seen red with the change reverted and green with it |
| No regressions | The full suite run now, with counts, compared with the count before the change |
| Edge cases and error paths handled | The case list walked, including the worst-case inputs that apply |
| Intent is clear, no duplicated logic, no dead code or debug output | The diff read from top to bottom for leftovers, a search for `console.log`, `print(`, `debugger`, `TODO` added by you |
| Scope stayed inside the task | `git diff --stat` read, every file explained |
| Lint and format pass | The project's lint and format commands, exit 0 |
| Works with the rest of the system | An integration path run, not only the unit in isolation |
| Migrations, config and flags accounted for | Migration applied and rolled back on a copy, new config keys documented, both flag states tried |
| Backward compatibility considered | Old clients or old data tried against the new code, or the break named and announced |
| Docs updated | The changed docs read, their commands run and links checked |
| Security reviewed for untrusted input, auth and data | Hostile inputs tried on each new entry point, auth tried with a missing and a wrong-owner identity |
| Observability for new critical paths | The new log line, metric or trace seen while running the path |
| Rollback path exists for anything risky | The rollback written down, and tried when it is cheap to try |
| A person reviewed it where the project requires that | The review recorded, or the item listed as waiting |

## Per change

Check before you tick a task off.

1. Acceptance criteria, each with its proof.
2. The correctness and quality parts of the standing list.
3. The focused tests for the changed area, then the full suite, the build, the type check and the linter, all on the final code.
4. The diff read once more as a reviewer would read it.

## Per feature

Everything per change, for each change in the feature, then the following.

1. The whole user journey of the feature, end to end, on every surface it touches, a browser, an `API`, a `CLI`, a job.
2. Integration and documentation items of the standing list.
3. The states around the main flow, empty, one, many, loading, error, slow network, signed out.
4. Worst-case data on the screens and endpoints the feature adds. See `worst-case-inputs.md`.

## Per release

The whole standing list is the floor. Then the following.

1. The full suite, the build and every declared check on the exact revision that will ship, not a nearby one. Record the revision.
2. A `QA` pass of the changed areas and the core flows. See `qa-process.md`.
3. Migrations run forward and back on a realistic copy.
4. A rollback plan written, with who runs it.
5. Known issues listed with their severity, and each one either fixed or accepted by name by someone who can accept it.
6. Deployment gates on top of this. See `ship-it`.

A release is ready only when the checks are green at that exact tree. Hand off with one line that names the revision, says green, and lists any lanes that did not run here, such as device tests or platform tests that only the pipeline runs.

## Rules

- The bar does not move with the deadline. Change the definition of done on purpose, with a reason, never to let a late change through.
- Tests pass is not a synonym for done. Docs, regressions and a real run are part of it.
- Unverified work is not done, even if it is finished.
- An item that cannot be checked here is reported as not checked with the reason, never as done.
- In a headless run, check every item you can, mark the rest, and state which done list you used.

## Related

- [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md), definition of done, the standing list and acceptance criteria themselves.
- [../write-plan/constraint-driven-development.md](../write-plan/constraint-driven-development.md), quality gate, turning the bar into commands with numbers.
- [verification-gate.md](verification-gate.md), done, the gate before the word done.
- [stop-conditions.md](stop-conditions.md), done criteria, declaring the outputs and blocking done until they exist.
- [evidence-by-claim.md](evidence-by-claim.md), acceptance criteria check, the proof for each kind of claim.
- [qa-process.md](qa-process.md), release checklist, the `QA` pass before a release.
- [code-health-checks.md](code-health-checks.md), quality gate, running lint, types, tests and dead code checks together.
- [../ship-it.md](../ship-it.md), ready for ship, the deploy gates on top of this list.
