# Scope and reach

How to frame a code change before writing it, map everything it touches, keep a list of what you will not touch, and keep the diff surgical.

Keywords: scope, framing, assumptions, reach map, dependency map, blast radius, callers, non-goals, surgical change, minimal diff, drive-by edits, feature repair, risk label, hotspot, situation summary, 범위, 영향 범위, 의존성 지도, 가정, 최소 변경, 수술적 수정, 비목표, 호출부

## When to open this

Open it at the start of any change to existing code, and again whenever the diff starts growing past what the request named. Three situations need it most.

- A request that sounds simple but touches shared code, a public interface, a schema, auth or config.
- A request to "make this feature work", where a whole area needs repair rather than one bug.
- Any change you are about to make in code you have not read in this session.

For a typo, a reformat or a docstring, skip the map. The rules about surgical diffs still apply.

## 1. Frame the change in four lines

Write these before opening an editor. If you cannot fill one, that gap is your first task.

```text
Goal: <the working end state, described as behavior, not steps>
Done when: <the command, test or observation that proves it>
Assumptions: <each one, tagged so it can be checked>
Not doing: <the nearby things you will leave alone>
```

Rules for each line.

- **Goal.** Say what a user or caller can do afterwards. "Exports include the archived rows" is a goal. "Change the query" is a step.
- **Done when.** Name something you will actually run. A test name, a curl call, a page you will load. The full method lives in [goal-driven-execution](../write-plan/goal-driven-execution.md).
- **Assumptions.** Write every one down. The stack, the version, who calls the code, whether the data can be null. Silent assumptions are where invented code comes from.
- **Not doing.** Write the non-goals while they are cheap to state. They stop scope creep later and tell the reviewer what you saw and chose to skip.

### Question a complex request once

When a request asks for a lot of machinery, ask once what problem it solves. Often a smaller request sits underneath. "Add a plugin system for exporters" may really mean "we need a CSV export next to the JSON one". Offer the small reading, say what it skips, and let the owner pick. In a headless run, take the smallest reading that still meets the stated goal, build that, and state the chosen reading in the report.

### Headless defaults

When nobody can answer:

- Take the narrowest reading that fully meets the stated goal.
- Never cut anything the hub card lists as never cut, such as validation at trust boundaries or data-loss handling.
- Keep the existing public surface unchanged unless the request names it.
- State every reading and assumption you chose in the final report, so the owner can correct it in one reply.

## 2. Read before you write

Before the first edit, look at four things. Each one can make code unnecessary.

1. **The code paths you will touch.** Read them fully, not just the function you plan to change. Read one caller and one callee.
2. **Existing helpers.** Search for a function that already does the job. Search by behavior words, not only by the name you would pick (`rg -n "slugify|toSlug|kebab"`).
3. **Installed dependencies.** Check the manifest (`package.json`, `pyproject.toml`, `go.mod`) and the lockfile for a library that already covers it. Check the installed version, not the latest one.
4. **House conventions.** How errors are returned, how modules are named, how tests are laid out. New code should look like it was always there.

Write findings into the frame. "Found `formatMoney` in `lib/format.ts`, reusing it" is worth more than any code you write afterwards.

## 3. Map the reach

For anything beyond a one-file change, build a reach map. It answers what the change depends on and what depends on it.

### Feature manifest

List the area you are working in.

```text
Area: src/features/billing/
Entry points: files imported from outside the area
Internal files: files used only inside it
Tests: files that import from the area
Size: N files, about N lines
```

### Dependencies in both directions

```text
This area depends on:
  src/lib/db.ts            getInvoice, saveInvoice   (read in this session)
  stripe SDK 14.x          charges.create            (version from lockfile)
  env BILLING_WEBHOOK_KEY  used in webhook.ts
  table invoices           columns id, total, status

Depends on this area:
  src/app/api/checkout/route.ts   imports createInvoice
  src/jobs/dunning.ts             imports markOverdue
  src/middleware.ts               imports verifyWebhook
```

How to find each kind.

| Link | How to find it |
|---|---|
| Callers | `rg -n "from ['\"].*billing" src`, plus a search for each exported name |
| Imports | read every import line in the area and open the target |
| Env vars | `rg -n "process\.env|import\.meta\.env|os\.environ|getenv" <area>` |
| Config and schema | search for table names, config keys and model names |
| Outside services | search for base URLs, SDK clients, queue and topic names |
| Recent churn | `git log --oneline -20 -- <area>` |
| Hotspots | `git log --since="6 months ago" --name-only --format= \| grep -v '^$' \| sort \| uniq -c \| sort -rn \| head -20` |

The hotspot command was run in a scratch repo with Git 2.55. It counts how often each file changed. A file near the top of that list is both risky to change and worth extra care.

### Tag how sure you are of each link

Mark every line of the map with one of three tags.

- `KNOWN` means you read the code or the lockfile in this session.
- `INFERRED` means you guessed from naming or structure.
- `UNKNOWN` means you know a link exists but not how it works.

Never write code that depends on an `UNKNOWN` link. Resolve it first by reading the file, running a probe or asking. Turn each `INFERRED` link you rely on into `KNOWN` the same way. When a method's existence is not certain, check it in the installed package (open `node_modules/<pkg>/package.json` and the type definitions, or run `python -c "import pkg; help(pkg.thing)"`) before calling it.

### Label the risk of each unit you will touch

| Risk | When |
|---|---|
| High | public API or contract, database schema, auth or security logic, a module with more than three callers, a hotspot file |
| Medium | an internal module with tests, a shared utility, config that changes runtime behavior, internal callers of a changed function |
| Low | a leaf module, an isolated file, a test-only change, a single-purpose helper with no callers |

High-risk units get the reach map in full, tests on every caller path, and a mention in the report. The three-caller line is a rule of thumb, not a law. Use judgment for a module with two callers that both handle money.

## 4. Situation summary before coding

For work that spans several files, write one paragraph and, when someone can answer, get it confirmed.

```text
We are adding archived rows to the CSV export. Export lives in
src/export/csv.ts and is called from two routes (KNOWN). Archived rows are
filtered in the repository query, not in the export (KNOWN). The admin page
may also rely on that filter (INFERRED, checking). Done when the export test
with one archived row passes and the admin list still hides archived rows.
Not doing: the JSON export, column order, the date format bug I noticed.
```

## 5. Keep the diff surgical

Every changed line should trace back to the request. Before you stage, read the diff top to bottom and ask of each hunk, "which part of the request needs this?" If the answer is "none", revert the hunk.

Rules while editing.

- Match the existing style even when you would write it differently. Quotes, naming, error style, import order.
- Do not reformat, rename, reorder imports or fix unrelated typos in lines you did not need to change.
- Do not "improve" nearby code, comments or types while you are there.
- Clean up only what your own change orphaned. If your change made an import, variable or helper unused, remove it. Code that was already dead stays, and goes on the list below.
- Do not change a public signature unless the request needs it. If it does, update every caller in the same change and say so.
- Keep one concern per diff. A fix and a refactor in one diff make both harder to review and to revert.

### The noticed-but-not-touching list

Keep a running list of everything you saw and left alone. Dead code, a likely bug next door, a misleading name, a missing test. Put it in the report under its own heading. This keeps the diff small without losing what you learned, and it lets the owner decide what to schedule.

```text
Noticed, not touched:
- src/export/csv.ts:88 dates are written in local time, not UTC
- utils/strings.ts has two slug helpers that differ on unicode
```

### When the surgical rule relaxes

- The owner asked for the refactor or the abstraction by name ("refactor this file", "extract a shared client").
- The change is a one-liner and the surrounding cleanup is the same one line.
- The existing structure blocks a clean fix. Then say so, propose the restructure as its own step, and keep it in its own commit. See [refactoring-safely](refactoring-safely.md).

## 6. Repairing a whole feature

When the request is "make this area work" rather than "fix this bug", run five phases in order, and do not propose fixes before the third one is done.

1. **Scope.** Build the feature manifest above. Read every file in the area.
2. **Trace.** Build the dependency map in both directions. Check that every import resolves to a real export, that types match across the boundary, and that every env var and config key the area reads is actually set.
3. **Diagnose.** Run every test that imports from the area and record each failure in full. Check `git log` for recent changes to the area and to what it depends on. For each serious issue, state the cause and confirm it before it goes on the fix list. The method for confirming a cause is in [debugging-process](../root-cause/debugging-process.md).
4. **Fix in layers.** Broken imports and missing packages first, then type mismatches at boundaries, then logic, then tests for each fix, then the end-to-end path with real callers. One issue at a time, run the related test after each, and keep a log of every change. High-risk issues before medium, medium before low.
5. **Verify.** Run all tests in the area, then the tests of every caller, then the full suite. Describe how to check any user interface by hand.

**The three-strike stop.** If three fixes in a row each create a new problem somewhere else, stop patching. That pattern points at shared state or coupling, not at a list of separate bugs. Report what you found and ask whether to keep patching or to restructure. In a headless run, stop, write the finding into the report, and do not attempt the fourth fix.

## 7. Self-review the diff

Before calling the work done, review your own diff against four checks. Report each as pass or warn, and cite the lines.

| Check | Pass when | Warn when |
|---|---|---|
| Thought first | assumptions were written and checked | code relies on a guess about callers, data or versions |
| Simple | no abstraction, option or layer the request did not need | a new interface with one implementation, a config flag with one value |
| Surgical | every hunk traces to the request | formatting churn, renamed locals, drive-by fixes |
| Goal-driven | the done-signal was run and passed | "should work", or a test was written but not run |

```text
Self-review
- Thought first: pass
- Simple: warn, src/export/csv.ts:40-62 adds an ExportFormat interface
  with one implementation. Inlining it.
- Surgical: pass
- Goal-driven: pass, export.test.ts "includes archived rows" passes
```

Also check for invented calls. Every method, import and flag in the diff must exist in the installed version. Examples of calls that look right and are not: `fs.readFileLines` does not exist in Node, `path.combine` is .NET rather than Node, and `read_csv` lives in pandas, not in Python's `csv` module.

## Common mistakes

- Mapping only callers and forgetting env vars and config, so a config bug gets "fixed" in code.
- Treating "the tests pass" as done when the tests of the callers were never run.
- Deleting dead code you happened to see. It goes on the list instead.
- Writing the non-goals after the work, when they no longer guide anything.
- Asking five questions when one would do. Ask only what changes the plan, and give a default with each question.

## Related

- [goal-driven-execution](../write-plan/goal-driven-execution.md) for done signals, turning a request into a checkable goal.
- [lean-code-worked-examples](../write-plan/lean-code-worked-examples.md) for surgical diff examples, including style drift and drive-by edits.
- [choosing-the-approach](choosing-the-approach.md) for the ladder, the next step after framing.
- [implementation-slices](implementation-slices.md) for story size, splitting the framed change into slices.
- [debugging-process](../root-cause/debugging-process.md) for diagnosis, confirming a cause before fixing.
- [code-health-checks](../verify-work/code-health-checks.md) for verification, running the checks that prove the diff is clean.
- [maintainability-and-simplification](../code-review/maintainability-and-simplification.md) for drive-by changes, how a reviewer reads the same diff.
