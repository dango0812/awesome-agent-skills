# Design critique

How to give structured design feedback on a mockup, screenshot or screen, how to phrase and rank it so it gets acted on, and how to take in feedback from owners and stakeholders without losing what they meant.

Keywords: design critique, design feedback, critique this mockup, review this design, crit, usability feedback, visual hierarchy, consistency, severity, stakeholder feedback, feedback format, i notice i wonder what if, first impression, 디자인 크리틱, 디자인 피드백, 시안 검토, 목업 리뷰, 디자인 평가, 피드백 정리, 이해관계자 피드백

## When to use it

Someone shares a design (a mockup, a screenshot, a design file link, a running screen, or a description) and asks what you think, at any stage from early exploration to final polish. For a full graded audit of a live site with fixes, use [design-review-live-audit.md](design-review-live-audit.md). For a plan with no pixels yet, use [plan-design-review.md](plan-design-review.md).

## What to get first

- The design itself. If a file or link is given, open it; a design tool export or screenshot is enough. If only a description, work from it and say the critique is from a description.
- Context. What it is, who it is for, and the stage (exploration, refinement, final). "A checkout flow for a business tool" changes the advice.
- Focus, if any. "Just the navigation" or "focus on mobile" buys depth on one area.

Headless with no context, infer the audience and stage from the design, state your reading at the top, and critique the whole thing.

## The framework

Work through five lenses in order.

### 1. First impression, in two seconds

- What draws the eye first? Is that the right thing?
- What is the emotional reaction?
- Is the purpose clear at once?

A useful shape. "It communicates (what). I notice (one thing). My eye goes to 1, 2, 3. In one word, (word)." If the first three things are not what the designer meant, the hierarchy is lying.

### 2. Usability

- Can the user reach their goal?
- Is navigation obvious?
- Do interactive elements look interactive?
- Are there steps that could go?

### 3. Visual hierarchy

- Is there a clear reading order?
- Are the right things emphasized?
- Is white space doing work, or left over?
- Does the type create the hierarchy, through size, weight and spacing?

### 4. Consistency

- Does it follow the design system?
- Are spacing, color and type consistent?
- Do similar elements behave the same?

### 5. Accessibility

- Text contrast (4.5 to 1 for body, 3 to 1 for large text and meaningful graphics).
- Target sizes (24 by 24 pixels at WCAG AA, 44 on touch surfaces).
- Readability, size and line height.
- Alternative text for meaningful images.

The detailed thresholds are in [design-audit-checklist.md](design-audit-checklist.md) and [accessibility-wcag-22.md](accessibility-wcag-22.md).

## How to phrase feedback

- Be specific. "The call to action competes with the navigation", not "the layout is confusing".
- Explain why. Tie each point to a design principle or a user need.
- Offer an alternative. Do not only name problems.
- Say what works. Good critique includes what to keep, so it does not get lost in the next round.
- Match the stage. Exploration gets feedback on direction and concept; final polish gets feedback on pixels. Pixel notes on an early sketch waste everyone's time.

Four sentence openers keep feedback honest about what kind of statement it is.

| Opener | Kind | Example |
| --- | --- | --- |
| I notice | Observation | I notice the price is below the fold on a phone. |
| I wonder | Question | I wonder whether first time users know what "Sync" does. |
| What if | Suggestion | What if the empty state offered to import a file? |
| I think, because | Reasoned opinion | I think the second button should be quieter, because two filled buttons split the choice. |

Rules that apply to every finding.

- "Change X to Y because Z", never "the spacing feels off".
- Name the broken principle. A judgment with no principle behind it is taste, and should be labeled as taste.
- Name the generic look plainly when you see it (see [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md)). Most people cannot see it until it is named.
- Five to ten well argued points beat twenty vague ones.

## Severity

| Severity | Meaning | Example |
| --- | --- | --- |
| Critical | Blocks the user's goal or breaks trust | The submit button is below a sticky footer on phones |
| Moderate | Slows the user or weakens the design noticeably | Two buttons with equal weight split the main choice |
| Minor | Polish | Icon stroke widths vary |

In a live audit, the same idea uses High, Medium and Polish and feeds the grades. Taste issues are never critical. Mark them as taste so the owner can choose.

## Output template

```markdown
## Design critique, <design name>

Stage and audience assumed: <exploration, refinement or final; who it is for>

### Overall impression
<one or two sentences, what works and the biggest opportunity>

### Usability
| Finding | Severity | Recommendation |
|---|---|---|
| <issue> | Critical, Moderate or Minor | <fix> |

### Visual hierarchy
- What draws the eye first: <element>, and whether that is right
- Reading flow: <how the eye moves>
- Emphasis: <are the right things emphasized>

### Consistency
| Element | Issue | Recommendation |
|---|---|---|
| <type, spacing, color> | <inconsistency> | <fix> |

### Accessibility
- Color contrast: <pass or fail for key text, with ratios>
- Touch targets: <adequate or not>
- Text readability: <size, line height>

### What works well
- <observation>
- <observation>

### Priority recommendations
1. <most impactful change>, why and how
2. <second>, why and how
3. <third>, why and how
```

## With a design tool or feedback data at hand

When you can open the design file itself, inspect its components, tokens and layers, and compare them with the design system rather than judging from pixels alone. When user feedback or support tickets are available, check design decisions against what users actually complained about, and cite them.

## Taking in feedback

From owners, stakeholders or a comparison of variants.

1. Read everything they gave before asking anything. If they rated variants or wrote notes, do not ask them again which one they prefer.
2. Play it back in a fixed shape and get a yes before acting.

```
What I understood:
Preferred: variant B
Ratings: A 4, B 5, C 2
Your notes: "love the spacing on A", "bigger call to action"
Direction: go with B, borrow A's spacing, larger primary button
Is this right?
```

3. Separate the kinds of feedback. A requirement ("must show the price") is applied. A preference ("I like blue") is applied unless it breaks a principle, in which case say what it costs once and then follow the owner. A problem statement ("this feels slow") is diagnosed before it is solved; the fix they suggest may not be the best one.
4. When two stakeholders disagree, do not average them. Name the disagreement, the principle each side protects, and a recommendation, and let the owner decide.
5. When you get a second opinion from an independent reviewer, compare answers question by question. Mark each point confirmed (both agree), disagree (show both views), or not specified (not enough information). A disagreement on a design choice with sound reasoning on both sides is a taste decision for the owner. Never present one reviewer's view as consensus.
6. Keep a record of what was decided and why, so the next round does not reopen settled choices without new evidence.

## Related

- [design-review-live-audit.md](design-review-live-audit.md), design review, a graded audit of a running site with fixes.
- [plan-design-review.md](plan-design-review.md), design feedback, critiquing a plan before it is built.
- [design-audit-checklist.md](design-audit-checklist.md), visual hierarchy, the itemized checks behind each lens.
- [design-exploration-and-variants.md](design-exploration-and-variants.md), stakeholder feedback, comparison boards and choosing between variants.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), design critique, naming the generic look.
- [ux-research-and-usability.md](ux-research-and-usability.md), usability feedback, testing with real users instead of opinions.
