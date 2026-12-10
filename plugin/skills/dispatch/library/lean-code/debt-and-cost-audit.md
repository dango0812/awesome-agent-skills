# Debt and cost audit

How to audit a repo for bugs, risk and over-built code, keep a ledger of deliberate shortcuts and stale flags, rank technical debt so the right items get paid down, and report honestly on what lean work saved.

Keywords: tech debt, technical debt, debt ledger, codebase audit, repo audit, bloat, dead code, over-engineering, shortcut comment, stale feature flag, flag debt, prioritization, WSJF, RICE, cost of delay, interest rate, debt quadrant, remediation plan, 기술 부채, 코드 감사, 부채 목록, 우선순위, 죽은 코드, 과잉 설계, 정리 계획

## When to open this

Open it for "audit this repo", "what can we delete", "list our tech debt", "which flags are stale", or when planning how much debt to pay down next quarter. A single diff's review belongs to `code-review`; this file is about a whole codebase or a whole backlog.

## Auditing a whole repo

Audit like the person who just inherited the code and will be paged when it breaks. Order of importance: correct, safe, holds up under the expected load, tested, fast, lean. Lean still counts, because every extra line must be read, tested and fixed later. Report only; change nothing during the audit.

### 1. Map first

- Audit what was named (a folder, a package, the repo). Nothing named means the whole repo.
- Read the README, build and deploy config, the dependency list, the entry points (main, routes, handlers, jobs, commands) and the tests.
- Decide the expected load: one person running a script, or many users and processes. Judge scale against that and say what you assumed.
- Trace the main flows end to end: what comes in, what is stored, what goes out. Read fully the paths that handle user input, money, auth, writes, background jobs and anything shared between processes.
- In a big repo, go deep where a mistake costs most and say which parts you did not read.

### 2. Six kinds of finding

1. **Bug.** Wrong result, crash, a missed edge case (empty, zero, last item, rounding, time zones), callers that disagree with what a function returns, one rule applied two ways.
2. **Risk.** Injection, weak randomness, secrets in code, unchecked user input; data loss through swallowed errors, writes in the wrong order, missing transactions.
3. **Scale.** Fine for one user, wrong for many: check-then-write races, every process doing the same work, memory or lists that only grow, a query per item, quadratic work on big input, per-process state that must be shared.
4. **Missing test.** Risky logic (a branch, a parser, money, security, writes) with no test that would fail if it broke. One good test, not coverage numbers.
5. **Speed.** Big slowdowns are problems; small wins in hot loops are suggestions.
6. **Lean.** Code that should not exist or should be smaller:
   - delete: dead code, unused options, flags and config, speculative features
   - reuse: two helpers doing one job (keep one, name its path)
   - standard library or platform: a dependency or hand-written code doing what the platform does
   - not needed yet: an interface with one implementation, a factory with one product, a wrapper that only forwards
   - merge: near-copies that must change together
   - split: one function or class doing unrelated jobs; split by job, never by line count, and never into helpers that exist only to shorten a function

### 3. Check before reporting

- Every finding needs a concrete case: "this input or situation produces this wrong result". No case, no finding.
- Before calling anything unused, search the whole tree, including tests, fixtures, config, and string or dynamic references.
- A `shortcut:` comment that names its limit is a decision, not a finding, unless the expected load already crosses that limit.
- Propose the smallest fix that works, preferring fixes that delete code. Never add layers, frameworks or config the problem does not need.
- No style preferences, no "consider", no vague worries.

### 4. The report

Short sentences, everyday words, and a technical term explained the first time it appears. Start with "What this repo does" in two or three sentences, plus the load you assumed. Then group findings, most important first, numbered across groups so someone can say "fix 2 and 5", at most 20 (say how many smaller ones you left out):

- **Must fix:** bugs, security holes, data loss, anything that breaks at the expected load.
- **Should fix:** risky code without a test, real slowness, duplication, mixed-job functions, code that should not exist.
- **Nice to have:** small speed-ups, shorter forms.

Each finding has four parts of one or two sentences each:

```text
2. Orders land on the wrong day (billing/close_day.py:40-52)
   What this is: at midnight a job closes the day and bills that day's orders.
   Problem: "today" comes from the server clock in UTC, so an order placed at
   00:30 in Berlin is billed on the previous day.
   Fix: compute the date once in the shop's zone,
   datetime.now(ZoneInfo("Europe/Berlin")).date(). Nothing else changes.
   If we skip it: late orders carry the wrong date and accounting fixes them by hand.
```

End with a one-line verdict (healthy, or what to fix first), a lean line such as "about 300 lines and 2 dependencies could go" when lean findings exist, and "Not checked" listing what you did not read or run. With nothing found, say the repo is healthy and what you checked.

## The shortcut ledger

Lean code marks deliberate shortcuts with a comment naming the limit and when to upgrade: `shortcut: <the limit>, <when to upgrade>`. A ledger collects them so a deferral cannot quietly become permanent.

```bash
git grep --no-index --exclude-standard -nE '(#|//|/[*]) ?shortcut:'
```

This searches the working tree, skips `.git` and everything the ignore files exclude, and only matches the marker right after a comment prefix, so prose that merely mentions the convention stays out. Add other comment prefixes your stack uses (`--` for SQL, `<!--` for HTML), and any older marker word the repo used, as `(shortcut|oldword):`. Run here with Git 2.55: it found the `//` and `/* */` markers in JavaScript and CSS files, and with an older marker word added it also found a `#` marker in a Python file. If the team uses a different marker word, search for that word instead.

Write one row per marker, grouped by file:

```text
src/cache.ts:12, in-memory cache. limit: one process. upgrade: when a second worker reads it.
src/export.py:88, loads whole file. limit: files under ~100 MB. upgrade: no-trigger
```

Tag any marker that names no upgrade trigger as `no-trigger`; those are the ones that rot. Add an owner per row with `git blame -L <line>,<line> -- <file>` if wanted. End with the count of markers and how many have no trigger. Write the ledger to a file only when asked.

## Stale feature flags

Release and experiment flags are debt once they have done their job; operational and permission flags are long-lived by design (see [implementation-slices](implementation-slices.md)).

1. Find flag reads by the project's call patterns (`isEnabled("`, `variation("`, `getFlag("`, and the provider's own calls).
2. For each flag name, find when it first appeared: `git log --reverse -S'"new-checkout"' --format='%h %ad' --date=short | head -1`.
3. Flag as stale when it is older than your threshold (90 days is common) and is a release or experiment flag, or is used in very few places.
4. For each stale flag, confirm it reached 100 percent or was killed, find the change that introduced it, and get the owner's agreement. Then remove it as described in [migrations-and-deprecation](migrations-and-deprecation.md).
5. Check every remaining flag has a registry entry with an owner, kind, kill-switch trigger and dashboard.

Source correction. One source found a flag's first commit with `git log --diff-filter=A -S <name>`. The `A` filter keeps only commits that added whole files, so a flag added to an existing file is never found. Run here: the filtered command returned nothing, and plain `git log --reverse -S` returned the right commit.

Signs of trouble: a "release" flag checked in fifty places for a year (it is really a permission flag), a flag with no owner, no documented kill switch, an experiment running for six months with no decision, and flags used for cosmetic changes.

## Tracking technical debt

### Categories

| Category | Examples | Risk if ignored |
|---|---|---|
| Code | duplication, poor abstractions, magic numbers, weak error handling | bugs, slow changes |
| Architecture | a monolith that should be split, the wrong data store, tight coupling | scaling limits |
| Test | low or flaky coverage, missing integration tests | regressions ship |
| Dependency | outdated or unmaintained libraries | security holes |
| Documentation | missing runbooks, stale READMEs, knowledge in one head | slow onboarding |
| Infrastructure | manual deploys, no monitoring, no infrastructure as code | incidents, slow recovery |

### Recording an item

For each item: an id, title, category, location (file and lines), description, impact on velocity, quality, productivity and the business, effort, owner, status and tags. Severity bands: 9 to 10 critical (security holes, production breakage, compliance), 7 to 8 high, 4 to 6 medium, 1 to 3 low (style, docs, cosmetic).

Effort in t-shirt sizes: XS a few hours, S one or two days, M three to five days, L one or two weeks, XL three weeks or more. Raise the size for technical complexity, business risk, testing needs, unfamiliar code and cross-team dependencies.

Status moves through identified, analyzed, prioritized, planned, in progress, review, done, or won't fix (a conscious, recorded decision).

### Ranking

Several formulas exist. All of them turn judgment into a number; none is a measurement. Pick one, use it consistently, and say in any report that the scores are estimates.

| Method | Score | Fits |
|---|---|---|
| Simple | (impact + risk) times (6 minus effort), each 1 to 5 | small teams, quick triage |
| Cost of delay | (business value + urgency + risk reduction) divided by effort | clear business metrics |
| WSJF | (business value + time criticality + risk reduction) divided by job size | quarterly planning |
| RICE | reach times impact times confidence, divided by effort | product teams with usage data |
| Severity and blast radius | (severity times systems affected) divided by cost to fix | leadership inventories |
| Risk and impact grid | likelihood 1 to 5 against severity 1 to 5 | regulated environments |

Worked example of the simple formula: an item with impact 4, risk 5 and effort 2 scores (4 + 5) times (6 minus 2), which is 36; an item with impact 5, risk 3 and effort 5 scores 8. Fix the first.

**Interest.** A useful lens: debt charges interest every time someone works around it. Interest is roughly impact times how often developers hit it per sprint. An item with impact 7 that three developers hit five times each per sprint costs about 105 points per sprint; waiting three sprints costs about 315, more on a larger team. Prioritize high-interest items.

**Quadrants** explain where debt came from and what to do: reckless and deliberate ("no time for design") needs immediate repair; prudent and deliberate ("ship now, fix later") needs planned repair; reckless and inadvertent ("what's layering?") calls for teaching and process; prudent and inadvertent ("now we know better") gets fixed opportunistically.

### Planning the paydown

- Group items into this sprint, next quarter and tracked backlog. Every critical or high item gets an owner and a date.
- Many teams reserve a steady share of capacity, often 15 to 20 percent, for debt instead of alternating neglect and emergency cleanups. Keep maintenance under about a quarter of total capacity and watch the trend. These are rules of thumb.
- Do not promise more than fits; check estimates with the lead of each area.
- After paying down an item, run the same scan or measure again to prove it moved.

### Talking to stakeholders

- **Executives:** the few items that carry business risk, in money, outage or compliance terms, the trend, and what you ask for.
- **Product, at sprint planning:** the trade-off in plain terms ("this item slows every checkout change by about two days; fixing it takes four").
- **Feature impact:** for a planned feature, which debt it runs into and what that adds to its cost and risk.
- **Decision records** for big paydowns, with the debt analysis as context (see [domain-modeling](domain-modeling.md)).

## Keeping lean rules in force

Rules that live only in a document drift under pressure. Enforcement levels, from light to strict:

1. Instructions loaded into every session.
2. An on-demand review of the diff before committing.
3. A pre-commit hook that warns.
4. A CI check on every pull request.

Introduce them in that order, with the team's agreement; jumping to a CI gate before people have seen the rules in action breeds workarounds.

## Measuring what lean saved

Be honest about what can be measured. Never report "you saved N lines here" for a single repo: the bigger version was never written, so there is no baseline to subtract from. Published benchmark averages describe benchmarks, not this repo. Real, countable per-repo figures are the shortcut ledger, the debt inventory and its trend, lines and dependencies removed by an audit's lean findings once done, and the time to remove a release flag after it reaches 100 percent.

## Related

- [simplification](simplification.md) for fixing lean findings without changing behavior.
- [choosing-the-approach](choosing-the-approach.md) for shortcut comments, where the markers come from.
- [migrations-and-deprecation](migrations-and-deprecation.md) for flag cleanup and removing dead features.
- [code-health-checks](../verify-work/code-health-checks.md) for repo checks, the automated health signals.
- [test-audit](../test-first/test-audit.md) for test debt, auditing what the tests really cover.
- [review-procedure](../code-review/review-procedure.md) for diff reviews, the single-change counterpart of an audit.
