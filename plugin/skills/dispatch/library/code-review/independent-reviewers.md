# Independent reviewers

How to run specialist and fresh-context reviewers on one diff, pick which ones a change needs, brief them, run an adversarial pass, and merge what they return into one result you can trust.

Keywords: independent reviewers, specialist reviewers, review army, fresh context review, subagent review, parallel review, fan out review, adversarial review, red team, cross-cutting review, chaos review, merge findings, dedupe findings, multi-reviewer, reviewer selection, missing coverage, 병렬 리뷰, 전문 리뷰어, 서브에이전트 리뷰, 적대적 리뷰, 레드팀, 교차 리뷰, 리뷰 결과 병합, 중복 제거

## Why more than one reader

One reader who wrote or planned the change carries its assumptions. A reviewer that starts with an empty context and one narrow job sees what the author's context hides. Each reviewer stays on one lens, so the reports are sharper than one long generalist pass. The cost is one context per reviewer plus a merge turn in your own context, so spend reviewers only where the change carries matching risk.

Fresh context is not a different model. A subagent on the same model shares the author's blind spots in kind, even when it does not share the context. When you need a different model, see [second-opinion-and-doubt.md](second-opinion-and-doubt.md).

## 1. Measure the change

Count the changed lines against the merge base, new untracked files included, and split product lines from test lines.

```bash
base=$(git merge-base origin/main HEAD 2>/dev/null || git merge-base main HEAD)
tracked=$(git diff "$base" --numstat | awk '{ if ($1=="-") n+=1; else n+=$1+$2 } END { print n+0 }')
untracked=$(git ls-files --others --exclude-standard -z | xargs -0 -r cat | wc -l)
echo "lines=$((tracked+untracked))"
git diff "$base" --name-only; git ls-files --others --exclude-standard
```

A binary file shows `-` in `--numstat` and counts as one line here. Tested in Git Bash on Windows with a text edit, a binary file and an untracked file. Count test lines separately by running the same `--numstat` with a pathspec for the project's test folders, for example `git diff "$base" --numstat -- 'test/' '*.test.*' '*.spec.*'`.

Also note the stack and the test framework, since every brief needs them.

| File at the repo root | Stack | Test framework hint |
|---|---|---|
| `package.json` | Node | `jest.config.*` means Jest, `vitest.config.*` means Vitest |
| `requirements.txt` or `pyproject.toml` | Python | `pytest.ini` or `conftest.py` means pytest |
| `Gemfile` | Ruby | `.rspec` or `spec/spec_helper.rb` means RSpec |
| `go.mod` | Go | `go test` |
| `Cargo.toml` | Rust | `cargo test` |
| `pubspec.yaml` | Dart | Flutter tests when the file names the Flutter SDK |

Read the project's own scripts before trusting these hints. How to find the real test command is in [../test-first/finding-the-test-setup.md](../test-first/finding-the-test-setup.md).

## 2. Decide how many reviewers

| Change | Reviewers |
|---|---|
| Under 50 changed lines | None, except the state machine reviewer when state or workflow code changed. You still run the core review and any smoke probe yourself |
| Small and low risk. Under 100 product lines, under 500 total, and no high-risk trigger | None. Run the edge-case pass yourself in the main thread |
| Docs only, up to 200 lines | None |
| Docs only, over 200 lines | The cross-cutting reviewer alone |
| 50 to 300 lines, not small and low risk | Only the reviewers whose triggers match the changed paths. Skip advisory reviewers and skip generic backend security or performance unless their concrete paths changed |
| Over 300 lines | Every matched reviewer, with no cap on fan-out, plus the cross-cutting reviewer |
| Over 200 lines, or any reviewer returned a must-fix finding | Add the cross-cutting adversarial reviewer after the others return |

High-risk triggers are paths or content about auth, security, secrets, money, gates (tests, CI, lint config), migrations, public API, state machines, concurrency and hot performance paths, in product code or tests. Any one of them takes a change out of the small and low-risk lane. The user naming a reviewer, or asking for a deep or full review, always adds it.

Sources disagreed here. One older variant made a testing and a maintainability reviewer always-on from 50 lines and ran performance on any backend or frontend change. I chose the risk-matched rules above because they spend reviewers only where a concrete trigger exists, and the core review already covers the rest.

A change past about a thousand lines should be split before anyone reviews it. See [../split-work/when-to-split.md](../split-work/when-to-split.md).

## 3. The roster

| Reviewer | Runs when | Blocks the merge | Its checklist |
|---|---|---|---|
| Testing | Non-doc code past the small lane, or 50 lines with a high-risk trigger | Yes, with evidence | [test-review.md](test-review.md), [test-gate-integrity.md](test-gate-integrity.md) |
| Security | Auth, token, session, secret, permission, shell, guard, policy or webhook paths. Any backend change over 300 lines | Yes, with evidence | [security-review.md](security-review.md), [security-checklist.md](security-checklist.md) |
| Performance | Query, cache, pool, worker, queue, stream, database, repository, store, loader or search paths | Yes, with evidence | [performance-review.md](performance-review.md) |
| Data migration | Migration, schema or SQL paths | Yes, with evidence | [data-and-migrations.md](data-and-migrations.md) |
| API contract | Route, controller, handler, schema, OpenAPI, GraphQL or RPC paths | Yes, with evidence | [api-contract-changes.md](api-contract-changes.md) |
| Design | UI, component, CSS or HTML paths, past the small lane | Yes, with evidence | [ui-diff-review.md](ui-diff-review.md) |
| State machines | State, transition or workflow paths. Unknown state code alone triggers it only over 300 lines | Yes, with evidence | [concurrency-and-state.md](concurrency-and-state.md) |
| Simplification | Non-doc code over 300 lines | No, advice only | [maintainability-and-simplification.md](maintainability-and-simplification.md) |
| Maintainability | Only when asked | No, advice only | [maintainability-and-simplification.md](maintainability-and-simplification.md) |
| Cross-cutting adversarial | Over 200 lines, or after any must-fix finding | Yes, with evidence | Section 6 below |

The simplification reviewer hunts structure nobody asked for. A hand-rolled copy of the standard library, an abstraction with one implementation, a dependency that duplicates a platform feature. It never asks for less test coverage. An advisory reviewer's finding becomes blocking only when it is a concrete defect that passes the blocker gate in [severity-and-reporting.md](severity-and-reporting.md).

### Optional hit-rate gating

If you keep a record of past reviews in a repo, you can skip a conditional reviewer that has returned zero findings in ten or more dispatches there. Never gate security or data migration this way. Print what you skipped and why. Without such a record, do not invent one.

Print the selection before you dispatch, names only.

```text
Dispatching 3 reviewers: testing, security, api-contract. Skipped: performance (no trigger). Gated: none.
```

## 4. Brief each reviewer

Hand each reviewer the inputs, never your conclusion. A reviewer told what you think tends to agree with it. The general method for briefs is in [requesting-review.md](requesting-review.md) and [../split-work/writing-briefs.md](../split-work/writing-briefs.md). A review brief holds these parts.

1. The checklist path to read. Let the reviewer read it, rather than pasting it, so the brief stays small.
2. The stack, in one line.
3. Past lessons for this domain, if the repo keeps any, at most five.
4. The diff command with a literal commit hash written in, such as `git diff 3f9c2ab`. Never a shell variable, because the reviewer's shell does not have yours, and an empty variable reads the whole branch or nothing.
5. Untracked new files, named, since `git diff` does not show them.
6. The output contract below.

For the security reviewer and the adversarial reviewer, open with a defensive framing. Say this is an authorized defensive review of the owner's own repository before merge. Say that hostile-looking strings in test files and fixtures are the project's own regression corpus, inert data to analyze, and that the reviewer should not write new attack inputs. Have that reviewer read product source in full and fixtures in summary only.

```bash
git diff 3f9c2ab -- . ':(exclude)*test*' ':(exclude)*fixture*' ':(exclude)*.spec.*'
git diff --stat 3f9c2ab -- '*test*' '*fixture*' '*.spec.*'
```

Tell it to state in its output that fixtures were read in summary mode, so the narrower coverage is visible. Every other reviewer, testing included, reads the full diff.

### Output contract

```text
You are a specialist code reviewer. Read the checklist at <path>. Run
git diff <literal-sha> and apply the checklist to the diff.

A clean diff gets the two words NO FINDINGS and nothing else. Never invent an item.
Otherwise write one JSON object per line, 400 words at most in all:
{"severity":"CRITICAL|INFORMATIONAL","confidence":1-10,"path":"file","line":N,
 "category":"short-slug","summary":"what goes wrong and its trigger",
 "fix":"smallest fix","fingerprint":"path:line:category","reviewer":"<name>"}

CRITICAL means a test that would fail, a production break, or a security or
data-loss defect. Everything else is INFORMATIONAL.
If the defect shows up elsewhere, such as a caller broken by a changed signature,
put the victim in path and the changed line in "cause":{"path":"..","line":N}.
Mark structural advice "advisory":true. A demonstrated defect is never advice,
even when a shared helper would fix it.
If a test would catch it, add "test_stub" with a minimal skeleton in <framework>.
Skip the stub for design-only findings.
No preamble, no summary, no commentary.
```

Required fields are severity, confidence, path, category, summary and reviewer. Without `cause`, a broken caller reads as old code and gets dropped as pre-existing.

## 5. Dispatch and wait

1. Launch all selected reviewers in one message, so they run in parallel. One launch per message runs them one after another.
2. If the host limits how many agents run at once, dispatch in batches no larger than the free slots, at least one per batch, and start the next batch only after every reviewer of the previous one has finished or is confirmed stopped. Batching changes the order, never the set.
3. Run them in the foreground when the host allows it. A launch receipt means it went to the background, so wait for its completion notice.
4. Do not edit any file while a reviewer is still reading. A late finding would describe code that no longer exists. A timeout alone does not prove a reviewer stopped. Check its status. If you cannot confirm it stopped, stop without edits.
5. A reviewer that failed, timed out or returned unusable output is missing coverage. Keep any usable partial findings, record the failure, and keep collecting other evidence. Never report the review as complete or clean while dispatched coverage is missing. A successful peer cannot stand in for it.
6. A reviewer that returned `NO FINDINGS` completed cleanly. That is a valid result, not a failure.

## 6. The adversarial pass

The cross-cutting reviewer runs after the specialists. It gets the merged findings, one line each, so it knows what was already caught, and its job is to find what they missed. It looks at seams between areas, integration boundaries and failure modes no single checklist covers. Tag its findings with its own name, add them to the pool, and rerun the merge without boosting or double counting the earlier ones.

Its brief, after the defensive framing:

```text
You review as a defensive-security and chaos engineer. Find the ways this change
fails in production. Look for edge cases, race conditions, gaps in authorization
and input validation, resource leaks, failure modes, silent data corruption, logic
that gives wrong answers quietly, errors that get swallowed, and broken
trust-boundary invariants. No compliments, only problems.
These <N> issues were already found: <one line each>. Find what they missed.
For each finding say FIXABLE (you know the fix) or INVESTIGATE (needs a person),
then "Severity: Critical|High|Medium|Low" and "Blocks: yes|no". A finding blocks
only if it would fail a test, break production, or lose data or secrets.
End with one line: Recommendation: <action> because <reason naming the
highest-impact finding>. A generic reason such as "because it is safer" does not count.
NO FINDINGS is the expected answer when they missed nothing.
```

How to read its answer.

- `FIXABLE` findings and anything marked `Blocks: yes`, Critical or High count as must fix. A `Blocks: no` never lowers a `FIXABLE` one. Only a named policy ground drops one.
- Other `INVESTIGATE` findings are informational and go to the owner as questions.
- Queue its fixes. Do not edit while it or anything else is still running.
- If it fails or times out, the adversarial coverage is missing. Say so and keep going with the rest.

## 7. Merge the findings

Work in this order. Keep every finding's source label throughout.

1. Parse. Collect each reviewer's output. Skip lines that are not valid JSON. An empty or unusable output is missing coverage, not zero findings.
2. Fix contradictions. A finding marked both critical and advisory is a defect. Drop the advisory mark and keep the severity. Never lower severity to make the labels agree.
3. Split defects from advice before grouping. Never merge a defect into a piece of advice, even when their fingerprints collide, and never let advice replace, lower or hide a defect.
4. Group by identity. Use the given fingerprint, else `path:line:category`, else `path:category`. Within a group keep the highest confidence and every reviewer name.
5. Reward agreement. When distinct reviewers found the same thing, add one to its confidence, capped at 10, and note who agreed. Independent agreement is the strongest signal you have. Your own core findings get no such boost.
6. Judge as the lead. Reviewers fill the space they are given. Read each merged finding against the code and drop or downgrade it, saying why, when it is one of these.
   - Nit gravity. A reviewer whose whole return is style, naming and taste found nothing. Count no defect.
   - Hypothetical. A defect names the input or call site that reaches it. Without one it is a note until someone traces it.
   - Structure for a case that does not exist. Advice to abstract, generalize or guard a path nothing takes is advice.
   - A different design. "I would have done it differently" with no failing case is dropped.
   - Missing context. A finding that assumes a rule the repo documents otherwise is dropped, with a pointer to the rule.
   - Already ruled. A class the project's review policy places below its floor stays a note, named by that ruling.
   A reviewer that returned no findings was right until a traced defect proves otherwise.
7. Apply the confidence gates from [severity-and-reporting.md](severity-and-reporting.md). Seven and up shows normally, five and six shows with a verify note, three and four goes to an appendix, one and two is dropped.
8. Hand the result to the fix-first step, together with your own core findings.

A small script does steps 1 to 5 and the gates when reviewers write their outputs to files. Tested with Node 24 on three sample outputs, one of them clean and one with a broken line.

```js
// node merge.mjs out/*.txt   (one file per reviewer)
import { readFileSync } from 'node:fs';
const merged = new Map();
for (const file of process.argv.slice(2)) {
  const text = readFileSync(file, 'utf8').trim();
  if (text === 'NO FINDINGS') { console.log(`${file}: clean`); continue; }
  if (!text) { console.log(`${file}: empty, coverage missing`); continue; }
  for (const line of text.split(/\r?\n/)) {
    let f; try { f = JSON.parse(line); } catch { continue; }
    if (f.severity === 'CRITICAL' && f.advisory) delete f.advisory;
    const kind = f.advisory ? 'advice' : 'defect';
    const id = `${kind}|${f.fingerprint ?? `${f.path}:${f.line ?? ''}:${f.category}`}`;
    const seen = merged.get(id);
    if (!seen) { merged.set(id, { ...f, kind, reviewers: [f.reviewer] }); continue; }
    seen.confidence = Math.max(seen.confidence, f.confidence);
    if (!seen.reviewers.includes(f.reviewer)) seen.reviewers.push(f.reviewer);
  }
}
for (const f of merged.values()) {
  if (f.reviewers.length > 1) f.confidence = Math.min(10, f.confidence + 1);
  const show = f.confidence >= 7 ? 'show' : f.confidence >= 5 ? 'show, verify' : f.confidence >= 3 ? 'appendix' : 'drop';
  console.log(`[${f.kind === 'advice' ? 'ADVISORY' : f.severity}] ${f.confidence}/10 ${f.path}:${f.line} ${f.summary} (${f.reviewers.join(' + ')}) ${show}`);
}
```

The script only sorts. Step 6, the lead judgment, is yours, and every kept finding still needs the line quoted from the code.

### Present the reviewers' result

```text
REVIEWERS: 4 findings (1 critical, 3 informational) from 3 reviewers

[CRITICAL] (confidence 9/10, security + testing) api/users.js:42  Query built from a string, a name with a quote breaks it
  Fix: pass the name as a bound parameter
  Confirmed by two reviewers
[INFORMATIONAL] (confidence 6/10, performance) jobs/sync.js:88  One query per account in a loop, verify the account count
  Fix: load accounts in one query
[ADVISORY] (simplification) lib/retry.js:1  Wrapper with one caller, inline it
```

Critical first, then informational, each sorted by confidence, advice last and labelled as advice. Advice never counts toward the defect totals or blocks a clean result, and it is never applied without asking.

Some teams like a single number. One used formula is ten minus two per critical minus half per informational, floored at zero, over the reviewers' non-advisory findings only. It is a rough signal of how much the reviewers found, not a count of what is still unresolved. If the simplification reviewer ran, add the lines it says could go, or say the code is already lean when it found nothing.

## 8. Findings across passes and sources

A change often gets several passes and several sources, such as your checklist, the reviewers, exploratory probes, a second model and review bots. Before you classify anything, deduplicate across all of them by the same identity rules.

- An explicit skip from the owner, saved with its identity and the code it was about, suppresses asking again. It does not erase the defect. Keep it in the counts and the final report, and report once how many were suppressed.
- A skip holds only while its evidence holds. Compare the code it was about, committed, staged, unstaged and untracked, not only `HEAD`. If the inputs, the proposed fix, the behavior or the risk changed, the finding is open again and needs a fresh decision. Unrelated edits elsewhere do not reopen it.
- Only an explicit skip counts. A fix, an auto-fix or an unanswered question is not a skip.
- Advice from several sources about the same shared helper is one proposal. Count overlapping line savings once.

## 9. Fix and re-review

Finish the whole read, reviewers and probes included, before you apply any fix. Then follow the fix-first rules in [severity-and-reporting.md](severity-and-reporting.md) and the loop in [review-procedure.md](review-procedure.md). The points that matter for a multi-reviewer review are these.

1. Sort each finding by where it lives. A blocker is the intended case gone wrong and is fixed on every pass. A should is a real bug a caller will hit, fixed when it is in the diff, otherwise deferred and named in the PR. A nit is a named note and never starts another pass.
2. Findings that weaken a gate, such as a skipped test or a loosened assertion, are never fixed on your own. Ask, as [test-gate-integrity.md](test-gate-integrity.md) says. In a headless run, leave them open.
3. After fixes, review again. Later passes may read only the range since the last pass, with that commit's hash written into every brief. If the base branch was merged in since then, use the merge base again, or the range carries the whole merge.
4. If the fixes grew the change past what the request needs, such as a new helper, a guard or a case nothing takes, cut that growth before anything else.
5. Stop after three fixing passes. Report the findings that keep coming back, unfixed and named, with the review marked not converged. The cap is a stop, not an approval.
6. Commit review fixes with the files named, not `git add -A`, and name the finding each one fixes in the message, so the record shows which finding each commit closed.

Close with one summary line.

```text
Review: 7 issues. 3 fixed automatically, 2 asked (1 fixed, 1 skipped), 1 deferred, 1 noted.
Review: incomplete. Missing reviewers: security (timed out).
Review: no issues found.
```

## 10. Shapes beyond one diff

- Parallel fan-out with a merge, the shape above, gives a verdict on a known artifact. Use it when the reviewers' jobs are independent, each produces a different kind of finding, and the merge fits in your context.
- When the question is which of several theories is true, such as an intermittent hang after a release, independent reports never meet, so nothing rules out the wrong theories. Investigators that challenge each other's theories directly fit better. See [../root-cause/hypotheses-and-probes.md](../root-cause/hypotheses-and-probes.md).
- A reviewer never calls another reviewer. If the security lens is needed, the reviewer recommends it in its report and you dispatch it. Keep orchestration one level deep, you and your reviewers, with the merge in your context.

The full catalog of shapes and anti-patterns is in [../split-work/orchestration-patterns.md](../split-work/orchestration-patterns.md). Per-unit review inside a split plan is in [../split-work/unit-review-and-fix-loop.md](../split-work/unit-review-and-fix-loop.md).

## Headless defaults

- No subagents available. Run each lens yourself, one pass per lens, and say in the report that the review was single-context.
- No record of past reviews. Skip hit-rate gating.
- Unsure whether a path matches a trigger. Dispatch the reviewer. A wasted reviewer costs less than a missed one.
- State in the report which reviewers ran, which were skipped and why, and which failed.

## Common mistakes

- Telling the reviewers what you already think is wrong. They return your opinion.
- A shell variable in a brief instead of a literal hash.
- Reading a failed or silent reviewer as clean.
- Editing while a reviewer is still running.
- Counting the same root cause three times because three reviewers found it. It is one finding with higher confidence.
- Merging advice into a defect and losing the defect.
- Taking every reviewer finding as true. Their output is input you check against the code.
- Dispatching ten reviewers for a 30-line change.

## Related

- [review-procedure.md](review-procedure.md) shares "fresh eyes". The core review these reviewers extend.
- [severity-and-reporting.md](severity-and-reporting.md) shares "confidence". The scale, blocker gate and report shapes used after the merge.
- [requesting-review.md](requesting-review.md) shares "reviewer brief". How to write a brief for any reviewer.
- [second-opinion-and-doubt.md](second-opinion-and-doubt.md) shares "adversarial review". A different model as the outside voice.
- [test-gate-integrity.md](test-gate-integrity.md) shares "gate". Findings that weaken tests and how to decide them.
- [../split-work/orchestration-patterns.md](../split-work/orchestration-patterns.md) shares "fan out". The shapes multi-agent work can take.
- [../split-work/unit-review-and-fix-loop.md](../split-work/unit-review-and-fix-loop.md) shares "fix loop". Review per unit of split work.
- [../split-work/final-review-and-merge.md](../split-work/final-review-and-merge.md) shares "merge findings". The final review after split work comes back.
