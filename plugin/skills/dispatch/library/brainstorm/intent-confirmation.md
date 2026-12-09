# Intent confirmation

How to play back what you heard, restate the intent so it can be checked line by line, know when to stop asking, and tell a real yes from a polite exit.

Keywords: playback, restate intent, statement of intent, confirm understanding, explicit approval, sounds good, whatever you think, stop condition, 95 percent confidence, predict next three questions, shared understanding, out of scope, 의도 확인, 요약 확인, 승인, 명시적 동의, 범위 밖, 공유된 이해, 재진술

## Play back as you go

Do not save all the understanding for the end.

- As soon as you understand one part well enough to describe it (what it is for and who it serves, or how one piece behaves), describe that part back in about 200 to 300 words. Then return to questions about the next part. Playback and questions alternate through the whole talk. The last chunk covers what is left.
- Only what they said goes in as theirs. Anything you filled in goes in as your proposal, with your reason.
- End each chunk by asking what is wrong or missing.
- Before you send a chunk, check whether it describes something they will look at (a page, a screen, a schedule, a printout). If so, put a text sketch next to it. If the look itself is theirs to decide, offer the visual companion first, in its own message, and hold the chunk for the next one. See [visual-companion.md](visual-companion.md).

## The restate

When your confidence is high, write back what you now think they want. Keep it to about six lines in their language, shaped so they can confirm or fix each line.

```
Here is what I now think you want.

- Outcome: <one line>
- User: <who benefits>
- Why now: <what changed>
- Success: <how we will know it worked>
- Constraint: <the binding limit>
- Out of scope: <what we are explicitly not doing>

Yes, no, or refine?
```

The out-of-scope line is never optional. Half of all misalignment is silent disagreement about what is not being built.

## What counts as yes

Only an explicit yes passes the gate. These are not yes.

| They said | What it means | What to do |
|---|---|---|
| Whatever you think is best. | They are delegating, so they are not sure either. | Re-ask as two concrete options framed as a choice. |
| Sounds good. | Ambiguous. | Ask whether there is anything they would refine. Silence is not confirmation. |
| Sure, let's go. | Often a polite exit. | Same follow-up. |
| Silence, then "ok, start". | They gave up on the talk. They did not converge. | Stop and ask whether you missed something. |

If they correct you, fold the correction in and restate. Loop until you get a plain yes. A yes that followed a vague restate is hollow. Make the restate concrete and confirm again.

Approval covers only what was shown. "Sounds good" to an idea does not approve a design note nobody has seen.

## When to stop asking

You are done when you can say yes to this. Can I predict how they would react to the next three questions I would ask? If yes, stop interviewing and write the restate. If no, ask the next question.

This is a test you can check, not a feeling. Other stop signals.

- The unknowns left would not change the design.
- Every branch of the decision tree has been visited and nothing is silently assumed (see [decision-tree-grilling.md](decision-tree-grilling.md)).

It has a floor. If several rounds pass and you still cannot predict their answers, that tells you something about the ask, not that you should keep grinding. Say so, for example "I have asked six questions and still cannot predict your answers. Something basic is missing. Shall we step back?" Name what you think is missing.

## The terminal turn

When they confirm the restate with a plain yes, do three things in that turn and nothing else.

1. Give the confirmed statement of intent.
2. Offer the next paths. Save it as an intent note in the project's docs folder, go on to the approaches and the design note, or go straight to `write-plan` when the design is already settled.
3. End the turn. Do not call tools or start the next step in the same turn. Let them choose.

Save the note only when they agree. A saved file implies a yes they may not have given.

When the confirmed intent is "I want this, but I do not know how to scope it", the next step is generating directions (see [idea-refine-frameworks.md](idea-refine-frameworks.md)). When it is concrete (this thing, for these users, with these success checks), the next step is the approaches and the design note, then `write-plan`.

## Worked example

A request for "a dashboard for our metrics".

Without the interview, the agent starts picking chart libraries and layouts. It has assumed who it is for, which metrics, and what success looks like. Every one of those is a place the person can later say "that is not what I meant".

With the interview, it goes like this.

```
Hypothesis: you want a quick answer to "how are we doing?" in standup, and "dashboard" was the usual word for it.
Confidence: about 30. Missing: who asks, what the metrics are, what success looks like.

Q: When you ask "how are we doing?", who is asking? You, the team in standup, or someone above you?
Guess: the team in standup, since "we" usually scopes that way. If it is for leadership, the metrics and framing change a lot.
```

The person answers that it is only for them. They keep losing track of which experiments are running and how each is going early on.

```
New read: not a team dashboard. A personal experiment tracker. Confidence: about 60. Missing: what "how it is going" means, and what done looks like.

Q: Is the problem that you do not know which experiments exist, or that you cannot see their results in one place?
Guess: the second. You have a list somewhere, but the results sit in several tools and joining them by hand is the chore.
```

The person says it is the first. There is no list at all. The experiments are spread across separate documents.

Two questions in, the real ask is not a dashboard. It is a list. Different artifact, different scope, different work. The dashboard would have been wrong.

## Check

- A hypothesis with a confidence number came in the first turn.
- Every confidence below about 70 had a reason.
- Questions came one at a time, each with a guess.
- At least one "what would you want if you did not have to justify it" probe ran after a convention or buzzword answer.
- The restate has all six lines, out of scope included.
- The person gave a plain yes, not "whatever you think", not "sounds good", not silence.
- At the stop, you could predict their reaction to your next three questions.
- On the yes, the turn ended without starting the next step.
- Any handoff is framed in the confirmed intent, not the original vague ask.

## Related

- [question-craft.md](question-craft.md) - interview, one question at a time; the questions that lead here.
- [design-note.md](design-note.md) - design note, approval; where the confirmed intent is written down.
- [headless-defaults.md](headless-defaults.md) - approval without a person; what replaces the yes.
- [idea-refine-frameworks.md](idea-refine-frameworks.md) - scope unknown; the next step when the intent is clear but the shape is not.
- [../write-plan.md](../write-plan.md) - plan; the step after an approved design.
- [../write-plan/spec-writing.md](../write-plan/spec-writing.md) - confirmed intent; the spec written from it.
