# Ad creative, the working process

Generate and iterate ad copy and concepts at scale (headlines, descriptions, primary text, concepts for static and video), grounded in real customer material, framed by funnel stage, checked against specs, and improved from performance data.

Keywords: ad creative, ad copy, ad headlines, responsive search ads, meta ads copy, creative testing, angles, grounded inputs, iteration log, creative batch, funnel stage, test hypothesis, 광고 소재, 광고 카피, 광고 헤드라인, 소재 테스트, 크리에이티브 반복, 소재 기획

## Before starting

Read the context file and its learnings first, so angles, offers and formats already tested are not proposed as new, and read any brand file for colors, type, logos and imagery ([positioning-context-doc.md](positioning-context-doc.md), [brand-guidelines.md](brand-guidelines.md)). Then gather what is missing:
1. Platform and format (search, display, feed, stories, video), new or iterating.
2. Product and offer (product, feature, trial, demo, lead magnet), the core value in one sentence, what the customer gets and how fast, the difference from competitors.
3. Audience and awareness stage (problem, solution or product aware), pains, desires, what they already believe, likely objections.
4. Performance data if iterating (what runs, winners and losers by click-through, conversion, cost per action or `ROAS`, angles already tested).
5. Constraints (voice, words to avoid, compliance, mandatory brand names, trademarks, disclaimers).

Headless, use the context file, state assumptions, and never invent claims.

## Modes

1. Generate from scratch. Extract the core message (what changes in the customer's life), map it to the funnel stage, pick a framework, write 5 to 10 headlines per formula, write body copy per platform within limits, run quality checks.
2. Iterate from data. Pull performance, find winning patterns, double down on winning themes with fresh phrasing, open one or two new angles, validate specs, deliver.
3. Scale variations of a winner. Lock the core message, vary one element at a time (hook, proof, call to action, format), adapt across platforms, and produce a matrix of angles by platform.
4. Scaled static batches from grounded inputs ([adcreative-static-templates.md](adcreative-static-templates.md)), run daily as the creative drop loop ([loops-catalog-1.md](loops-catalog-1.md)).
5. Creative strategy, deciding which ads are worth making before making them ([adcreative-review-and-roadmap.md](adcreative-review-and-roadmap.md)), with hooks from [adcreative-hooks-and-angles.md](adcreative-hooks-and-angles.md).

## Grounded inputs

Most AI ad generation fails on grounding, not output. Ungrounded concepts are plausible but based on training data, not on what converts for this brand. Keep a durable folder.

```text
inputs/winning-ads/   10 to 20 screenshots of the best ads from the last 90 days
inputs/reviews/       50 to 100 customer reviews as text
inputs/comments/      top comments from existing ads: objections, unprompted praise, customer-raised angles
brand/                voice document, colors, logo, product screenshots
outputs/YYYY-MM-DD/   dated batches
```

Winning ads carry proven hooks and structures. Reviews carry the buyer's exact words for pain and transformation, so quote them rather than paraphrase. Ad comments are the most skipped and most valuable input, since objections become FAQ-style ads and unprompted praise surfaces angles you did not write. Every concept cites its source, nothing is invented, and if winning ads or reviews are missing, stop and ask rather than generate ungrounded. Refresh winning ads as new ads scale and reviews and comments monthly.

## Framing by funnel stage

| Stage | Frame | Approach | Works well |
|---|---|---|---|
| Awareness | Problem, amplify, hint at solution | Lead with the pain in the words they use when complaining to a colleague. Relate, do not pitch | Curiosity, statistic and "you know that feeling" hooks |
| Consideration | Solution, mechanism, proof | Explain through the outcome, show how you work differently, start using proof | Benefit-first, comparison, how it works |
| Decision | Proof, risk removal, urgency | Results with numbers, guarantees, free trials, only real urgency | Social proof, guarantee-first, before and after |

Copy frameworks themselves (problem-agitate-solution, before-after-bridge, attention-interest-desire-action and others) are in [copy-frameworks.md](copy-frameworks.md).

## Angles first, then variations

Set three to five angles, each a different reason to click.

| Angle | Example |
|---|---|
| Pain | "Stop wasting time on X" |
| Outcome | "Achieve Y in Z days" |
| Social proof | "Join [real number] teams who..." |
| Curiosity | "The X approach top teams use" |
| Comparison | "Unlike X, we do Y" |
| Urgency | "Limited time: X free" (only when true) |
| Identity | "Built for [role]" |
| Contrarian | "Why [common practice] does not work" |

Headline formulas. Benefit first, `[verb] [specific outcome] [timeframe or qualifier]` ("Hire senior engineers in 2 weeks, not 4 months"). Curiosity, a surprising or counterintuitive angle ("Why your best customers leave at 90 days"). Social proof, `[number] [people] [outcome]`. Real urgency ("Q1 pricing ends March 31"), never shouting fake deadlines, which also get rejected. Problem agitation ("Still losing 40% of sign-ups before they see value?", with real data).

Within each angle, vary word choice, specificity (numbers or general), tone (direct, question, command) and structure (short punch or full benefit). Across a batch, vary sentence shapes, since ten variations opening the same way read as generated.

## Quality standards

- Specific over vague ("cut reporting time 75%", only if true), benefits over features, active voice, real numbers.
- No unsupported "best" or "leading", no jargon the audience will not recognize, no all caps or heavy punctuation, no clickbait the landing page cannot deliver.
- Use the exact product name everywhere unless a short form is approved.
- Descriptions complement headlines rather than repeat them, adding proof, handling objections ("no card required"), reinforcing the call to action, or real urgency.
- Machine tells ([copy-ai-tells.md](copy-ai-tells.md)) plus ad-specific ones: stacked negations to fit a limit ("No setup. No fees. No contracts.", keep the one that matters and use the space for a fact), hook slop ("Stop scrolling", generic "POV:", fine only when hyper-specific), and call-to-action slop ("Get started today", name the action and what they get).

Write test hypotheses that can lose. Name the metric (click-through, conversion, cost per action, thumb-stop rate), the comparison (which control or sibling concept, which audience), the direction and, with a baseline, a size ("+15% click-through against concept A"). "This will resonate with renters" cannot lose. The hypothesis follows from the angle's motivation so the result teaches something about the audience.

## Specs

Verify every piece against platform limits before delivering and offer a trimmed version of anything over ([adcreative-platform-specs.md](adcreative-platform-specs.md)). For responsive search ads, headlines must make sense alone and in any combination, pin only when necessary, and include at least one keyword headline, one benefit headline and two or three call-to-action headlines.

## Iterating from data

1. Ask which metric matters (click-through, conversion or `ROAS`).
2. Winners. Themes, structures (questions, statements, commands, numbers), recurring words, length, hook type, funnel stage, emotional driver (fear, ambition, fear of missing out, frustration, relief), the call to action, and what the winner has that others lack (specific numbers, customer voice, direct benefit).
3. Losers. Angles that fell flat and shared patterns (too generic, too long, wrong tone).
4. New creative. Double down on winning themes with fresh phrasing, extend winning angles, test one or two new angles, avoid loser patterns.
5. Log it.

```text
Iteration log
Round, date
Top performers with metrics
Winning patterns
New variations: count of headlines and descriptions
New angles tested, angles retired
```

Allow roughly 1,000 or more impressions before judging, change one variable per cycle, and never iterate on gut feeling when data exists. Account-level decisions (kill, keep, scale) are in [ads-strategy.md](ads-strategy.md).

## Batch workflow

Split into headlines (for clicks), descriptions (for conversion) and primary text (for engagement on feed platforms). Generate in waves: core angles with five variations each, then extensions of the top two angles, then wild cards (contrarian, emotional, specific). Filter out anything over limits, duplicates and near-duplicates, flag possible policy issues, and check headline and description pairs make sense together. Picking 5 winners from 50 concepts beats picking 5 from 10.

## Output

```text
Angle: [pain, manual reporting]
Headlines (30 character limit)
1. "Stop Building Reports by Hand" (29)
2. "Reports in 5 Min, Not 5 Hrs" (27)
Descriptions (90 character limit)
1. "[Proof-backed line with a real number]. Start free." (count)
```

For ten or more variations offer a CSV with columns per headline and description plus platform, ready to upload. For static batches, a dated folder with an index (template and source per concept) and one file per concept. For stakeholder approval, a review page ([adcreative-review-and-roadmap.md](adcreative-review-and-roadmap.md)). When iterating, add a summary (counts analyzed, top and worst performer with metric, pattern) and recommendations (pause, scale, test next).

## Common mistakes

Headlines that only work together, ignored limits, variations that differ only in wording, no call-to-action headlines, generic descriptions ("learn more about our solution"), iterating without data, generating without grounding, skipping ad comments, testing many things at once, and retiring creative too early.

## Related

- [adcreative-hooks-and-angles.md](adcreative-hooks-and-angles.md), hooks, the hook system and awareness headlines.
- [adcreative-static-templates.md](adcreative-static-templates.md), static ads, the template library.
- [adcreative-video-ads.md](adcreative-video-ads.md), video ads, video formats and production.
- [ads-strategy.md](ads-strategy.md), paid ads, campaigns, targeting and budgets.
