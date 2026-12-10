# Lean code topic index

Lists every lean-code topic file, what it covers and when to open it, so you open only the files the task needs.

Keywords: lean code, minimal change, write code, change code, refactor, simplify, API design, migration, prototype, tech debt, 코드 작성, 최소 변경, 리팩터링, 단순화, 마이그레이션, 기술 부채

## How to use this folder

- Start from the hub card [lean-code](../lean-code.md) for the core rules and the step order. Open topic files for the full detail of the step you are on.
- Most code changes need two files: [scope-and-reach](scope-and-reach.md) to frame the change and [choosing-the-approach](choosing-the-approach.md) to pick the smallest correct way to build it. Add the file for the kind of work: slices, interfaces, refactors, migrations, ports, prototypes or audits.
- Snippets marked as run were executed on Windows with Node 24.13, Python 3.12, Git 2.55, TypeScript 7.0, dependency-cruiser 18.9, FastAPI 0.166 with slowapi 0.1.10, and SQLite. Anything marked not run (browser behavior, React components, PostgreSQL behavior) is stated from official docs.
- Headless default when nobody answers. Take the narrowest reading that fully meets the goal, never cut what the hub lists as never cut, and state the chosen reading in the report.

## Files

| File | Covers | Open when | Keywords |
| --- | --- | --- | --- |
| [scope-and-reach.md](scope-and-reach.md) | Framing a change, assumptions, the reach map with confidence tags and risk labels, non-goals, surgical diffs, the noticed-but-not-touching list, repairing a whole feature, self-review of the diff | Starting any change to existing code, or a diff that keeps growing | scope, reach map, blast radius, surgical change, non-goals, 영향 범위, 최소 변경 |
| [choosing-the-approach.md](choosing-the-approach.md) | The ladder from needing nothing to minimum code, what is never cut, confirming APIs exist, choosing a dependency, build or buy, comparing technologies, proof of concept | Before writing new code, adding a package or picking a technology | yagni, reuse, standard library, dependency choice, build vs buy, 라이브러리 선택, 기술 선정 |
| [worked-examples.md](worked-examples.md) | Before and after examples with tested fixes: deep clone, grouping, number formatting, query strings, dialog, infinite scroll, debounce, countdown, email check, CSV sum, rate limit | Wanting a concrete model of lean code, or checking a common lean rewrite for traps | structuredClone, Object.groupBy, Intl.NumberFormat, debounce, rate limit, 과잉 설계, 예제 |
| [implementation-slices.md](implementation-slices.md) | Thin vertical, contract-first and risk-first slices, keeping the build green, story size, running a whole plan, pressure to skip slices, feature flag kinds, lifecycle, ramps and stable buckets | Building anything that spans several files or layers | vertical slice, incremental, feature flag, rollback, kill switch, 점진적 구현, 기능 플래그 |
| [interfaces-and-contracts.md](interfaces-and-contracts.md) | Hyrum's law, contract first, errors and status codes, boundary validation, resource design, pagination, API style, breaking changes, versioning, idempotency keys, type patterns, a worked brief | Adding or changing an endpoint, export, props or any public surface | API design, error format, pagination, versioning, idempotency, API 설계, 멱등성 |
| [refactoring-safely.md](refactoring-safely.md) | The behavior boundary, characterization tests, one move at a time, parallel change, branch by abstraction, codemods past about 500 lines, replacing tests | Restructuring code without changing behavior | refactor, behavior preserving, codemod, branch by abstraction, 리팩터링, 동작 보존 |
| [simplification.md](simplification.md) | Five principles, signal tables, the process, over-simplification, traps, a fully tested example, protected blocks, finding code worth sharing | Making working code easier to read, or hunting duplication | simplify, readability, dead code, duplication, guard clause, 단순화, 가독성 |
| [module-design.md](module-design.md) | Deep modules, seams and adapters, deepening by dependency category, design it twice, architecture survey cards, enforcing boundaries with dependency-cruiser, architecture patterns, system design outline | Adding a module or service, hard-to-test code, an architecture review or a system design | deep module, seam, ports and adapters, dependency-cruiser, system design, 모듈 설계, 아키텍처 |
| [domain-modeling.md](domain-modeling.md) | Building domain language, glossary format, multiple contexts, decision records (when, formats, superseding), why comments and gotchas, checking docs for drift | Fuzzy terms, a hard-to-reverse decision, or docs near changed code | glossary, ubiquitous language, ADR, decision record, doc drift, 용어집, 의사결정 기록 |
| [migrations-and-deprecation.md](migrations-and-deprecation.md) | Deciding to deprecate, the process with a worked API example, zombie code, migration patterns, expand and contract for schemas, batched backfills, data reconciliation, runbook and rollback, flag and integration removal | Retiring an API, library or feature, or changing a schema or moving data | deprecation, schema migration, backfill, strangler, reconciliation, 마이그레이션, 지원 중단 |
| [porting-and-modernizing.md](porting-and-modernizing.md) | Assessing a port, capped slices, trunk sync, cutting slices with git, proving slice order, honest parity tests, sharded CI, platform moves, modernizing a stale pull request | A rewrite or language or framework port, or an old PR to rebase | port, rewrite, parity test, range-diff, force-with-lease, 포팅, 레거시 현대화 |
| [prototyping.md](prototyping.md) | Picking logic or UI, shared rules, a single-file logic demo over a pure module, UI variants on the real page with a switcher, keeping the answer | A question cheaper to answer by trying than by arguing | prototype, spike, state machine demo, UI variants, 프로토타입, 시안 비교 |
| [debt-and-cost-audit.md](debt-and-cost-audit.md) | Whole-repo audit with six finding kinds and a four-part finding format, the shortcut ledger, stale flags, debt categories, ranking formulas, paydown planning, enforcement levels, honest savings | Auditing a repo, listing debt or stale flags, planning debt paydown | tech debt, audit, debt ledger, stale flag, WSJF, 기술 부채, 코드 감사 |

## Related

- [lean-code](../lean-code.md) for the hub, the core rules and step order this folder expands.
- [write-plan index](../write-plan/index.md) for planning, specs, tickets and plan reviews before code.
- [code-review](../code-review.md) for review, judging a diff someone else wrote.
- [test-first](../test-first.md) for tests, the test that each lean change leaves behind.
- [verify-work](../verify-work.md) for verification, proving the change works before reporting.
