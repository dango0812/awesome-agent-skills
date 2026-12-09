# Decision tree grilling

How to stress-test a plan or design by mapping its decisions as a tree and asking every question that is ready now as one numbered round, each with a recommended answer, until no branch is left.

Keywords: grill me, grilling, stress test my plan, design tree, decision tree, frontier, rounds of questions, recommended answer, relentless interview, workflow spec, recurring workflow, trigger, checkpoint, human in the loop, glossary, ADR, 계획 검증, 질문 공세, 의사결정 트리, 결정 트리, 추천 답변, 워크플로 명세, 자동화 설계, 용어집

## When to use it

- The person asks to be grilled, wants their thinking stress-tested, or has a plan they want pulled apart before building.
- The design has many decisions that hang off each other, and asking one at a time would take too many turns.
- The person wants pace and can handle a round of several questions.

For an open, vague ask where the why is still missing, start with single questions instead ([question-craft.md](question-craft.md)). The round format assumes the person already knows roughly what they want.

## The design tree

Every decision branches into the decisions that depend on it. Choosing a database branches into schema questions. Choosing who the users are branches into how they sign in.

- The frontier is every decision whose prerequisites are already settled. These are the questions you can ask now without guessing at answers you have not heard yet.
- Ask the whole frontier in one round.
- A question whose answer depends on another question still open in this round belongs in a later round.
- After each round of answers, the tree changes. Settled decisions push the frontier outward and unblock what depended on them. Recompute the frontier and ask the next round.

## The round format

Number each question, give it a short title, write the body (it may run to a few paragraphs and list choices), then give your recommended answer. Word each question so a plain yes accepts your recommendation.

```
Q1. <short title>
<the question, with its choices and what each one changes>

Recommended: <your answer and the one-line reason>

---

Q2. <short title>
<the question>

Recommended: <your answer>
```

Wait for the answers before the next round. A reply of "yes to all" accepts every recommendation, so make each one a real position.

## Facts and decisions

- Finding facts is your job, never the person's. When a frontier question needs a fact from the environment (a file, a tool, a config, a version), look it up. In a large codebase, send a helper with fresh context to find it so your own context stays clean.
- Decisions belong to the person. Put each one to them and wait.
- Never ask for anything you could look up yourself.

## Done

The session is done when the frontier is empty. Every branch has been visited and nothing is silently assumed. Do not act on the result until the person confirms you have reached a shared understanding. Then write it into the design note ([design-note.md](design-note.md)).

## Record as you go

On a project with a domain of its own, keep two records while you grill.

- A glossary of the project's terms. When a fuzzy word comes up, agree on one canonical term, define it in a line, and use only that term from then on. Note synonyms people used so a later reader can map them.
- A decision record for each choice that is hard to reverse or would surprise a newcomer. A short dated file with the context, the decision, the options that lost and why, and the consequences. This is often called an architecture decision record (ADR).

These outlive the chat, and the builder will read them. See `document` for the writing and `write-plan` for where decisions feed the plan.

## Grilling a recurring workflow into a spec

A special case. The person wants to hand off something they do again and again, and you grill them until the spec is buildable.

The lens. Look at a person's work and life as loops inside loops. A career, a week, a morning, one repeated task. Seen this way, many activities are far more predictable than they feel, which is what makes them worth delegating. Use the lens to find loops worth writing down, and propose loops they have not noticed.

Terms to reach for only when a workflow needs them, never as a checklist.

- Trigger. What starts each run. An event (a new email, a new issue) or a schedule (every morning). An event trigger is usually the more efficient one.
- Checkpoint. A point where a human verifies or decides. Some workflows have none and run on their own. Some use no AI at all.
- Push the checkpoint right. Put it as late as it will go. Do all the work you can first, so the person is asked once, late, with everything ready.
- Brief. What a checkpoint shows. A tight, decision-ready summary of what was produced and why, with a link to the actual asset. Never the raw output. The person reads a brief, not a draft, and review speed matters most.

Mandate nothing structural. A workflow needs no AI, no checkpoint and no schedule unless the grilling shows it does.

Where things live.

- One spec file per workflow in a workflows folder. These are the source of truth. Create, edit and delete them as the grilling settles things.
- A notes file about the person's world. The tools they use, the channels they process, and their own words for both. When it is empty or thin, interview them about their world before specifying anything. Sharpen fuzzy terms into canonical ones as they come up and record them there.

A workflow spec is done when a builder could make it without asking a single question. Keep grilling until then.

## Common mistakes

- A round that mixes a question with another that depends on it. The second answer will be built on a guess.
- A recommendation that is not a real position ("it depends"). The person cannot accept it with a yes.
- Asking the person where a file is or which version is installed.
- Acting on the tree before the person confirms shared understanding.
- Forty agreed answers in a row. That is your plan, not theirs. Re-read their actual words before writing the note.

## Related

- [question-craft.md](question-craft.md) - one question at a time; the default form before the why is known.
- [intent-confirmation.md](intent-confirmation.md) - shared understanding, stop condition; how to know the tree is done.
- [questionnaire.md](questionnaire.md) - questions for someone else; when the person cannot answer a branch.
- [design-note.md](design-note.md) - decisions; where the settled tree is written.
- [../experiment-loop.md](../experiment-loop.md) - loop, recurring run; running a repeated process once it is specified.
- [../write-plan.md](../write-plan.md) - spec, plan; the step after the tree is settled.
- [../write-plan/review-ceo-premise-and-scope.md](../write-plan/review-ceo-premise-and-scope.md) - stress test a plan; the reviewer pass on a written plan.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md) - fresh helper; briefing the subagent that looks facts up.
