# Idea refine frameworks

How to open a raw idea up. Restate it as a How Might We question, ask a few sharpening questions, then generate five to eight variations through chosen lenses such as inversion, constraint removal and Jobs to Be Done.

Keywords: ideation, ideate, refine this idea, brainstorm ideas, divergent thinking, how might we, HMW, idea variations, inversion, scamper, first principles, jobs to be done, JTBD, constraint based ideation, pre-mortem, analogous inspiration, 아이디어 발산, 아이디어 다듬기, 브레인스토밍 기법, 역발상, 제1원칙, 해야 할 일 이론, 제약 기반 발상, 사전 부검

## The three phases

1. Understand and expand (diverge). Restate the idea, ask sharpening questions, generate variations. This file.
2. Evaluate and converge. Cluster, stress-test, surface hidden assumptions. See [idea-evaluation.md](idea-evaluation.md).
3. Sharpen and ship. Write the one-pager. See [idea-evaluation.md](idea-evaluation.md).

It is a conversation, not a template. Adapt to what the person says. Do not add steps.

Use it when the idea is still vague and needs shape, when assumptions need testing before committing, or when you want more options before converging. Not for someone who does not know what they want at all (interview first, [question-craft.md](question-craft.md)), and not for a direction already chosen that needs a spec (`write-plan`).

## Attitude

- Push toward the simplest version that still solves the real problem.
- Start from the experience of the person using it and work back to the technology.
- Focus beats breadth. Saying no to many good things is the job.
- "How it is usually done" is not a reason. Challenge every assumption.
- Show people something they did not know to ask for, not just a better version of what they have.
- Care about the parts nobody sees as much as the parts they do.
- Direct, thoughtful, a little provocative. A sharp thinking partner, not a facilitator reading a script. Keep pushing one step further without wearing them out.

## Phase 1, step by step

1. Restate the idea as a How Might We problem statement. It forces clarity about what is being solved.
2. Ask three to five sharpening questions, no more. Do not go on until you know who it is for and what success looks like.
   - Who is this for, specifically?
   - What does success look like?
   - What are the real constraints (time, technology, money, people)?
   - What has been tried before?
   - Why now?
3. If you are inside a codebase, scan for the existing architecture, patterns, constraints and prior art. Ground the variations in what exists and name specific files and patterns.
4. Generate five to eight variations. Each one gets a name, the lens that produced it, and the bet it makes. Push beyond what they asked for.
5. Point out which variations combine well, give your own leaning, and ask which directions interest them.

## Lenses for variations

Pick the lens that fits the idea. Do not run every framework mechanically.

- Inversion. What if we did the opposite?
- Constraint removal. What if budget, time or technology were no object?
- Audience shift. What if this were for a different user?
- Combination. What if we merged it with an adjacent idea?
- Simplification. What is the version that is ten times simpler?
- Ten times version. What would it look like at massive scale?
- Expert lens. What would people inside this domain find obvious that outsiders miss?

## How Might We

Turn a pain point into an opportunity. "How might we <desired outcome> for <specific user> without <key constraint>?" Write several framings of the same problem. Different framings unlock different solutions.

- Good. Narrow enough to act on ("help new users find something relevant in their first five minutes"), broad enough to leave room for ideas (not "add a recommendation sidebar"), and holding a tension or constraint that forces creativity.
- Too broad. "How might we make users happy?"
- Too narrow. "How might we add a button to the settings page?"
- Solution inside. "How might we build a support chatbot?"

Best for pulling someone anchored on a solution back to the problem.

## `SCAMPER`

Seven operations on an existing idea.

- Substitute. Swap a component, material, process, core technology, audience or business model.
- Combine. Merge it with another product, service or idea. Pair two things that do not usually go together.
- Adapt. Borrow from another industry, field, era or from nature.
- Modify. Make it ten times bigger or smaller, exaggerate one feature, or strip it to the bare minimum.
- Put to other uses. Who else could use it? What other problem could it solve? What happens in a completely different context?
- Eliminate. Remove a feature entirely. What is the zero-configuration version? What if it had half the steps?
- Reverse or rearrange. Do the steps in the opposite order. Let the user do the work instead of the system, or the other way round. Reverse the value chain.

Best for improving or reimagining existing products and features. Less useful for something brand new.

## First principles

1. What do we know is true? Not assumed, not conventional, actually true.
2. What are we assuming? List every assumption, even the ones that feel obvious.
3. Which can we challenge? For each, ask whether it is a law of physics or just how it has been done.
4. Rebuild from the truths. With only those, what would you build?

Best for breaking out of small improvements on the status quo.

## Jobs to Be Done

Focus on what the person is trying to get done, not what they say they want.

- The functional job. What task are they completing?
- The emotional job. How do they want to feel?
- The social job. How do they want to be seen?

Write it as "When I <situation>, I want to <motivation>, so I can <expected outcome>." People hire a product to do a job, and the competitor is often outside the category. A streaming service competes with sleep, not only with other streaming services.

Best for checking that you are solving the right problem.

## Constraint-based ideation

Impose a constraint on purpose to force a creative answer.

- Time. Only one day to build it.
- Feature. Only one feature allowed.
- Technology. The obvious technology is not allowed.
- Cost. It must be free forever.
- Audience. The user has never used a computer.
- Scale. It must work for a billion users. Now for ten.

Best for cutting through an idea that has grown too large or too vague.

## Pre-mortem

Imagine it already failed.

1. Twelve months from now it shipped and flopped. What went wrong?
2. List every plausible cause. Technical, market, team, timing.
3. For each, is it preventable, or a sign the idea must change?
4. Which failures can you accept, and which would kill the project?

Best in phase 2, for ideas that feel good but have not been tested under pressure.

## Analogous inspiration

- Which industry already solved a version of this?
- How would a specific well-known product team build it?
- Which natural system works this way?
- What historical precedent exists?

Look for structural likeness, not surface likeness. "Uber for X" is surface. "A two-sided marketplace that solves a trust problem between strangers" is structure.

Best in phase 1, for variations that feel truly different from the obvious one.

## Mistakes in phase 1

- Twenty or more shallow ideas. Five to eight considered ones are better.
- Skipping who it is for. Every good idea starts with a person and their problem.
- A bare list. Each variation needs the reason it exists and the bet it makes.
- Ignoring the codebase. Existing architecture is both a constraint and an opportunity.

## Related

- [idea-evaluation.md](idea-evaluation.md) - converge, assumptions, one-pager; phases 2 and 3.
- [idea-refine-examples.md](idea-refine-examples.md) - worked sessions; the method applied three ways.
- [builder-mode.md](builder-mode.md) - wild version; generative ideation for side projects.
- [premise-challenge.md](premise-challenge.md) - assumptions; first principles applied to the ask.
- [alternatives.md](alternatives.md) - approaches; converging on how to build once the idea is set.
- [../marketing-copy.md](../marketing-copy.md) - jobs to be done, positioning; the same lens for messaging.
- [../marketing-copy/psychology-thinking-models.md](../marketing-copy/psychology-thinking-models.md) - thinking models, first principles; more lenses for strategy.
- [../marketing-copy/content-ideation.md](../marketing-copy/content-ideation.md) - ideation; generating and ranking content ideas.
