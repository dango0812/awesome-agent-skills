# Alternatives

How to generate two or three approaches that differ in kind, describe each in a fixed shape, recommend one tied to the goal, and get an explicit choice before writing the design note.

Keywords: approaches, alternatives, options, tradeoffs, design options, minimal viable, ideal architecture, lateral approach, recommendation, effort, risk, reversibility, compare options, pick an approach, 대안, 접근법, 선택지, 트레이드오프, 장단점, 설계 대안, 추천안, 최소 구현, 이상적 구조

## When

Once you understand what they want and before you write anything up. This is about how it gets built. For what they want, get them describing first ([question-craft.md](question-craft.md)). A menu shown before the why is known steers them.

## Generate, then cut

1. Come up with several real alternatives.
2. Drop the weak ones. Drop any that work against why they want it, and any that existing work rules out.
3. Keep two or three, sketched concretely enough to picture and grounded in what the project actually does.

At least two. Three for anything non-trivial. Never jump straight to one solution.

The set should include these.

- A minimal option. Fewest files, smallest diff, ships fastest.
- An ideal option. Best long-term path, the cleanest design.
- Optionally a lateral option. An unexpected approach or a different framing of the problem. If a second opinion proposed a prototype, it can seed this one.
- Doing nothing, when that is a real choice.

In a memo session, the alternatives are candidate actions (a quota, a payment link, delivering by hand, shipping the wedge), not implementations. See [pivot-discovery.md](pivot-discovery.md).

## The shape of each approach

```
Approach A: <name>
  Summary: <one or two sentences>
  Effort: S, M, L or XL
  Risk: low, medium or high
  Pros: <two or three>
  Cons: <two or three>
  Reuses: <existing code, patterns or tools it builds on>
  Coverage: <how much of the edge and error cases it handles>
  Reversal: <how hard it is to undo>

Approach B: <name>
  ...

Approach C: <name> (only if a meaningfully different path exists)
  ...

Recommendation: B, because <one line tied to the stated goal>.
```

## Recommend exactly one

- Tie the reason to the goal the person stated, not to general taste.
- Prefer the option that covers edge and error cases when the shortcut saves little. At equal coverage take the smaller diff.
- Take a position even when it is close, and say what would change your mind.

## Wait for the choice

- Send the approaches in a message of their own and ask which way they want to go. Wait, even when one clearly wins. A winning approach still needs an explicit choice. Writing the recommendation and carrying on is exactly the failure this step prevents.
- If they already handed you the how (they talk only about outcomes), say you will go with your pick instead of asking.
- When there is honestly one sensible way, say so in that message and explain why the others do not fit. The design comes in the next message. If that was clear from the start, the first message can carry the short design itself (see [question-craft.md](question-craft.md)).
- In a headless run, pick by the rules above, write the reason, and list the choice under assumed in the note.

## Size the work after the choice

Once they pick, say how big the work is in plain words. They can override it.

| Size | Design note |
|---|---|
| A small change | A short note. What you already covered together, written down, a line or two per point. |
| A project | The full written design ([design-note.md](design-note.md)). |

Short or full, the note keeps an approaches part. The two or three ways considered, what each trades, which one they picked and why. If the work grows mid-task, stop, say so, and step up a size.

## Red flags

- One approach presented as the only way, with no alternatives.
- Twenty ideas in a list. Cut to two or three distinct directions with a pick.
- Options that differ only in naming or detail, not in kind.
- No recommendation, or a recommendation with no reason tied to the goal.
- Writing the design note before the person picked.

## Related

- [question-craft.md](question-craft.md) - get them describing; what comes before the options.
- [idea-evaluation.md](idea-evaluation.md) - value, feasibility, differentiation; scoring directions before you pick.
- [design-note.md](design-note.md) - approaches considered; where the choice is recorded.
- [visual-companion.md](visual-companion.md) - side-by-side options; showing approaches that look different.
- [second-opinion.md](second-opinion.md) - prototype suggestion; a seed for the lateral option.
- [../lean-code.md](../lean-code.md) - smallest diff; the minimal option done right.
- [../write-plan.md](../write-plan.md) - plan; what the chosen approach turns into.
- [../write-plan/review-ceo-scope-modes.md](../write-plan/review-ceo-scope-modes.md) - scope, expand or cut; sizing the chosen approach.
