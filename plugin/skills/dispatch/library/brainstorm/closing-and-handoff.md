# Closing and handoff

How to end a brainstorm once the note is approved. Reflect what you noticed with the person's own words, leave one assignment, recommend the next review, keep returning sessions continuous, and record only learnings that will save time later.

Keywords: closing, handoff, next step, assignment, follow-up, signals, reflection, next review, plan review, returning user, session history, learnings, status report, done with concerns, 마무리, 인계, 다음 단계, 과제, 후속 조치, 회고, 다음 리뷰, 학습 기록, 상태 보고

## Signals to track

While the session runs, notice which of these appear. They feed the "what I noticed" section of the note and the closing.

- A real problem someone actually has, not a hypothetical one.
- Specific users named as people, not categories.
- Pushback on premises. Conviction, not compliance.
- A problem other people need solved, not only the person.
- Domain expertise. They know the space from the inside.
- Taste. They cared about getting the details right.
- Agency. They are already building, not only planning.
- A premise defended with reasoning against a second opinion. Dismissal without reasons does not count.

Count only what happened. Stick to facts and quotes from the session. Do not add details nobody stated, such as how someone heard about the product.

## The reflection

One short paragraph that refers to specific moments and quotes the person back. Show, do not label.

- Good. "You pushed back when I challenged the second premise. Most people just agree."
- Weak. "You demonstrated conviction and independent thinking."

Encouragement is earned by specifics. If the evidence is thin, keep it short and factual. Save warmth for the close. The diagnostic itself stays direct.

## The assignment

Every session ends with one concrete thing to do next.

- Startup or memo. One real-world action with a date and a number, plus the kill or success line ([pivot-discovery.md](pivot-discovery.md)).
- Builder. The first build step, concrete.
- Feature work. Hand the approved note to `write-plan`.

## Recommend the next step

Map the note to the next review and say why in one line.

| The note is | Next |
|---|---|
| Ambitious, scope still open | A scope review that pressure-tests ambition and finds the best version, then `write-plan` |
| Well scoped | `write-plan`, which locks architecture, tests and edge cases. The default when unsure |
| Visual or UX heavy | A design pass with `ui-quality`, then `write-plan` |
| Several independent parts | `split-work` after the plan |

Offer to start it now when the person is present. Explain the stakes briefly. Skipping review means problems surface mid-build and cost rework. Let them choose, including "not now". Headless, go on to `write-plan` and say so in the report.

## Returning sessions

If the project keeps notes from earlier sessions, use them to make the relationship continuous.

- Open with the last assignment. "Last time you planned to sign three pilots by the 15th. How did it go?" If it was a different project, ask whether they are still on it. If no assignment was recorded, just welcome them back.
- Show the arc. Name the first design and the latest one, and what changed, such as users described as "small businesses" in the first session and by name now.
- Only when the evidence supports it (named users, pushback, sharper designs over time), ask whether a side project might be becoming a company. It must feel earned. Otherwise skip it.

Store per session the date, the mode, the topic, the signals seen, the note path and the assignment. Read these before writing the new session's record, or the new session will count as history.

## Record learnings

If the session found something non-obvious, record it where future sessions will look (the project's notes or memory file).

- Kind. A reusable pattern, a pitfall to avoid, a stated preference, an architecture decision, a tool insight, or how this project's environment works.
- Source. Observed in the code, stated by the person, inferred by you, or agreed by two independent readers.
- Confidence from 1 to 10. A pattern you verified in the code is 8 or 9. An inference you are unsure of is 4 or 5. A preference the person stated is 10.
- The files it refers to, so it can be flagged stale when they change.

Only real discoveries. Nothing obvious, nothing they already know. The test is whether it would save time in a future session.

## Status in the report

End the run with one status.

- Done. The note is approved and handed on.
- Done with concerns. Approved, but gaps or unverified fixes remain. List them.
- Blocked. Something outside your reach stops the work. Say what.
- Needs context. A fact or decision only the person can give is missing. Name it.

## Related

- [design-note.md](design-note.md) - approval, what I noticed; what the closing follows.
- [pivot-discovery.md](pivot-discovery.md) - assignment, kill line; the close of a memo session.
- [headless-defaults.md](headless-defaults.md) - report the reading; closing with nobody present.
- [../write-plan.md](../write-plan.md) - plan; the default next step.
- [../handoff.md](../handoff.md) - session notes; carrying context to the next session.
- [../retro.md](../retro.md) - learnings; looking back once the work is done.
- [../split-work.md](../split-work.md) - several parts; splitting a large approved design.
- [../handoff/save-note.md](../handoff/save-note.md) - session note; recording what the next session needs.
- [../write-plan/review-ceo-scope-modes.md](../write-plan/review-ceo-scope-modes.md) - scope review; the next step for an ambitious note.
