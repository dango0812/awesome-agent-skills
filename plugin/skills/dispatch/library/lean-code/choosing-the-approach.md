# Choosing the approach

How to pick the smallest correct way to build something, from not building it at all up to new code, and how to judge a dependency, a build-or-buy choice or a new technology.

Keywords: approach ladder, yagni, reuse, standard library, stdlib, native platform, built-in, dependency choice, add a package, build vs buy, total cost of ownership, TCO, license, vulnerability, technology evaluation, invented API, hallucinated method, 접근 방식, 라이브러리 선택, 의존성 추가, 표준 라이브러리, 직접 구현, 도입 검토, 기술 선정

## When to open this

Open it after the change is framed (see [scope-and-reach](scope-and-reach.md)) and before you write the first new function, add a package, or propose a new service, framework or vendor.

## The ladder

Walk these rungs in order and stop at the first one that fully works, correct on edge cases and in the right place in the architecture. Write down which rung stopped you. "Rung 3, `Intl.NumberFormat` covers compact numbers" is a one-line note in the report.

| Rung | Question | If yes |
|---|---|---|
| 0. Need nothing | Does this need to exist? Is the behavior already there? | Skip it. Name what you skipped in one line. |
| 1. Reuse | Does this codebase already have a helper, component, service or pattern for it? | Use it the way the nearby code does. Extend it in the layer that owns it. |
| 2. Standard library | Does the language's standard library do it? | Use it directly. |
| 3. Platform | Does the browser, runtime, operating system or database do it? | Use the platform feature. |
| 4. Installed dependency | Does a package already in the lockfile do it? | Use it, at the installed version. |
| 5. One line | Can it be one line a reader understands at a glance? | Write the one line inline. |
| 6. Minimum code | None of the above. | Write the least code that works, where the invariant belongs, with its upgrade path noted. |
| Refactor rung | The existing structure blocks a clean place for the change. | Do the restructure the task needs, as its own step. See [refactoring-safely](refactoring-safely.md). |

Sources order rungs 2 to 4 slightly differently. This file keeps the standard library before the platform and the platform before an installed dependency, because each step down that list adds something the team must keep upgrading. One exception wins over the order. If the project has its own component for the job, use it before the native one. A house date picker beats a raw `<input type="date">` when the rest of the app uses the house one.

### What each rung looks like in practice

- **Rung 0.** "Add a retry setting" when nothing calls it with more than one value. "Cache this" when nobody measured it as slow. A vague request like "build me a dashboard" gets the smallest version that does the core job, with the skipped parts named.
- **Rung 1.** Search by behavior, not by the name you would choose. Two slug helpers in one repo is how drift starts.
- **Rung 2.** `pathlib`, `itertools`, `datetime`, `csv`, `json` in Python. `Array.prototype` methods, `structuredClone`, `Intl`, `URL` and `URLSearchParams` in JavaScript.
- **Rung 3.** In the browser, `<dialog>`, `<details>`, `IntersectionObserver`, `fetch` with `AbortController`, CSS for layout and transitions. In Node, `node:fs`, `node:crypto`, `node:test`, `fetch`. In the database, a unique constraint instead of a "check then insert" in code, a check constraint instead of a validator that some writers skip.
- **Rung 4.** Read the lockfile, not your memory. A package at version 3 may lack what version 5 has.
- **Rung 5.** One line only if it reads at a glance. A dense one-liner that needs decoding is not short.
- **Rung 6.** No base class for one subclass, no interface with one implementation, no config file for one value, no "for later" hooks. Leave a comment if the shortcut has a known limit.

```js
// shortcut: in-memory map, move to the shared cache when a second process reads it
const seen = new Map();
```

That comment shape, `shortcut: <the limit>, <when to upgrade>`, is what [debt-and-cost-audit](debt-and-cost-audit.md) greps for later.

### Optimize the whole system, not the line count

The goal is the least total complexity, not the fewest lines changed. A coherent change across three layers beats a cramped patch in one file that duplicates a guard or puts logic where it does not belong. Reuse a fitting abstraction rather than contorting code to avoid one. Fix the cause in the shared code once, rather than patching each caller.

### What the ladder never cuts

Simplicity never removes these, even when the request did not mention them.

- Validation at trust boundaries, including responses from third-party services.
- Authorization and other security checks.
- Error handling that prevents data loss or silent corruption.
- Accessibility in UI code.
- Calibration that real hardware needs.
- Migration and rollback safety, concurrency protection, and compatibility for existing callers.
- Tests the task requires, and anything the owner asked for.

One source says to add no error handling the user did not ask for. The hub's Core wins over it: unrequested handling for impossible cases goes, handling that prevents data loss stays.

### New logic leaves a check behind

Lean code without its check is unfinished. New non-trivial logic (a branch, a loop, a parser, anything touching money or security, a new script) leaves one small test or an assert-based self-check. Trivial changes need none. Test design itself belongs to `test-first`.

## Never call what you have not confirmed

The cheapest-looking line is expensive if it calls something that does not exist. Before you write any import, method call or flag, you should be able to say "this exists in the version installed here".

1. List every API surface in the code you are about to write: imports, calls, constructors, options.
2. Check each against the installed version. Read the type definitions or the package's own docs for that version, or run a one-line probe.
3. If you cannot confirm one, say so in the code or the report rather than guessing, and prefer a longer correct call over a short wrong one.

Common traps.

- Names borrowed from another language. `path.combine` is .NET; Node has `path.join`. `fs.readFileLines` does not exist in Node.
- Names from a sibling library. `read_csv` is pandas; Python's `csv` module has `csv.reader` and `csv.DictReader`.
- Framework twins. Flask's `render_template` against Django's `render`. `useForm` is react-hook-form, not React. Express `app.listen` against `http` `server.listen`.
- Deprecated calls that still work today and break on the next upgrade.
- Version floors. `fs.openAsBlob` exists on Node 24 (checked here with `typeof fs.openAsBlob`). One source dated it to Node 20; the Node docs list it as added in 19.8.0. Check the docs for the floor rather than trusting a remembered number.

Probes that answer "does this exist here" in seconds.

```bash
node -e "console.log(typeof require('node:fs').openAsBlob)"
npm ls <package>                 # installed version, and who pulled it in
python -c "import csv; print([n for n in dir(csv) if 'read' in n.lower()])"
```

## Choosing a dependency

Add a package only when rungs 0 to 3 failed and the code you would write is more than a few lines with real edge cases. Never add one for a few lines. When you do add one, check these and write the answers in the report.

| Check | How | Red flag |
|---|---|---|
| Does it do the job | read its docs for the installed version | you need to wrap or patch it to fit |
| Size and weight | `npm ls --all` before and after, bundle size for frontend code | dozens of new transitive packages for one function |
| Maintenance | `npm view <pkg> time.modified version`, open issues, release history | no release in a long time with open security issues |
| Deprecated | `npm view <pkg> deprecated` | a deprecation note, often naming the replacement |
| License | `npm view <pkg> license` | a license the project cannot ship |
| Vulnerabilities | `npm audit`, `pip-audit`, or the ecosystem's equivalent | known issues with no patched version |
| Engines | `npm view <pkg> engines` | needs a runtime newer than the project's |

An example from a real registry check: `npm view left-pad deprecated` prints a note to use `String.prototype.padStart()`. That is rung 2 answering a dependency question.

The registry commands above were run in a scratch project with npm on Node 24. `pip-audit` was not installed and was not run.

### Build, buy or adopt

For bigger choices (a search engine, a payments provider, a feature-flag service), weigh three options.

| Option | Fits when | Hidden costs |
|---|---|---|
| Build | it is a core differentiator, the needs are unusual, the skills are in-house, nothing fits | development time, upkeep, security duty, docs, training |
| Buy | the function is commodity, needs are standard, time matters, good options exist | customization limits, lock-in, integration work, cost that grows with scale |
| Open source | a strong community exists, the team can run and patch it | support, security duty, upgrades, integration work |

Default rule from the sources: buy unless it is core to the product or no option meets about 70 percent of the needs. Treat the 70 percent as a heuristic, not a measured threshold.

Wrap a bought or adopted service behind a small interface you own when you will need a test double for it, or when switching is a real prospect. A provider plus an in-memory test version are two adapters, which makes the seam real (see [module-design](module-design.md)).

### Comparing technologies

When the choice is between frameworks, databases or platforms, run a short structured comparison.

1. **Requirements.** Functional needs, non-functional needs (load, latency, security, compliance), and constraints (budget, team skills, timeline, existing stack).
2. **Candidates.** Find options, then drop the ones that fail a hard constraint before scoring anything.
3. **Weighted criteria.** Pick weights that sum to 100 and score each option. A typical split puts about 40 percent on technical fit, 30 on business fit and 30 on operations, or spreads weight across performance, scalability, developer experience, ecosystem, learning curve, documentation, community and enterprise readiness. The weights and point scales are judgment calls. Say so in the write-up.
4. **Confidence.** If the top two scores are within about 5 points out of 100, the scores do not decide it. Look at the one or two criteria that matter most, or run a proof of concept.
5. **Total cost of ownership.** Count one-time costs (licenses, training, migration, setup) and yearly costs (renewals, hosting that grows with use, support, maintenance hours). Compare against the current state as a baseline over the same horizon, often three to five years. Hosting that grows at rate `g` costs `base * (1 + g) ^ (year - 1)` in a given year.
6. **Ecosystem health.** Release cadence, number of active maintainers, who backs it, how fast security fixes ship, and how many people ask and answer questions about it. Star counts and download counts are weak signals. Prefer release and fix history.
7. **Security.** Known vulnerabilities over the last year and the last three years, their severity, and the average time to a patch.
8. **Lock-in.** List the proprietary features you would use, estimate the cost of leaving, and name a portable fallback.
9. **Decide and record.** Write the choice, the trade-offs you accepted, the risks and their mitigations as a decision record. See [domain-modeling](domain-modeling.md) for the format.

### Proof of concept

When the comparison is close or a key risk is untested, run a time-boxed proof of concept. Keep it to a few engineers for a few weeks at most, in an isolated environment, on representative data. Decide the success criteria before starting: core use cases shown, performance targets met, integration points exercised, security needs checked. End with a short report and a recommendation of proceed, stop or investigate further. Code from it is throwaway. See [prototyping](prototyping.md).

### Decision traps

- Choosing by committee until the answer pleases nobody.
- Analysis that never ends. Set a decision date.
- Picking a tool to learn it, or because it is new.
- Rejecting outside solutions by reflex, or adopting proprietary ones without a way out.
- Solving a scale problem you do not have yet.
- Not writing down why.

## Common mistakes

- Skipping rung 1 because searching feels slower than writing.
- Adding a dependency for one function, then wrapping it in a class.
- Picking the rung that gives the fewest lines even when it is wrong on an edge case. Between options of equal size, take the one that is correct on edge cases.
- Trusting a remembered API from another version or another language.
- Treating scoring sheets as proof. They structure a judgment; they do not replace it.

## Related

- [scope-and-reach](scope-and-reach.md) for framing, the step before choosing.
- [worked-examples](worked-examples.md) for the ladder in practice, each rung shown on real code.
- [source-driven-development](../write-plan/source-driven-development.md) for version-correct APIs, grounding calls in the docs of the installed version.
- [module-design](module-design.md) for seams and adapters, when wrapping a dependency is worth it.
- [debt-and-cost-audit](debt-and-cost-audit.md) for shortcut comments, how the ledger finds them later.
- [alternatives](../brainstorm/alternatives.md) for comparing approaches, laying out options before a choice.
- [porting-and-modernizing](porting-and-modernizing.md) for framework migration, when the chosen technology replaces an old one.
