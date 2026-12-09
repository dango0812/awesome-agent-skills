# Owner asks and approvals

Bring decisions to the owner in a format they can answer in one word, record their answers in their own words before the work starts, and know which decisions need them at all.

Keywords: approval, owner decision, ask format, plan ask, merge ask, standing approval, decision log, exact words, recommendation, do it, escalation, sign-off, consent, 승인, 의사결정 요청, 결재, 승인 기록, 권고안, 소유자 결정, 확인 요청

## Who decides what

The owner decides what needs the owner. The coordinator decides everything else that needs no access, no credentials, no spend over the cap and no approval it cannot cite.

Always a fresh ask.

- A product or behavior decision.
- Spend over the cap.
- Anything published outside the repository.
- Any change to a threshold, budget, trial count or kind of test case.
- Closing the owner's own issue or pull request.
- Anything destructive.
- A default flipped, a one-way door, a change in trust posture.

Never re-asked. Standing approvals written in the rules file with their date and words. Cite them instead.

Outside issues and pull requests need no ask. Triage each on arrival, fix a valid bug, take a plainly correct small fix, close the rest politely, and ask only when in doubt. See [issue-intake.md](issue-intake.md).

## The ask format

Every question to the owner, the digest's needs-you section included, uses one shape. Explain it so a newcomer could follow. Start with the coordinator's name, then one lettered line per decision, letters unique across the list.

```text
<Coordinator name>
- A: <lane> hit <problem>, which happens when <cause>. We could fix it these ways:
  1) <x> (<cost>); 2) <y> (<cost>); 3) <z> (<cost>). Recommendation: <x> because <why>.
  A1 to take the recommendation.
- B: ...

Reply "do it" to take every recommendation above at full scope, follow-ons included.
A named option such as "A2" takes that option instead.
```

The recommendation is always option 1. When the owner must do something by hand, the line carries the exact link to the page, never a menu path, then numbered steps in the simplest words, and the one word to reply when done.

```text
- C: <lane> needs you to <action>, because <why>. Open <exact URL>, then:
  1. Click <button>.
  2. Type <value> in <field>.
  3. Reply "done".
```

## Shape A, the approval record

Every lane keeps an approvals table in its report and in the pull request body.

```text
| Date | Asked | Owner's words | Relayed by | Covers | Pending |
| 2026-12-08 | ship export v2 after docs fix | "ship it after the docs fix" | coordinator | #42 only | docs fix |
```

Generate it from the recorded answers rather than typing rows by hand, so nothing is paraphrased. A lane with no approvals says "No approvals recorded". A lost record says that it was lost instead of looking empty.

## Shape B, the plan ask

For a plan the owner must approve, written for someone outside the project, with no internal codes in the body.

```text
Decision needed on <lane>: <one-line title>. Reply "do it" to take every recommendation.

## In plain words
<five to ten plain sentences: what changes, for whom, what it costs>

## Before and after
<what the user or maintainer sees today and after: a command and its output, a
screen, a cost or a time>

## Why it matters
<who is hurt today and how much, with numbers>

## What caused this work
<the trigger: an issue or pull request link, a failed run, a user report, or the
owner's words quoted>

## Big decisions
1. <decision>: options a, b, c; pick b because <why>; would flip if <condition>.

## What we need from you
<the lettered ask lines>

"do it" takes every recommendation in this list at full scope, including <the
follow-ons: docs, cleanups>, carried through to done with no further ask.
```

When the answer comes back, record it before work starts. What was asked, the exact words, who relayed them and what they cover.

## Shape C, the merge ask

What every ready pull request body carries, and what the coordinator's merge report shows the owner.

```text
## What changed
<one to three captioned before and after images, highest signal first, with a
text version under each>

## Why
<the problem in the person's words first, then the cause and the visible effect,
in two or three sentences>

## Blast radius
<what else the change touches and the one fact that makes that safe, with how
far the evidence went>

## Approvals
<the approval table>

## Evidence
checks green at <sha40>; gate or train result with flaky cases; pre-gate tree
```

The merge report links the change, shows the key image, the version it will take and its slot, and any attached decision as a lettered line.

## Rules for relaying

- Quote, never paraphrase. The owner's exact words go in the record with the date and who relayed them.
- Record before acting. Work an answer approves starts after the record exists.
- One ask per decision, not one message per lane. Batch the open decisions into the digest's needs-you section.
- Keep unrelated work moving while one slice waits on an answer.
- In a headless run with nobody to ask, make the ruling, log it with its cost if wrong, and surface it in the final report. See [ledger-preflight-and-resume.md](ledger-preflight-and-resume.md). The four stop conditions still stop you.

## Related

- [crew-lanes-and-digest.md](crew-lanes-and-digest.md), digest, where the needs-you section lives.
- [ready-contract-and-merge-trains.md](ready-contract-and-merge-trains.md), merge ask, for the evidence each ready change carries.
- [final-review-and-merge.md](final-review-and-merge.md), rulings list, for decisions taken without the owner.
- [../work-writing.md](../work-writing.md), ask with an owner and a date, for writing the ask itself.
- [../brainstorm.md](../brainstorm.md), options with tradeoffs, for building the choices in a plan ask.
- [../write-plan/review-ceo-autoplan-gate.md](../write-plan/review-ceo-autoplan-gate.md), owner approval gate, for putting plan choices on one page.
