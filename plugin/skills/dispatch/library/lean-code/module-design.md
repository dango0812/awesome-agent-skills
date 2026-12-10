# Module design

How to shape modules that hide a lot behind a small interface, place seams only where something really varies, compare interface designs before committing, find architecture worth improving, and enforce module boundaries with a tool.

Keywords: deep module, shallow module, module boundary, interface, seam, adapter, ports and adapters, hexagonal architecture, dependency injection, testability, design it twice, architecture review, deletion test, dependency-cruiser, import boundaries, modular monolith, microservices, system design, 모듈 설계, 깊은 모듈, 아키텍처 개선, 의존성 경계, 시스템 설계, 모놀리식, 마이크로서비스

## When to open this

Open it when you are about to add a module, package or service, when a change keeps touching many small files for one concept, when tests are hard to write through the current interface, or when someone asks for an architecture review or a system design.

## Vocabulary

Use these words consistently; a shared vocabulary is half the value.

| Term | Meaning |
|---|---|
| Module | anything with an interface and an implementation, at any scale: a function, a class, a package, a slice across tiers |
| Interface | everything a caller must know to use it correctly: types, but also invariants, ordering rules, error modes, required config, performance traits |
| Implementation | the code inside |
| Depth | how much behavior a caller or test can use per unit of interface it must learn |
| Seam | a place where behavior can change without editing that place; where an interface lives |
| Adapter | a concrete thing that fills a seam (a Postgres repository, an in-memory fake) |
| Leverage | what callers gain from depth: more capability per thing learned |
| Locality | what maintainers gain from depth: change, bugs and knowledge stay in one place |

Measure depth as leverage, not as a ratio of implementation lines to interface lines, which would reward padding. And "interface" here is wider than a language's `interface` keyword or a class's public methods.

## Deep beats shallow

A deep module has a small interface over a lot of behavior. A shallow one has an interface nearly as complex as what it does, so callers learn almost as much as if they wrote it themselves.

When designing an interface, ask: can it have fewer operations, simpler parameters, and hide more inside?

**The deletion test.** Imagine deleting the module. If the complexity disappears with it, it was a pass-through and should go. If the complexity would reappear in every caller, it earns its keep.

**The interface is the test surface.** Callers and tests cross the same seam. If you need to test past the interface to gain confidence, the module is probably the wrong shape.

**One adapter is a hypothetical seam; two make it real.** Do not add a port or an injectable interface unless at least two adapters exist or are about to (usually production plus a test fake). A seam with one adapter is only indirection.

**Internal seams stay internal.** A deep module may be built from small swappable parts that its own tests use. Do not expose them through the public interface just because tests touch them.

### Designing for testability

- Accept dependencies instead of creating them. `processOrder(order, gateway)` can be tested; a function that constructs its own payment client inside cannot, without patching.
- Return results instead of mutating. `calculateDiscount(cart)` that returns a value is easier to test than `applyDiscount(cart)` that changes the cart.
- Keep the surface small. Fewer operations mean fewer tests and simpler setup.

## Deepening a cluster of shallow modules

Classify what the cluster depends on, because the category decides how the deepened module is tested.

| Category | Examples | How to deepen and test |
|---|---|---|
| In-process | pure functions, in-memory state | merge and test through the new interface directly; no adapter |
| Local stand-in exists | an embedded or in-memory database, an in-memory file system | test with the stand-in in the suite; the seam stays internal |
| Remote but yours | your own services, internal APIs | a port at the seam, an HTTP or queue adapter in production, an in-memory adapter in tests |
| Truly external | a payments or messaging vendor | inject it as a port; tests use a fake adapter |

Then **replace the tests, do not layer them.** Write tests against the deepened interface, assert on observable outcomes, and delete the old unit tests on the shallow pieces. Tests that must change when the implementation changes are testing past the interface. Doing the restructure itself safely is in [refactoring-safely](refactoring-safely.md).

## Design it twice

Your first interface idea is rarely the best one. For a module that matters, sketch at least three radically different interfaces before choosing.

1. **Frame the problem.** Write the constraints any interface must meet, the dependencies and their category from the table above, and a rough code sketch that makes the constraints concrete. The sketch is not a proposal.
2. **Generate designs under different constraints.** For example: minimize the interface to one to three entry points; maximize flexibility for many uses; make the most common call trivial; design around ports and adapters. If you can run parallel helpers, give each one constraint and a fresh context; otherwise write them one after another without peeking back.
3. **For each design write:** the interface (types, invariants, ordering, error modes), a usage example, what it hides, its dependency strategy and adapters, and where its leverage is high or thin.
4. **Compare** by depth, by locality and by where the seam sits. Then recommend one, or a hybrid, and say why. Be decisive.

The plan-review version of this step is in [review-eng-architecture-and-quality](../write-plan/review-eng-architecture-and-quality.md).

## Finding architecture worth improving

A survey that proposes deepening candidates, without changing code.

1. **Scope first.** If the owner named an area, use it. Otherwise find hot spots in history, since deepening pays off where code keeps changing:

```bash
git log --since="6 months ago" --name-only --format= | grep -v '^$' | sort | uniq -c | sort -rn | head -30
```

2. **Read the domain glossary and decision records** for the area (see [domain-modeling](domain-modeling.md)). They name good seams and record decisions not to relitigate.
3. **Explore and note friction.** Where does one concept require bouncing between many small modules? Where is an interface as complex as its implementation? Where were pure functions extracted for testing while the real bugs live in how they are called? Where do coupled modules leak across seams? What is untested or hard to test through its interface? Apply the deletion test to each suspect.
4. **Write one card per candidate.** Keep the report outside the repo unless asked.

```text
Candidate: Order intake
Files: src/orders/validate.ts, normalize.ts, price.ts, persist.ts
Problem: callers call all four in a fixed order; two callers skip normalize
Solution: one intake module with submitOrder(input); the four become internals
Benefits: locality (ordering rule lives in one place), leverage (one call),
          tests move to submitOrder and cover the skipped-normalize bug
Before/after: four arrows from each caller, then one arrow to intake
Strength: Strong | Worth exploring | Speculative
Conflicts: contradicts ADR-0007 (kept separate for reuse); worth reopening
           because the reuse never happened
```

Name modules with the domain's words ("the order intake module"), not class names. Only raise a conflict with an existing decision record when the friction is real enough to reopen it.

5. **End with a top recommendation** and stop. Do not propose interfaces yet; ask which candidate to explore. In a headless run, pick the strongest candidate, state that choice in the report, and still stop before changing code unless the task asked for the change.
6. **Then dig into the chosen one.** Walk its constraints, dependencies, the shape of the deepened module, what sits behind the seam and which tests survive, one question at a time (see [decision-tree-grilling](../brainstorm/decision-tree-grilling.md)). Add new domain terms to the glossary as they settle. If the owner rejects a candidate for a reason a future reviewer would need, offer to record it as a decision record so it is not suggested again.

## Enforcing boundaries with a tool

Conventions erode; a check in CI does not. For JavaScript and TypeScript, dependency-cruiser can make each package a deep module: files at the package root are its entry points, and everything in any subfolder is private.

```text
src/packages/<name>/
  index.ts     entry point, import this from outside
  client.ts    a second entry point is fine
  lib/         implementation, private
  tests/       tests and fixtures, private
```

Four rules, all errors:

1. Code outside the packages imports only a package's root files.
2. A package imports only the root files of other packages, and its own files freely.
3. Tests import entry points and their own fixtures, never internals, not even their own package's.
4. No dependency cycles.

```js
// .dependency-cruiser.cjs  (.cjs so it loads in "type": "module" repos)
const ROOT = "src/packages";
const PKG = `^${ROOT}/([^/]+)/`;
const INTERNAL = `^${ROOT}/[^/]+/[^/]+/`;
module.exports = {
  forbidden: [
    { name: "outside-uses-entry-points", severity: "error",
      from: { pathNot: `^${ROOT}/` }, to: { path: INTERNAL } },
    { name: "packages-use-entry-points", severity: "error",
      from: { path: PKG }, to: { path: INTERNAL, pathNot: `^${ROOT}/$1/` } },
    { name: "tests-through-entry-points", severity: "error",
      from: { path: `^${ROOT}/([^/]+)/tests/` }, to: { path: INTERNAL, pathNot: `^${ROOT}/$1/tests/` } },
    { name: "no-cycles", severity: "error", from: {}, to: { circular: true } },
  ],
  options: { doNotFollow: { path: "node_modules" } },
};
```

The `$1` refers to the package name captured in `from.path`, which is what lets a package reach its own internals while outsiders cannot. Do not flatten it into one rule per package.

Setup steps:

1. Detect the package manager from the lockfile and the packages root (`src/packages` if `src/` exists, else `packages`). If a dependency-cruiser config already exists, merge these rules into it instead of overwriting.
2. Install it as a dev dependency and add a `lint:boundaries` script (`depcruise src`). Fold it into the same umbrella command that runs the type check, or tell the owner to add it to CI.
3. Add a small example package whose root file delegates to a file in `lib/`, with a test that imports only the root file.
4. **Prove the rules bite.** Run it clean, add a deep import and watch it fail, revert and watch it pass. A config that never fails is worthless. If it reports zero modules cruised, the parser does not support the project's TypeScript version; `npx depcruise --info` shows what it supports.
5. Document the convention next to the packages and add a one-line pointer from the repo's agent instruction file, so agents find the rule before tripping over it. Prefer several small entry points over one barrel file that re-exports a whole subtree.

Layering rules (which packages may depend on which) are a separate concern; add them once the team agrees on layers.

Verified here with dependency-cruiser 18.9 on JavaScript files: clean run passed, then a deep import from a test, from another package and from app code each failed with the matching rule, a cycle failed `no-cycles`, and the reverted tree passed again. TypeScript projects need `typescript` installed for parsing; that path was not run.

## Choosing an overall architecture

| Pattern | Fits when | Watch out for |
|---|---|---|
| Monolith | one small team, simple domain | everything scales and deploys together |
| Modular monolith | clear domains, one deploy, future flexibility | needs enforced boundaries (above) to stay modular |
| Microservices | several teams that need independent deploys and scaling | network failures, data consistency, operations cost |
| Event-driven | loose coupling, asynchronous work | harder debugging, ordering and duplicate events |
| CQRS, event sourcing | very different read and write needs; full audit history | a lot of extra machinery; rarely needed early |
| Hexagonal, clean architecture | business logic that must outlive frameworks and vendors | more layers and code; keep them only where something varies |
| API gateway | one entry point in front of many services | a single point of failure and a bottleneck |

Default to a modular monolith and extract a service only on evidence: a team blocked on others' releases, a component with very different scaling needs, or a hard isolation requirement. Sources give different team-size cutoffs (roughly up to 5 developers for a monolith, 5 to 15 for a modular monolith, 15 or more for microservices). Treat those as rough guides, not rules.

### A system design outline

When asked to design a system, cover these in order and state assumptions explicitly.

1. **Requirements.** What it does; scale, latency, availability and cost targets; constraints such as team, timeline and existing stack.
2. **Questions that change the design.** Read and write ratio and the expected peak load a year out; tenancy (single, shared or isolated); data sensitivity (public, internal, personal, health, payment); synchronous, asynchronous or event-driven by default; the recovery point and recovery time objectives; the service level objective and who owns the error budget. In a headless run, assume modest numbers, write them down, and flag them as the first thing to confirm.
3. **High-level design.** Components, data flow, contracts, storage choices.
4. **Deep dive.** Data model, endpoints (see [interfaces-and-contracts](interfaces-and-contracts.md)), caching, queues and events, errors and retries.
5. **Scale and reliability.** Load estimate, horizontal or vertical scaling, failover, monitoring and alerts.
6. **Trade-offs.** Complexity, cost, team familiarity, time to market, upkeep. Say what you would revisit as the system grows.

Record the significant choices as decision records ([domain-modeling](domain-modeling.md)).

## Related

- [review-eng-architecture-and-quality](../write-plan/review-eng-architecture-and-quality.md) for design it twice, the plan-review version and the design red flags.
- [interfaces-and-contracts](interfaces-and-contracts.md) for the interface, contracts and errors at a seam.
- [refactoring-safely](refactoring-safely.md) for deepening, carrying out the restructure.
- [domain-modeling](domain-modeling.md) for naming modules, glossary terms and decision records.
- [test-doubles](../test-first/test-doubles.md) for adapters and fakes, which double fits each dependency category.
- [decision-tree-grilling](../brainstorm/decision-tree-grilling.md) for grilling a candidate, one question at a time.
- [choosing-the-approach](choosing-the-approach.md) for build or buy, when a seam wraps a vendor.
