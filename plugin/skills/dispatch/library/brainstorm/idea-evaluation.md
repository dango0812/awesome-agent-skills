# Idea evaluation

How to converge. Cluster the ideas that resonated into two or three directions, stress-test each on user value, feasibility and differentiation, audit the assumptions, scope the smallest version, and write a one-pager with a Not Doing list.

Keywords: plan and build, build an mvp, web service mvp, new web service, new app, build from scratch, greenfield, evaluate ideas, converge, stress test, painkiller vs vitamin, user value, feasibility, differentiation, assumption audit, riskiest assumption, MVP scope, not doing list, one-pager, decision matrix, value vs feasibility, 아이디어 평가, 수렴, 진통제와 비타민, 실현 가능성, 차별화, 가정 감사, 최소 기능 제품, 하지 않을 일, 한 장 요약, 서비스 기획, 새 서비스, 새 앱, MVP 만들기, 처음부터 만들기

## Phase 2. Evaluate and converge

After the person reacts to the variations (which ones resonate, where they push back, what they add), switch to converging.

1. Cluster what resonated into two or three distinct directions. Each should feel meaningfully different, not a variation on a theme.
2. Stress-test each direction on the three dimensions below. Not every criterion fits every idea. Pick the ones that matter for this context.
3. For each direction name what you are betting is true but have not checked, what could kill it, and what you are choosing to ignore and why that is fine for now. This is where most ideation fails. Do not skip it.

Be honest, not supportive. If an idea is weak, say so, kindly and specifically. A good partner is not a yes machine. Push back on complexity, question the real value, and point out when there is nothing there.

## User value

The most important dimension. If the value is unclear, nothing else matters.

Painkiller or vitamin.

- A painkiller solves an acute, frequent problem. People seek it out and switch from what they use now. Signs. They describe the problem with emotion, they have built workarounds, they will pay.
- A vitamin is nice to have. It makes something a little better. Signs. People nod, say "cool", and do not change what they do.

Questions.

- Can you name three specific people who have this problem now?
- What do they do today instead? The real competitor is always the current workaround.
- Would they switch, and what would make them?
- How often do they hit the problem? Daily beats monthly.
- Is it pull (people ask for it) or push (you think they should want it)?

Red flags. "Everyone could use this." "It is like X but better" (small improvements rarely change behavior). A problem that is real but rare, since high intensity at low frequency seldom justifies a product.

## Feasibility

Technical.

- Does the core technology exist and work reliably?
- What is the hardest technical problem? Is it known to be hard, or new?
- Does it depend on third parties, APIs or data you do not control?
- What is the minimum stack? If the answer is "a lot", that is a signal.

Resources.

- What is the minimum team and effort for a first version?
- Does it need expertise you do not have?
- Are there regulatory, legal or compliance requirements?

Time to value.

- How soon can something be in front of users?
- Is there a version that delivers value in days or weeks, not months?
- What is the critical path, and what must happen first?

Red flags. "We just need to solve a hard research problem first." Several dependencies that all have to work at once. A first version that still takes months, which means it is not minimal yet.

## Differentiation

What makes it different, not just better.

- If a user described it to a friend, what would they say, and is that compelling?
- What one thing does it do that nothing else does? If you cannot name one, that is a problem.
- Is the difference durable, or can a competitor copy it in a week?
- Do users care about the difference, or only the builders?

Kinds of differentiation, strongest first.

1. New capability. Does what was impossible before.
2. Ten times better on one key dimension, enough to change behavior.
3. New audience. Brings an existing capability to people who were left out.
4. New context. Works where existing solutions fail.
5. Better experience. Same capability, far simpler to use.
6. Cheaper. Same thing at a lower cost. The weakest, easily competed away.

Red flags. Differentiation that is all technology and no user experience. "Faster, cheaper, prettier" with no structural reason. The differentiating feature is not the one users care most about.

## Assumption audit

For each direction, sort the assumptions into three groups.

| Group | Meaning | Example | When to test |
|---|---|---|---|
| Must be true | If wrong, the idea dies | People will share their data with us | Before building |
| Should be true | If wrong, success suffers but the core survives | People prefer self-serve to a sales call | Early, adjust the approach if wrong |
| Might be true | Secondary features and optimizations | People will share results with teammates | After the core is proven |

## Choosing a direction

Place each direction on this grid.

| | High feasibility | Low feasibility |
|---|---|---|
| High value | Do this first | Worth the risk |
| Low value | Only if trivial | Do not do this |

Use differentiation to break ties inside a quadrant.

## Scope the smallest version

1. One job, done well. The first version nails exactly one user job, not three done halfway.
2. Riskiest assumption first. The first version exists to test the assumption most likely to be wrong.
3. Time box, not feature list. Ask what you can build and test in a set time, not which features you need.
4. The Not Doing list is mandatory. Name what you cut and why. It stops scope creep and forces honest priorities.
5. If it is not a little embarrassing, you waited too long. The first version should feel incomplete to the builder.

## Phase 3. The one-pager

```markdown
# <Idea name>

## Problem statement
<one-sentence How Might We framing>

## Recommended direction
<the chosen direction and why, two or three paragraphs at most>

## Key assumptions to validate
- [ ] <assumption> - <how to test it, with a number and a time window>
- [ ] <assumption> - <how to test it>
- [ ] <assumption> - <how to test it>

## Smallest version
<the minimum that tests the core assumption. What is in, what is out.>

## Not doing, and why
- <thing> - <reason>
- <thing> - <reason>
- <thing> - <reason>

## Open questions
- <question that needs an answer before building>
```

The Not Doing list is often the most valuable part. Focus means saying no to good ideas, so make the tradeoffs explicit. Each item should be something they might want to do but should not yet, with a specific reason.

Ask whether to save it in the project's ideas folder (for example `docs/ideas/<idea-name>.md`) or somewhere they choose. Save only if they agree. Headless, save it and say where.

The output must be something they can act on (assumptions to test, a version to build, an experiment to run), not more things to think about. Get the person's confirmation of the direction before any building starts.

## Check

- A How Might We problem statement exists.
- The target user and the success criteria are defined.
- Several directions were explored, not just the first idea.
- Hidden assumptions are listed with a way to test each.
- A Not Doing list makes the tradeoffs explicit.
- The result is a written one-pager, not only conversation.
- The person confirmed the direction before any build.

## Related

- [idea-refine-frameworks.md](idea-refine-frameworks.md) - divergent phase, lenses; what comes before converging.
- [idea-refine-examples.md](idea-refine-examples.md) - worked sessions; evaluation and one-pagers in practice.
- [startup-diagnostic.md](startup-diagnostic.md) - demand evidence; the hard version of the user value test.
- [alternatives.md](alternatives.md) - recommendation; picking among approaches once the direction is set.
- [design-note.md](design-note.md) - non-goals, assumptions; where the one-pager's content lands for a build.
- [../experiment-loop.md](../experiment-loop.md) - validate assumptions; running the tests the one-pager lists.
- [../experiment-loop/loop-setup.md](../experiment-loop/loop-setup.md) - test an assumption, metric; setting up a fair test.
