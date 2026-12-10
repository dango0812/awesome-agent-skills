# Design review loop

How to test a written design note before the person sees it. A builder check by a reader who cannot ask you anything, a walk through the build in time, and an adversarial review of up to three rounds with clear stop rules.

Keywords: builder check, spec review, design review, review loop, cold reader, fresh subagent, blocking finding, minor finding, review rounds, convergence, completeness, consistency, feasibility, unreviewed, reviewer concerns, 설계 리뷰, 스펙 리뷰, 빌더 체크, 리뷰 반복, 차단 이슈, 사소한 이슈, 완결성, 일관성, 실현 가능성

## When

For a project-sized design note, after drafting and before showing it for approval. A short note for a small change skips this. A decision memo skips the review loop.

When you tell the person you are writing the note up, say a reviewer will read it first and you may come back once with a few questions. Do not hand over the note until the check is back.

## Builder check

Start a helper with fresh context and this prompt, filled in. Without a helper, read the note yourself in that role.

```
You are a skilled <domain, such as software engineer, event planner, bakery consultant>.
You have been handed a design document and asked to plan how to build what it describes.
You cannot talk to the person who wrote it.

Read <path to the note>.

Report only the questions you would still need answered before you could plan this well:
places where you would have to guess and a wrong guess would matter. For each, give the
question and why the answer changes the plan. Rank them by importance.

Skip anything the document explicitly leaves to the builder, anything you could reasonably
decide yourself, and wording nitpicks.

If nothing important is left, say "nothing important left".
```

Sort what comes back into three piles.

| Pile | Meaning | What you do |
|---|---|---|
| Answered already | The conversation or the project answers it | Put the answer in the note |
| Minor | A sensible builder could settle it without changing what gets built | Settle it and mark it in the note as your call |
| Theirs | Only the person can answer, and the answer changes the build | Ask the whole pile in one message, most important first |

Update the note with their answers. That is the only round of questions the check produces. If the answer needs a third party, see [questionnaire.md](questionnaire.md).

## Walk the build in time

Picture the builder's first days and fold each answer into the note.

- What must they know in the first hour?
- Which ambiguities hit in hours two and three?
- What surprises them at integration?
- What will they wish had been planned?

## The review loop

An adversarial review by a reader with fresh context who cannot see the conversation. At most three rounds.

Five dimensions for every round.

1. Completeness. Is anything the builder needs missing?
2. Consistency. Do sections contradict each other or the code?
3. Clarity. Could a cold reader misread anything?
4. Scope. Is it bigger or smaller than the agreed goal? Any creep?
5. Feasibility. Can it be built as written, with the stated constraints?

Also protect the parts that must stay. The assignment, the kill or success line and the "what I noticed" section in a startup note. And separate customer facts nobody knows yet from committed behavior.

How to run it.

1. Make a review folder next to the note and keep each round's evidence there. The prompt, a frozen copy of the note as reviewed, and the verdict.
2. Round one is a full review. Rounds two and three are delta reviews of the exact changes since the last round. Give the reviewer the full previous verdict each time, not your summary of it. Do not edit the note between preparing a round and getting its verdict.
3. Ask the reviewer for a structured verdict. Each finding with an id, the problem, the remedy, and whether it is blocking or minor. Keep the verdict as the full record. Do not rewrite, merge or recount it in prose.
4. After each verdict, before fixing anything, decide whether to stop.

Stop rules.

| Result | What it means | What you do |
|---|---|---|
| Pass | No blocking findings left | Record the minor ones, do not fix them, go to approval |
| Converged | The reviewer shows a blocking issue persisting, with the earlier and current finding and evidence in the note | Stop, even if new findings appear. A shared topic label or a new refinement is not enough to call it converged |
| Limit | Round three is done | Stop |
| Continue | Blocking findings remain | Fix only the blocking findings, then run the next round |

- Only blocking findings earn another round. Do not edit for minor findings mid-loop. They stay recorded for the person, and new text only gives the next round more to review.
- In a later round, the reviewer checks every earlier finding and raises new blocking ones only for problems your changes introduced or exposed.
- Never run a fourth round or re-review an unchanged note.

## After the loop

- Add a "Reviewer concerns" section to the note built straight from the verdicts. Recording a concern does not mark it fixed.
- At the limit or on convergence, list the unresolved blocking findings as numbered gaps. If you applied fixes after the last round, list them as fixes not re-verified. The person must accept that explicitly before approval.
- Count honestly. Findings found counts every observation across rounds. Fixed counts only what a later reviewer confirmed resolved. A fix you attempted is not a confirmed fix.
- If the reviewer fails, times out or is unavailable, stop the loop and present the note as unreviewed, saying so plainly and giving the cause. Keep the findings of any earlier valid rounds visible. A missing or invalid verdict is a failure, never a pass. The review is a quality bonus, not an approval gate.

Report the result to the person in a short block. Rounds run, findings found, findings confirmed fixed, what remains blocking and minor, and where the verdicts are saved.

## Related

- [design-note.md](design-note.md) - design note, approval; what is under review and what comes after.
- [questionnaire.md](questionnaire.md) - theirs pile; questions only someone else can answer.
- [second-opinion.md](second-opinion.md) - cold read; an outside view earlier in the session.
- [../code-review.md](../code-review.md) - blocking vs minor, review rounds; the same discipline for code.
- [../write-plan.md](../write-plan.md) - plan review; the review that follows the plan.
- [../verify-work.md](../verify-work.md) - evidence; never calling an unverified result clean.
- [../write-plan/spec-quality-gate.md](../write-plan/spec-quality-gate.md) - executability review; the gate a spec passes before building.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md) - subagent brief; briefing the fresh reviewer.
