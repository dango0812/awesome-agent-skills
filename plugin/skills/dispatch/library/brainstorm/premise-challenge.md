# Premise challenge

How to write down what the request takes for granted, test each premise before any solution is proposed, and reframe the ask when the framing is the problem.

Keywords: premise, premises, challenge assumptions, hidden assumption, reframe, right problem, symptom, do nothing, cost of inaction, real vs hypothetical, define terms, ambiguous word, framing, steelman, existing solution, 전제, 전제 검증, 가정 검증, 숨은 가정, 문제 재정의, 리프레이밍, 진짜 문제, 아무것도 안 하면

## When

After the first round of questions and any landscape search, and before you generate approaches. Also run it on a fully formed plan the person brings, even when you skip the interview. A plan nobody has tested still has premises.

## The questions to ask of every request

1. Is this the right problem, or a symptom of one? Would a different framing give a far simpler or far bigger solution?
2. What happens if we do nothing? Is the pain real and felt now, or hypothetical?
3. What already solves part of it? Existing code, utilities, flows and patterns in the project, a library, a platform feature, a manual workaround people already use. Map what could be reused.
4. Is this the narrowest wedge, or a platform built before the first feature is proven? For product work, apply the diagnostic in [startup-diagnostic.md](startup-diagnostic.md) and ask whether its evidence supports this direction.
5. Does the plan hit the pain directly, or only a proxy for it?
6. Does a key word have several readings? "Faster" can mean latency, throughput or how fast it feels. List the readings with the effort of each and ask which one matters.

For side projects, hackathons and learning, keep it light. Ask whether there is a cooler or simpler angle they have not considered. Never kill the energy.

## Check the framing of an answer

After the first real answer, check how it is framed before going on.

- Language precision. Are the key words defined? "AI space", "seamless experience", "better platform" are not. Ask them to define the word so it could be measured.
- Hidden assumptions. What does the framing take for granted? "I need to raise money" assumes capital is required. "The market needs this" assumes demand nobody has shown. Name one assumption and ask whether it has been checked.
- Real against hypothetical. "I think developers would want" is hypothetical. "Three engineers on my last team lost ten hours a week to this" is real.

If the framing is loose, reframe it constructively instead of tearing the question down. Say what you think they are actually building, in one or two sentences, and ask whether that captures it better. Then go on with the corrected framing. This should take a minute, not ten.

## Write the premises down

State the premises as numbered, plain statements and ask the person to confirm each one.

```
Here are the premises I am working from.

1. <premise>. Agree or disagree?
2. <premise>. Agree or disagree?
3. <premise>. Agree or disagree?

Do these hold, or should we rethink any of them?
```

- Fold in what the landscape search found. A reason the usual approach fails becomes a premise to test. Solid conventional wisdom raises the bar for any premise that contradicts it. See [landscape-search.md](landscape-search.md).
- If they push back on a premise, revise your understanding and confirm the revised list before going on to approaches.
- Every premise in the design note either has evidence next to it or is marked assumed.

## Take a position

- Challenge the strongest version of their claim, not a weak one. If you can, state the best case for their view first, then test it.
- On each premise say whether you think it holds and what evidence would change your mind.
- When a second opinion challenges a premise, show both sides and let the person decide. See [second-opinion.md](second-opinion.md).

## Examples of reframes

- "Make onboarding seamless" becomes "find the one step where most new users drop off and cut it".
- "Build a dashboard for our metrics" becomes "keep one list of running experiments" once the questions show the real gap (see [intent-confirmation.md](intent-confirmation.md)).
- "Help small restaurants compete with delivery apps" becomes "keep a restaurant's regulars ordering direct" once the pain turns out to be commission on repeat customers (see [idea-refine-examples.md](idea-refine-examples.md)).
- "Our retros are stale" becomes "nothing changes after a retro" once the questions show the action items die.

## Common mistakes

- Proposing solutions before the premises are written and confirmed.
- Treating a symptom as the problem because it was named first.
- Accepting "nothing exists, so the opportunity is huge". If nobody is doing anything about it, the pain is usually weak.
- Dissolving the question instead of reframing it. The person came with a need. Sharpen it, do not argue it away.
- A premise list nobody confirmed, quietly carried into the note as fact.

## Related

- [startup-diagnostic.md](startup-diagnostic.md) - demand, status quo, wedge; the product-specific premise tests.
- [landscape-search.md](landscape-search.md) - conventional wisdom; findings that feed the premise list.
- [second-opinion.md](second-opinion.md) - challenged premise; an outside read that tests the list.
- [idea-refine-frameworks.md](idea-refine-frameworks.md) - first principles, assumptions; tools for breaking a premise down.
- [idea-evaluation.md](idea-evaluation.md) - assumption audit; ranking assumptions by how fatal they are.
- [../root-cause.md](../root-cause.md) - symptom vs cause; the same question for bugs.
- [../write-plan/review-ceo-premise-and-scope.md](../write-plan/review-ceo-premise-and-scope.md) - premise challenge; the same test run on a written plan.
