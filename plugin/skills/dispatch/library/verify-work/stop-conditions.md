# Stop conditions and declared outputs

How to declare up front the outputs a task must leave behind, and the stop check that blocks the word done until each one exists, is real, is fresh and is reported.

Keywords: stop condition, stop check, declared outputs, deliverables, completion contract, done gate, block done, output exists, missing output, empty file, stale output, report labels, placeholder, waiver, declared verify command, subagent still running, finish line, 완료 조건, 중단 조건, 산출물, 산출물 확인, 결과물 확인, 완료 차단, 보고서 항목, 누락 확인

## The idea

A task is not finished when the work feels done. It is finished when everything it promised to leave behind is there. So the promise is written down before the work starts, as a list of declared outputs, and the last step before any sentence that says done is a stop check against that list. A missing, empty, stale or placeholder output blocks done. Nothing else unblocks it except producing the output, or a waiver stated openly in the report.

This sits on top of the verification gate. The gate in [verification-gate.md](verification-gate.md) proves each claim. The stop check proves the task delivered what it said it would, including the report itself. Done but unverified is not done, and done with an output missing is not done either.

## Declaring the outputs

Write the list during planning, next to the done criteria, before the first edit. Take it from these sources, in order.

1. The request. Every file, change, answer or artifact the person asked for, in their words.
2. The plan. Each step's deliverable and the evidence it promised. See `../write-plan/executing-a-plan.md`.
3. The card's report shape. For this card that is the four report lines in `../verify-work.md`, Result, Proven, Failed and Not checked.
4. The project's own rules. A verify command named in the project instructions, a pull request template, or a changelog that every change must update.

Take the project's verify command from its instructions, its scripts or its pipeline, never from your own guess. When the project names none, write that in the report and offer once to add one. Something you ran on your own initiative is extra information, and it cannot stand in for the gate the project never set.

Each output gets one line, with its kind and how to check it.

```text
Declared outputs
- file    dist/report.pdf                 exists, not empty, opens in the reader, newer than the last source edit
- file    docs/api.md                     exists, its commands run, its links resolve
- report  Result, Proven, Failed, Not checked lines, each with a real value
- count   every test lane executed more than zero tests
- check   npm test and npm run build pass at the final tree
- shot    screenshots at 375 and 1440 pixels of the new form
- state   the new row in the orders table after a test order
```

Keep the list honest about kinds. A file is not a state change, and a screenshot is not a passing test. Each kind has its own proof in [evidence-by-claim.md](evidence-by-claim.md).

## The stop check

Run it before the final message, before a commit or a pull request, before handing off, and before reporting to anyone that the task is done. Run it on small tasks too. A one-line fix still has a declared output, the changed behavior and its proof.

1. Reread the declared list from where you wrote it, not from memory.
2. Exists and is not empty. Each file is on disk with a size above zero.
3. Is real. Read each one back the way its consumer will. Parse the file, open the document, load the page, query the row. A file that exists can still be truncated or wrong. See [evidence-by-claim.md](evidence-by-claim.md) for read-back by kind.
4. Is fresh. Each built output is newer than the last edit to its sources, and the tree has not changed since the checks ran. The fingerprint for that is in [verification-verdicts.md](verification-verdicts.md).
5. Every check on the list has the verdict pass, with a count above zero for test lanes. Any other verdict is either fixed or reported, following the rules in [verification-verdicts.md](verification-verdicts.md).
6. The report has every line it promised, each with a real value. No `TBD`, `TODO`, `[...]`, angle-bracket placeholders or a template choice left as written, such as `done or blocked`.
7. Delegated work has reported back. A subagent or a background job that is still running may still change the result. Wait for it, or report its part as not checked. In a headless run the final message closes the session, and nothing that arrives after it is ever read.

### Commands for the file checks

Put the declared file paths in `outputs.txt`, one per line, and run this from the project root in Bash. It ran here in Git Bash on a scratch folder and reported one present file, one empty file, one missing file, a missing report line, a `TBD` value and an output older than its source, then exited 1.

```bash
missing=0
while IFS= read -r p; do
  [ -z "$p" ] && continue
  if [ -s "$p" ]; then echo "present  $p"; else echo "missing  $p"; missing=1; fi
done < outputs.txt
for label in Result Proven Failed 'Not checked'; do
  grep -qE "^$label\. +[^ ]" report.md || { echo "missing  report line $label"; missing=1; }
done
if grep -nE '\bTBD\b|\bTODO\b|\[\.\.\.\]|<[a-z ]+>' report.md; then echo "placeholder in report"; missing=1; fi
newer=$(find src -type f -newer dist/app.js | head -5)
[ -n "$newer" ] && { echo "stale    dist/app.js is older than: $newer"; missing=1; }
echo "declared outputs: $([ $missing = 0 ] && echo complete || echo incomplete)"
exit $missing
```

Change `src`, `dist/app.js` and the labels to the project's own. The same file check in Windows PowerShell 5.1, run here on the same folder.

```powershell
$miss = 0
Get-Content outputs.txt | Where-Object { $_.Trim() } | ForEach-Object {
  if ((Test-Path -LiteralPath $_ -PathType Leaf) -and (Get-Item -LiteralPath $_).Length -gt 0) { "present  $_" }
  else { "missing  $_"; $miss = 1 }
}
"declared outputs: $(if ($miss) { 'incomplete' } else { 'complete' })"
```

The scripts check presence, size, labels and age. They do not check that a file is right. Step three is still a read-back by hand or by the consumer.

## What blocks done

Any one of these keeps the word done out of the report.

- A declared output is missing, empty, unreadable or older than its sources.
- A check on the list has a verdict other than pass, and it is not reported by name with its reason.
- A claim on the ledger has no check, and the report does not list it as not checked.
- The tree changed after the last run of the checks.
- The report is missing a promised line, or a line still holds a placeholder.
- Delegated work has not reported back and its part is not listed as not checked.

What the task can still honestly say is one of the end states in [verification-gate.md](verification-gate.md). Done with concerns when everything delivered is proven and the gaps are named. Blocked when something outside the work stops an output. Not done when the work itself is unfinished.

## When an output does not apply

Sometimes a declared output turns out not to apply. A change that only touched docs leaves no test to add, or the person dropped a feature halfway. Waive it in the open.

- Write the waiver in the report, with the output and a one-line reason. A waived output is listed as waived, never folded into done.
- You may waive an output you declared yourself. An output the person asked for, or one the project requires, only the person can waive. In a headless run with nobody to ask, report it as not done and say what would deliver it.
- Never edit the declared list after the fact so the work matches it. Rewriting the promise to fit the result is the same move as rewriting acceptance text, and the report must show the original item. See [../code-review/spec-and-plan-conformance.md](../code-review/spec-and-plan-conformance.md).

## When the stop check fails

Treat it like a red check. Produce the missing output or fix what made it stale, then run the whole stop check again, not only the line that failed, since a fix can break another output.

Bound the loop with the rule in [verification-gate.md](verification-gate.md). When the same output is still missing after a fix twice, or a missing tool, service or secret stops it, stop trying and report it as missing with the reason. Never end on an answer that hides it. A stop check that keeps failing means the verification is red, and the report says so in its first line.

## Pausing is not stopping

A question to the person in the middle of a task is not a claim of done, so the stop check does not apply to it. Say clearly that the work is paused and what you need. The check applies to the message that ends the task, whatever words it uses. A summary that implies the work is finished, a handoff, or simply going quiet after the last edit all count as stopping.

## The report

Add the stop check result as one line under the report shape in `../verify-work.md`.

```text
Declared outputs. 5 of 7 present and checked. Missing: screenshot at 1440 pixels, the browser would not start here. Waived: docs/api.md, the person dropped the new endpoint halfway and waived its docs.
```

```text
Bad   Done. Report attached.        (with the report still holding TBD in Failed)
Good  Partly done. 4 of 5 declared outputs present. dist/report.pdf missing, the build exits 1 at a1b2c3d.
```

## Common mistakes

- Declaring nothing, so there is nothing to check at the end.
- Checking that a file exists and calling it delivered without reading it back.
- A built file from before the last edit counted as current.
- The report itself left out of the declared list, so a placeholder ships.
- Waiving an output the person asked for without asking them.
- Trimming the declared list at the end to match what got done.
- Stopping while a subagent is still running and reporting its part as done.
- Skipping the stop check because the task looked small.

## Related

- [verification-gate.md](verification-gate.md), done, the gate for each claim and the four end states.
- [verification-verdicts.md](verification-verdicts.md), not green, the verdict each check needs before the stop check can pass.
- [definition-of-done.md](definition-of-done.md), done criteria, the standing list the declared outputs sit beside.
- [evidence-by-claim.md](evidence-by-claim.md), file produced, reading each kind of output back.
- [../write-plan/executing-a-plan.md](../write-plan/executing-a-plan.md), completion contract, the evidence each plan step promises.
- [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md), done criteria, writing criteria that can fail.
- [../code-review/spec-and-plan-conformance.md](../code-review/spec-and-plan-conformance.md), acceptance edits, catching a promise rewritten to match the result.
- [../split-work.md](../split-work.md), subagent, collecting delegated work before reporting.
- [../handoff.md](../handoff.md), handoff, what the next person needs when work stops unfinished.
