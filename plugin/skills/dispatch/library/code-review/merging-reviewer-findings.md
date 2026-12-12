# Merging reviewer findings

How to collect the structured findings that independent reviewer seats return, check their shape, merge and de-duplicate them by root cause, weigh agreement honestly, and hand one numbered list to validation and the report.

Keywords: merge findings, dedupe findings, deduplicate review findings, structured findings, findings schema, jsonl findings, fingerprint, root cause, reviewer agreement, lead judgment, stable numbering, triage groups, coverage missing, reviewer seats, 리뷰 결과 병합, 중복 제거, 지적 병합, 구조화된 지적, 근본 원인, 리뷰어 합의, 결과 통합, 중복 지적

## Where this sits

Seats are briefed and dispatched as [independent-reviewers.md](independent-reviewers.md) describes. When every seat has returned or is confirmed stopped, merge here. Then run [finding-validation.md](finding-validation.md) on what survives, rate and report with [severity-and-reporting.md](severity-and-reporting.md), and decide on another round with [review-loop-budget.md](review-loop-budget.md). Your own core read joins the merge as one more source, labelled `core`.

## The structured finding

Each seat returns either the two words `NO FINDINGS` or one JSON object per line. A shared shape is what makes a mechanical merge possible.

| Field | Required | Meaning |
|---|---|---|
| `severity` | Yes | `CRITICAL` for a test that would fail, a production break, or a security or data-loss defect. `INFORMATIONAL` for everything else |
| `confidence` | Yes | 1 to 10, on the scale in [severity-and-reporting.md](severity-and-reporting.md) |
| `path`, `line` | Yes, line when one exists | Where the failure shows. For a broken caller, the caller |
| `category` | Yes | A short slug such as `sql-injection` or `timezone` |
| `summary` | Yes | What goes wrong and under which trigger, in one sentence |
| `reviewer` | Yes | The seat name |
| `quote` | For `CRITICAL` | The exact source text at `path:line` |
| `trigger` | For `CRITICAL` | The input or sequence that reaches the failure |
| `fix` | When one is defensible | The smallest fix. Name any assumption it makes |
| `fingerprint` | Recommended | `path:line:category`, the identity used to merge |
| `cause` | When the change is elsewhere | `{"path":..,"line":..}` of the changed line behind a failure reported at another site |
| `pre_existing` | When true | The defect is in code the diff neither changed nor newly exposed |
| `advisory` | When true | Structural advice, not a defect |
| `test_stub` | Optional | A minimal failing test skeleton in the project's framework |

A `CRITICAL` line without `quote` or `trigger` is unverified. Cap its confidence at 5 until validation settles it. Leave out `cause` and the merge only sees an untouched caller, so a defect this change created lands in the pre-existing pile.

## Collect and check the shape

1. One output per seat, saved to its own file when the host allows. Read each in full.
2. `NO FINDINGS` is a clean, complete result.
3. An empty output, an error or a timeout is missing coverage, never zero findings. Name the seat in the report.
4. Skip lines that are not valid JSON or lack a required field, and count them. A seat whose every line was malformed is missing coverage too.
5. Never repair a malformed line by guessing what it meant. If the finding matters, rerun the seat or check the code yourself as a new candidate.

## Merge, step by step

Keep every finding's source label through every step.

1. Fix contradictions. A finding marked both `CRITICAL` and advisory is a defect, so the advisory mark goes and the severity stays. Labels are made consistent by removing the weaker one, never by lowering the stronger.
2. Split by kind before grouping. Defects, pre-existing defects and advice go into separate piles, and grouping happens inside each pile. Two items from different piles stay apart even if their fingerprints match, and a piece of advice can never stand in for, soften or bury a defect.
3. Group exact matches. Use the fingerprint, else `path:line:category`, else `path:category`. Within a group keep the highest severity, the highest confidence and every reviewer name.
4. Merge by root cause. Read the remaining findings side by side. Two findings are one when they describe the same mechanism and the same fix. A cause and its symptom are one finding, anchored at the cause with the symptom listed as `(also: path:line)`. Sharing lines is not enough. If two findings fail in different ways, or one fix would leave the other standing, keep both. For example, on one cache helper, "the key ignores the user's locale" and "the entry never expires" touch the same three lines, but fixing either leaves the other broken.
5. Record agreement, as below.
6. Judge as the lead, as below.
7. Number what remains. Give each finding a stable number and use it everywhere after, in validation, fixes, commits and the report.
8. Hand the list to the validation pass. Apply the display gates from [severity-and-reporting.md](severity-and-reporting.md) only after validation. Seven and up shows normally, five and six shows with a verify note, three and four goes to an appendix, one and two is dropped.

## What agreement is worth

When distinct sources found the same thing, record every name. How much it counts depends on how independent they really were.

- Seats on the same model share blind spots and false-positive habits even with fresh contexts. Their agreement is recorded and moves the finding to the front of the validation queue. It does not raise confidence.
- A seat on a different model that agrees with a same-model seat raises confidence by one, capped at 10. See [second-opinion-and-doubt.md](second-opinion-and-doubt.md).
- Your own core read and the adversarial pass, which saw the earlier findings, never count toward agreement.
- Agreement never replaces validation. Two seats can share one misreading.

Sources disagreed. One gave a fixed boost whenever two reviewers matched. Another, after measuring, stopped counting agreement among reviewers on the same model and kept it only for a verified different model. I chose the second, because the validation pass now carries the weight agreement used to carry, and a boost from correlated readers overstates the evidence.

## Lead judgment

A seat asked to find problems tends to return something, whether or not the diff earned it. So before a merged finding counts, read it against the code yourself. Drop it or move it down a level when one of these tests fails, and write the reason next to it.

- Is there a defect at all? A seat that returned only wording, naming and style points found no bug. Record its notes as notes and add nothing to the defect count.
- Does anything reach it? A defect comes with the caller or the input that triggers it. If the seat cannot point to one, keep it as a note until someone traces a path.
- Is the case real? Advice to add a layer, make something generic or guard a branch that no code takes is advice, however it is labelled.
- Is it only taste? A seat that would have built it another way, with no input that fails, has no finding.
- Does the repo say otherwise? A finding that rests on a convention the project's own docs contradict is dropped, and the drop names the doc.
- Is the class already ruled on? When the project's review policy, or [review-loop-budget.md](review-loop-budget.md), puts this kind of finding below its floor, it stays a note and names that ruling.
- Is it a settled decision? A finding that only prefers another option to one the plan already chose is dropped. One that shows the chosen option cannot reach the agreed outcome stays, at its normal severity.

When a seat said `NO FINDINGS`, believe it unless a traced defect shows it missed something. When a seat put a finding in the wrong pile, such as a real defect marked advisory, move it and say why.

## Group by theme, optionally

When the list spans several concerns, add triage groups so the reader can work by theme. A group has a short title, the finding numbers, one line of context and the preferred order of fixes, such as "fix #2 first, #5 and #6 fall out of it". A group is only a reading aid. Every finding in it keeps its own number, severity and confidence, and it stays a separate finding. A finding appears in at most one group. Skip groups when all findings are about one thing, and skip a group of one.

## Findings across passes and sources

A change often gets several passes and several sources, such as your checklist, the seats, exploratory probes, a second model and review bots. Deduplicate across all of them by the same identity rules before you classify anything.

- An explicit skip from the owner, saved with its identity and the code it was about, suppresses asking again. It does not erase the defect. Keep it in the counts and the final report, and report once how many were suppressed.
- A skip holds only while its evidence holds. Compare the code it was about, committed, staged, unstaged and untracked, not only `HEAD`. If the inputs, the proposed fix, the behavior or the risk changed, the finding is open again and needs a fresh decision. Unrelated edits elsewhere do not reopen it.
- Only an explicit skip counts. A fix, an auto-fix or an unanswered question is not a skip.
- Advice from several sources about the same shared helper is one proposal. Count overlapping line savings once.
- In a later round, a finding whose identity was already seen is not new. [review-loop-budget.md](review-loop-budget.md) uses this to decide whether to start another round.

## A merge script

This script does the mechanical steps 1 to 3, the agreement rule and the display gates when seats write their outputs to files. Pass `--other-model=` with the names of seats that ran on a different model. Label your own read `core` and the adversarial seat `adversarial`, so the script leaves them out of agreement. Root-cause merging, lead judgment and validation stay with you.

```js
// node merge.mjs [--other-model=name,name] out/*.txt   (one file per seat)
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
const args = process.argv.slice(2);
const other = new Set((args.find((a) => a.startsWith('--other-model=')) ?? '=').split('=')[1].split(',').filter(Boolean));
const files = args.filter((a) => !a.startsWith('--'));
const merged = new Map();
const need = ['severity', 'confidence', 'path', 'category', 'summary', 'reviewer'];
const noVote = new Set(['core', 'adversarial']);
for (const file of files) {
  const text = readFileSync(file, 'utf8').trim();
  if (text === 'NO FINDINGS') { console.log(`${basename(file)}: clean`); continue; }
  if (!text) { console.log(`${basename(file)}: empty, coverage missing`); continue; }
  let good = 0, bad = 0;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    let f; try { f = JSON.parse(line); } catch { bad++; continue; }
    if (!f || typeof f !== 'object' || need.some((k) => f[k] === undefined)) { bad++; continue; }
    good++;
    if (f.severity === 'CRITICAL' && f.advisory) delete f.advisory;
    if (f.severity === 'CRITICAL' && (!f.quote || !f.trigger)) f.confidence = Math.min(f.confidence, 5);
    const kind = f.advisory ? 'advice' : f.pre_existing ? 'pre-existing' : 'defect';
    const id = `${kind}|${f.fingerprint ?? `${f.path}:${f.line ?? ''}:${f.category}`}`;
    const seen = merged.get(id);
    if (!seen) { merged.set(id, { ...f, kind, reviewers: [f.reviewer] }); continue; }
    if (f.severity === 'CRITICAL') seen.severity = 'CRITICAL';
    seen.confidence = Math.max(seen.confidence, f.confidence);
    if (!seen.reviewers.includes(f.reviewer)) seen.reviewers.push(f.reviewer);
  }
  console.log(`${basename(file)}: ${good} findings${bad ? `, ${bad} malformed lines` : ''}${good ? '' : ', coverage missing'}`);
}
const rank = { defect: 0, 'pre-existing': 1, advice: 2 };
const rows = [...merged.values()].map((f) => {
  const voters = f.reviewers.filter((r) => !noVote.has(r));
  const models = new Set(voters.map((r) => (other.has(r) ? 'other' : 'same')));
  if (voters.length > 1 && models.size > 1) f.confidence = Math.min(10, f.confidence + 1);
  f.gate = f.confidence >= 7 ? 'show' : f.confidence >= 5 ? 'show, verify' : f.confidence >= 3 ? 'appendix' : 'drop';
  return f;
}).sort((a, b) => rank[a.kind] - rank[b.kind] || (a.severity === 'CRITICAL' ? -1 : 0) - (b.severity === 'CRITICAL' ? -1 : 0) || b.confidence - a.confidence);
rows.forEach((f, i) => {
  const label = f.kind === 'advice' ? 'ADVISORY' : f.kind === 'pre-existing' ? `PRE-EXISTING ${f.severity}` : f.severity;
  console.log(`#${i + 1} [${label}] ${f.confidence}/10 ${f.path}:${f.line ?? ''} ${f.summary} (${f.reviewers.join(' + ')}) ${f.gate}`);
});
```

Tested with Node 24 in Git Bash on Windows on five sample outputs: two same-model seats that agreed on one injection finding (merged, no boost), a `CRITICAL` with no quote (capped at 5), a pre-existing finding and an advice line (kept in their own piles), a clean seat, an empty seat (reported as missing coverage), a broken line (counted as malformed), a blank line between findings (skipped), a different-model seat that agreed (boost of one) and a different-model seat that agreed only with `core` (no boost). The gate column is provisional until validation.

## Present the result

```text
REVIEWERS: 4 findings (1 critical, 3 informational) from 3 seats, 1 seat missing (api-contract, empty output)

#1 [CRITICAL] (9/10, security + testing + outside model) api/users.js:42  Query built from a string, a name with a quote breaks it
   Fix: pass the name as a bound parameter
#2 [INFORMATIONAL] (6/10, performance) jobs/sync.js:88  One query per account in a loop, verify the account count
   Fix: load accounts in one query
#3 [PRE-EXISTING] (7/10, testing) old/report.js:5  Null crash on an empty report, not touched by this change
#4 [ADVISORY] (simplification) lib/retry.js:1  Wrapper with one caller, inline it
```

Critical first, then informational, each sorted by confidence, then pre-existing, then advice labelled as advice. Advice never counts toward the defect totals or blocks a clean result, and it is never applied without asking. Show only findings that passed validation, and add the validation line from [finding-validation.md](finding-validation.md).

Some teams like a single number. One formula used is ten minus two per critical minus half per informational, floored at zero, over non-advisory findings only. It is a rough signal of how much the seats found, not a count of what is still open. If the simplification seat ran, add the lines it says could go, or say the code is already lean when it found nothing.

## Headless defaults

- A seat's output cannot be parsed at all. Missing coverage, named in the report. Do not rerun more than once.
- Unsure whether two findings share a root cause. Keep both, and list them next to each other.
- Unsure which seat ran on which model. Treat them all as the same model.

## Common mistakes

- Counting the same root cause three times because three seats found it.
- Merging two findings on the same line that need different fixes, and losing one.
- Raising confidence because same-model seats agreed.
- Merging advice into a defect and losing the defect.
- Reading an empty or malformed output as clean.
- Renumbering findings between the merge and the report, so a fix commit points at the wrong one.
- Taking the merged list as the verdict. It is input for validation.

## Related

- [independent-reviewers.md](independent-reviewers.md) shares "reviewer seats". Choosing, briefing and dispatching the seats this file merges.
- [finding-validation.md](finding-validation.md) shares "false positive". The pass every merged finding goes through next.
- [severity-and-reporting.md](severity-and-reporting.md) shares "one finding per root cause". Severity, confidence gates and report shapes.
- [review-loop-budget.md](review-loop-budget.md) shares "fingerprint". What counts as new in a later round.
- [second-opinion-and-doubt.md](second-opinion-and-doubt.md) shares "different model". When a seat on another model is worth the cost.
- [receiving-review.md](receiving-review.md) shares "review bot". Bot comments join the merge as one more source.
- [../split-work/final-review-and-merge.md](../split-work/final-review-and-merge.md) shares "merge findings". The final review after split work comes back.
