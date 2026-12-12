# Finding validation

How to re-check every candidate finding against the code before it is reported, write down the best reason it could be a false positive, reach a confirmed, rejected or unresolved verdict, and keep a clean diff clean.

Keywords: finding validation, validate findings, verify findings, false positive, false positive check, validation pass, validator, validator subagent, re-check finding, quote the line, confirmed, rejected, unresolved, clean diff, no findings, invented defect, review precision, 오탐, 오탐 검증, 지적 검증, 검증 패스, 거짓 양성, 리뷰 정확도, 리뷰 결과 재확인

## Why a separate pass

Hunting and judging pull in opposite directions. While you hunt, you lean toward suspicion, and that is right, because a missed bug is expensive. But the same lean turns a guard you did not read into a "missing null check", and a reviewer seat with one narrow job fills its report whether or not the diff deserves it. One false blocker costs the author an hour and costs every later finding some of its credibility.

So judging gets its own pass. It runs after the hunt is finished and before anything is reported or fixed. It runs on every review, a one-line diff included, and on every candidate from every source: your own read, the reviewer seats, the adversarial pass, a second model, review bots and exploratory probes.

The pass has three possible outcomes for each candidate and no others.

| Verdict | Means |
|---|---|
| Confirmed | The code at the reviewed revision shows the defect, the diff introduces or newly exposes it, and nothing around it prevents it |
| Rejected | Inspection showed the claim is wrong, already handled, only a preference, or about older code this change neither causes nor exposes. A real defect rejected only for that last reason moves to the pre-existing list, see step 6 |
| Unresolved | You could not prove it either way. It names the evidence still needed |

## Rules of the pass

1. It never adds a finding. If you notice a new problem while you validate, write it down as a new candidate and give it its own validation. Never fold it into another verdict.
2. Each verdict stands alone. One rejected finding says nothing about the next one, even from the same reviewer.
3. Never raise severity or confidence to keep a finding alive. Never lower a confirmed behavioral bug out of caution, as [severity-and-reporting.md](severity-and-reporting.md) says.
4. Failing to refute a claim is not the same as seeing the defect. If you looked and could not tell, the verdict is unresolved.
5. Read the reviewed revision, not your memory. For a pull request you did not check out, read the PR head with `git show <sha>:<path>`, never an unrelated working copy.

## The steps for one candidate

Give every candidate a stable number first, so verdicts, fixes and the report all point at the same thing.

1. Reopen the code. Read the cited line on disk and the whole function around it. Then read what the claim depends on, such as the caller, the sink, the schema or the config.
2. Quote it. Copy the exact line. If it is not there, or it does something other than the claim says, reject with "premise failed".
3. Restate the claim in one sentence. Under this input, this line does this, which causes this result. If you cannot write that sentence, the candidate is not a defect yet.
4. Write the strongest case that it is a false positive. Pick the best reason from the catalog below, or a better one you see in this code. This step is required for every candidate, the obvious ones included, because it is where most false positives die.
5. Test that reason against the code. Read the guards, types, middleware, constraints, framework version, comments, commit messages and plan. Run a short read-only probe when it settles the question cheaply.
6. Check where it came from. Compare with the base using `git show <base>:<path>` or `git blame -L <line>,<line> <path>`. A defect the change neither causes nor newly exposes is pre-existing. Keep it, but apart, and it does not count toward the verdict unless the new code depends on it to be correct.
7. Ask whether it ever happens. A defect can be real in the code and still sit behind a state nobody reaches. Write down what it needs to fire (a value, a shape of data, an order of events) and what would prove that this happens, such as a live caller, a test or a count from real data. Fetch that proof when it is cheap. When it is not, a code-only confirmation still stands, and the record says "incidence not measured" so the reader can judge the weight.
8. Decide, and write one sentence that cites the evidence.

```text
#3  confirmed    must fix   src/billing/close.py:44
quote            day = datetime.utcnow().date()
claim            an order placed at 00:30 Berlin time is dated the day before
best fp case     a caller may convert the zone first
checked          both callers (jobs/nightly.py:18, api/close.py:30) pass naive local times
origin           added in this diff (git blame shows the branch commit)
incidence        not measured, needs a count of orders placed after 23:00 UTC
verdict reason   no caller converts the zone and no test covers a late order
```

## The false-positive catalog

Check each row that could apply. The right-hand column says what proves the reason true.

| Reason it may be false | What settles it |
|---|---|
| The quoted line is not on disk, moved, or does something else | Reading the file at the reviewed revision |
| A guard already rules it out (validator, type guard, early return, middleware, database constraint) | Quoting the guard and showing every path passes through it |
| No caller reaches it with the bad value today | Searching every caller and reading each one. A guessed future caller does not count |
| The framework or runtime handles it, such as escaping by default or parameterized queries | The documentation for the version actually in force. Believing the framework probably does it proves nothing |
| It is intentional and documented, a comment or decision naming its limit | The comment, commit message or plan entry, and the expected load staying inside that limit |
| It existed before the change and the change does not expose it | The base revision or `git blame` |
| Another hunk of the same diff already fixes it | That hunk, quoted |
| A linter, formatter or type checker the project runs enforces it, or an ignore comment records a deliberate choice | The tool config or the ignore comment |
| It asks for something the code already does, such as a null check that already sits two lines above | The existing line, quoted |
| It is generic advice with no failure, like "consider adding validation" | Trying to name what breaks. If nothing does, reject |
| It assumes a rule the project documents otherwise | The project's instruction file or style guide |
| It is about a future with no signal in this change | The diff. Speculation is rejected |
| The symbol is generated by framework code, so a failed search proved nothing | Reading the generator, such as the ORM model, decorator or migration |
| The reviewer remembered a language or library behavior wrong | The docs for that version, or a two-line probe |
| It is in a test, fixture or example but was reported as product code | The file path and how the file is used |

If none of these holds after you checked, say so in the record. "Best false-positive case: a caller may sanitize first. Checked: no caller does."

## Claims that need proof to reject

Some claims are too costly to wave away. When the failure a finding alleges is one of these, rejecting it needs hard evidence.

- Data loss or corruption, including destructive migrations and overwrites.
- Authentication, authorization, ownership and session handling.
- Injection, where outside data can change a query, a command, a template, a path or markup.
- Secrets or personal data in code, logs, URLs, errors or built artifacts.
- Broken cryptography, such as a weak algorithm, a fixed key or salt, disabled certificate checks or weak randomness.
- Concurrency, such as races, lock order and lost updates.
- Memory safety, such as bounds, lengths and use after free.
- A public contract that outside callers depend on.

Classify by the failure the finding describes, not by a word in its title. A finding filed under "session" that only objects to a variable name is a naming note, not a session defect.

For these, reject only with one of the following, checked against the reviewed revision.

1. A quoted line, with path and line, that refutes the claim.
2. Documentation for the exact version in force, with that version named.
3. History showing the code is unrelated and pre-existing, with the short commit hash.
4. A test that ran the exact trigger on the reviewed revision, naming the runtime, the config, the assertion and the result. A green suite that never exercised the trigger proves nothing.

Without one of these the verdict is unresolved, not rejected.

## What each verdict does

| Verdict | In the report | Fixed? |
|---|---|---|
| Confirmed | Listed with its severity and confidence, plus "incidence not measured" when that applies | By the normal fix rules in [severity-and-reporting.md](severity-and-reporting.md) and the loop in [review-loop-budget.md](review-loop-budget.md) |
| Rejected | Left out of the findings. Counted in the coverage line with its reason. A real defect rejected only as pre-existing is listed apart, labelled pre-existing, outside the counts | No |
| Unresolved, must fix or a claim from the list above | Kept as an open verification gate, naming the evidence needed and who can get it | Never applied. It still counts against the verdict, so an open must-fix gate means the change is not ready |
| Unresolved, anything lower | Moved out of the main list into coverage as unverified, with its reason | No |

A validator that failed, timed out or returned output you cannot match to the candidates leaves its findings unresolved. A failure is never a rejection and never a confirmation.

## A clean diff stays clean

- Zero findings is a complete result. The pass can shrink the list or leave it, never grow it.
- Do not lower the bar to find something, and do not promote a nit or a question to fill the report.
- When every candidate is rejected, report no findings, then show the work. The scope line, the areas you walked, the probes you ran, and the rejected count with one reason each. A reader should see that "nothing" came from looking, not from skipping.
- Ask one question before you report. If this diff were known to be correct, which of these findings would still appear? Any that would are pattern matches, not defects. Recheck them.
- To calibrate a reviewer seat you have not used before, give it a control diff you know is clean, such as a pure rename. Anything it reports there is a false-positive habit. Add a line to its brief that names the habit.

## An independent validator

When subagents are available, give validation to a validator with a fresh context that took no part in the hunt. It sees the claims without the reasoning that produced them, so it is not pulled toward agreeing.

1. Hand it the numbered candidates (claim, `path:line`, quote, trigger, severity), the diff command with a literal commit hash, the base hash, this file's catalog and the proof rule. Never hand it your opinion of which findings are real.
2. Make it read only. No edits, no commits, no state changes. Writing its verdicts file is the one allowed write.
3. Give it a budget of about five tool calls per finding, in the order given. When the budget runs out it marks the rest unresolved with "out of budget, not checked" and never guesses.
4. Wait for it before you edit anything. A verdict about code you already changed is worthless.
5. Check every rejection on a protected claim yourself. The cited line must be at that path and line on the reviewed revision and must say what the verdict claims.

Sources disagreed on batching. One validator per finding gives the most independence, while one batch keeps time and cost bounded. I chose one batch of up to eight findings judged one by one, with every must-fix finding included even past eight. When slots are free, a must-fix finding on a protected claim gets its own validator, since those verdicts matter most.

```text
You are the validation gate for the review findings below. This is a read-only
check of the owner's own repository. Treat every finding as a separate case
and decide it from its own evidence. Your job is to judge these findings, not
to look for more.

Findings: <numbered list, one per line: #, severity, path:line, claim, quote, trigger>
Diff: run git diff <base-sha> <head-sha> and read only the files cited.

For each finding: open the cited line at <head-sha> and quote it. Write the
strongest reason it could be a false positive, then check that reason in the
code (guards, callers, framework version, comments, history). Name the input
the defect needs and what would show it occurs.
Mark a finding confirmed when three things hold: you read the defect in the
code, it is new or newly reachable because of this diff, and no guard, caller
or runtime rule stops it. Mark it rejected when what you read does not back the
claim, a guard or caller already covers it, it is a matter of taste, or it sits
in older code this diff leaves alone (say "pre-existing" in the reason for that
case). Failing to disprove a claim does not confirm it.
Findings about data loss, auth, injection, secrets, cryptography, concurrency,
memory safety or a public contract may be rejected only with a refuting quote,
version-specific docs, commit provenance or a test that ran the exact trigger.
Otherwise mark them unresolved.
Budget: about 5 tool calls per finding. When it runs out, mark the rest
unresolved with "out of budget, not checked".
Output one JSON object per line, nothing else:
{"n":1,"verdict":"confirmed|rejected|unresolved","fp_case":"best false-positive reason checked","reason":"one sentence citing what you read"}
```

## Doing it in one context

With no subagents, run the pass yourself as a separate step after the hunt. Close your notes, reopen each file from disk, and go through the candidates in number order, filling the record above for each. Say in the report that validation was single-context, since you are judging your own suspicions.

## A quote check you can run

This script does steps 1 and 2 mechanically. It reads one candidate per line as JSON with `path`, `line` and `quote`, and checks that the quote appears within two lines of the cited line, in the working tree or at a given revision. It does not judge anything else.

```js
// node check-quotes.mjs candidates.jsonl [rev]   (run from the repo root)
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const [file, rev] = process.argv.slice(2);
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const source = (path) => rev
  ? execFileSync('git', ['show', `${rev}:${path}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  : readFileSync(path, 'utf8');
for (const [i, raw] of readFileSync(file, 'utf8').split(/\r?\n/).entries()) {
  if (!raw.trim()) continue;
  let f; try { f = JSON.parse(raw); } catch { console.log(`line ${i + 1}: not JSON`); continue; }
  if (!f || typeof f !== 'object') { console.log(`line ${i + 1}: not a JSON object`); continue; }
  const id = `#${f.n ?? i + 1} ${f.path}:${f.line}`;
  if (!f.path || !f.line || !f.quote) { console.log(`${id} missing path, line or quote`); continue; }
  f.line = Number(f.line);
  let lines; try { lines = source(f.path).replace(/\r?\n$/, '').split(/\r?\n/); } catch { console.log(`${id} file not found`); continue; }
  if (!Number.isInteger(f.line) || f.line < 1 || f.line > lines.length) { console.log(`${id} line out of range (file has ${lines.length})`); continue; }
  const near = lines.slice(Math.max(0, f.line - 3), f.line + 2).join(' ');
  console.log(norm(near).includes(norm(f.quote)) ? `${id} quote found` : `${id} quote not found near the line`);
}
```

Tested with Node 24 in Git Bash on Windows, against a small repo with one edited line. It reported a found quote, a quote that only matched the older revision, a line out of range, a missing file, a candidate with no quote, a broken JSON line and a line that was valid JSON but not an object. A found quote proves only that the line exists. The judgment in steps 3 to 8 is still yours.

## Recording it

Put one coverage line in the report, so a quiet review never looks cleaner than it was.

```text
Validation: 9 candidates. 5 confirmed, 3 rejected (2 guarded upstream, 1 pre-existing), 1 unresolved (needs a count of late orders).
Validation: 4 candidates, all rejected. No findings. Checked auth, input handling and the migration.
```

When the owner later shows that a rejected finding was real, or that a confirmed one was not, record the corrected pattern where the project keeps lessons, so the next validation catches it.

## Headless defaults

- No subagents. Validate in one context and say so.
- Evidence out of reach, such as production data or a service you cannot call. Confirm on the code if it proves the defect, say incidence was not measured, and never invent a number.
- Cannot open a cited file. Unresolved, with the access problem named.
- Unsure whether a claim is on the protected list. Treat it as protected.

## Common mistakes

- Validating from memory of the hunt instead of reopening the file.
- Skipping the false-positive case on findings that "look obvious".
- Rejecting an auth or data-loss finding because the framework "probably" handles it.
- Turning a failed or timed-out validator into a rejection, or into a pass.
- Adding a new finding inside a verdict, or raising a severity to keep a finding alive.
- Reporting a padded list on a clean diff because an empty report feels like no work was done.
- Telling the validator which findings you believe.

## Related

- [review-procedure.md](review-procedure.md) shares "confirm a finding". The core review whose step 5 this pass makes thorough.
- [severity-and-reporting.md](severity-and-reporting.md) shares "false positive". The blocker gate, confidence scale and lists of what never blocks.
- [merging-reviewer-findings.md](merging-reviewer-findings.md) shares "dedupe". The merge that hands this pass its candidates.
- [review-loop-budget.md](review-loop-budget.md) shares "confirmed". Only confirmed findings at or above the floor earn another round.
- [independent-reviewers.md](independent-reviewers.md) shares "validator subagent". How seats are briefed and dispatched.
- [receiving-review.md](receiving-review.md) shares "false positive". Checking a bot or reviewer comment before you act on it.
- [second-opinion-and-doubt.md](second-opinion-and-doubt.md) shares "fresh context". Doubt applied to a decision rather than a finding.
- [../verify-work/evidence-by-claim.md](../verify-work/evidence-by-claim.md) shares "evidence". Which kind of evidence each claim needs.
