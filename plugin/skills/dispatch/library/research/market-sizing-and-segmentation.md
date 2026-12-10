# Market sizing and segmentation

How to size a market both top-down and bottom-up, reconcile the two, and decide which candidate segments are real markets worth serving.

Keywords: market sizing, tam, sam, som, total addressable market, serviceable market, top-down, bottom-up, bottoms-up, fermi estimate, triangulation, market segmentation, segment scoring, needs-based segmentation, firmographic, five forces, market research brief, assumptions register, 시장 규모, 시장 규모 추정, 시장 세분화, 탑다운, 바텀업, 페르미 추정, 시장 조사

## When to open this

- Someone asks "how big is this market".
- You must choose which segments to target.
- You are reviewing a market size someone else produced.

Competitor research is in [competitive-analysis.md](competitive-analysis.md). Surveys that feed a sizing are in [survey-design-and-sample-size.md](survey-design-and-sample-size.md). Measuring a live campaign is `data-analysis`. Positioning and messaging are `marketing-copy`.

## Start with the decision

Before any number, write the decision the size will drive, who makes it, and the precision it needs (order of magnitude, plus or minus 20 percent, plus or minus 5 percent). Size to that tolerance. "$3.7142B" claims a confidence the inputs never have.

## The three numbers

- Total addressable market (TAM). Revenue if you won 100 percent of the category.
- Serviceable addressable market (SAM). The part of TAM your geography, segment focus and product can actually serve.
- Serviceable obtainable market (SOM). The realistic share of SAM you can win in the planning period, given capacity and competition.

## Always compute both ways

Top-down starts from a published total (an analyst report, a government statistic) and applies the serviceable share and the reachable share. It is fast but only as good as its source, and inherits that source's bias. The classic trap is "we only need 1 percent of a huge number".

Bottom-up starts from the count of potential customers times the price they would pay per year, then applies the serviceable share and a realistic adoption rate. It is slower, but every input is a unit you can defend.

```text
Top-down SAM  = published market value x serviceable share
Bottom-up SAM = potential customers x annual price x serviceable share
SOM           = SAM x obtainable share in the planning window
Gap           = |top-down - bottom-up| / the larger of the two
```

If the two differ by more than your tolerance, triangulation has failed and you do not yet have a defensible number. Do not average them. Averaging hides the disagreement. When nobody has set a tolerance, use 30 percent as a working default and say so in the report. Find which input is wrong: the published total, the customer count, the price, or the shares.

Worked example, all inputs assumed. Top-down: a $12B category, 30 percent in your regions, 40 percent in your segment gives a $1.44B SAM. Bottom-up: 48,000 companies in the segment and regions, $30,000 a year each, gives $1.44B. They agree, so the inputs are at least consistent. Say 2,000 of those companies are reachable and likely to buy in three years at that price; SOM is $60M.

## Fermi discipline

A market size is a chain of assumptions. Break the unknown into factors you can estimate, state the assumption and source for each, and carry the uncertainty through, for example as low, base and high values. The chain is the deliverable, not the single figure.

## Fallacies to check for

- Double counting overlapping segments, or the same revenue at several layers of the value chain.
- Percent of a big number with no bottom-up check.
- Treating category growth as your growth.
- Spurious precision when inputs are rough.
- An old or paywalled source quoted without its date and scope.

## Segments

A segment is useful only if it passes five tests.

| Test | Question | Gate |
| --- | --- | --- |
| Measurable | Can you size and identify it? | |
| Substantial | Is it large and profitable enough to serve? | Yes. A tiny slice is not a market |
| Accessible | Can you reach it through channels you can afford? | Yes. An unreachable segment is academic |
| Differentiable | Does it respond to your offer differently from other segments? | |
| Actionable | Can you design and run a program for it? | |

Score each candidate 1 to 5 per test. Any segment that fails substantial or accessible is dropped, however well it scores elsewhere, because those two fail silently most often. Label the rest target, watch or drop, and say why.

Bases of segmentation:

- Firmographic (industry, size, region) for businesses, demographic (age, income, role) for consumers. Easy to measure, weak at predicting behavior.
- Needs-based or behavioral, grouping by the job people are trying to get done. Better at predicting response, harder to measure.

The strongest approach pairs a needs-based core with a firmographic or demographic proxy you can actually target. "Solo founders who might want analytics" is a description, not a segment, until it passes the gates.

## Competitive context

Use five forces to judge how attractive a market is: rivalry among current players, threat of new entrants, threat of substitutes, supplier power, buyer power. Gather competitive intelligence only from public and ethically obtained sources: no misrepresenting who you are, no confidential or protected information, full compliance with the law. Detailed competitor work is in [competitive-analysis.md](competitive-analysis.md).

## Market research brief

```markdown
## Market research brief: <topic>
Objective: <research question>
Decision it informs: <decision, owner, date>
Precision needed: <order of magnitude | 20 percent | 5 percent>

### Sizing
Approach: both (default)
Top-down: market value <x> (source, date), serviceable share <y> (basis), reachable share <z>
Bottom-up: customers <n> (source), annual price <p> (basis), serviceable share, adoption
Result: TAM, SAM, SOM as low, base, high. Gap between methods: <percent>

### Survey plan, if primary data
<see the survey plan template>

### Segments
| Segment | Measurable | Substantial | Accessible | Differentiable | Actionable | Verdict |
| --- | --- | --- | --- | --- | --- | --- |

### Competitive context
Sources (public only): ...
Five forces summary: ...

### Assumptions register
| Assumption | Value | Source or "unverified planning assumption" | Effect if wrong |
| --- | --- | --- | --- |

### Confidence
<high | moderate | low, and why>
```

## Questions to settle first

In a live session ask one at a time with your recommended answer. Headless, answer each with the default and list them in the report.

1. Is the size top-down or bottom-up, and has it been done both ways? Default is both, reconciled before quoting.
2. What decision does the size drive, and at what precision? Default is order of magnitude for early strategy.
3. Does the survey sample clear the margin for each reported segment, not only overall? Default is a floor per segment.
4. Are the survey questions free of leading and double-barreled wording? Default is a pretest before launch.
5. Do the segments pass substantial and accessible, or are they demographic slices? Default is to drop any that fail.

## Related

- [competitive-analysis.md](competitive-analysis.md) - competitor research; the competitive side of a market study.
- [survey-design-and-sample-size.md](survey-design-and-sample-size.md) - margin of error; sizing the survey behind the numbers.
- [source-evaluation.md](source-evaluation.md) - source; judging the published totals a top-down size rests on.
- [user-research-planning.md](user-research-planning.md) - research lane; when the question is about users, not the market.
- [personas-and-journey-maps.md](personas-and-journey-maps.md) - segment; behavioral segments from user research.
- [../marketing-copy/positioning-gtm-pmm.md](../marketing-copy/positioning-gtm-pmm.md) - positioning and segments; turning a target segment into go-to-market.
- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md) - annual price and adoption; metrics behind bottom-up inputs.
