# Sample size and test duration

Work out how many visitors a conversion test needs and how long it will run, with checked reference tables, the duration formula for equal and unequal splits, minimum and maximum run lengths, extra variants, mistakes, what to do when traffic is too low, and sequential testing.

Keywords: sample size, test duration, minimum detectable effect, mde, statistical power, significance level, baseline conversion rate, traffic per variant, unequal allocation, sequential testing, low traffic testing, 표본 크기, 테스트 기간, 최소 검출 효과, 검정력, 유의수준, 기준 전환율

Test design and reading are in [measure-ab-testing.md](measure-ab-testing.md). The statistics and code are in [../data-analysis/hypothesis-tests-and-power.md](../data-analysis/hypothesis-tests-and-power.md).

## Inputs

1. Baseline conversion rate for the exact metric and page, not a site-wide average.
2. Minimum detectable effect: the smallest relative change worth detecting, set from business impact, build cost and what past tests have shown.
3. Significance level, usually 0.05. For the planned test and its assumptions it caps the long-run rate of declaring a difference when there is none at 5 percent. It is not "the probability the result is chance", and repeated looks or many comparisons break it.
4. Power, usually 80 percent: the chance of detecting a real effect of the planned size.

## Reference tables

Visitors needed per variant for a two-sided test at 0.05 and 80 percent power, two proportions, rounded (recomputed and lab-checked). Lift is relative: 3 percent to 3.6 percent is a 20 percent lift. Double for the total of a two-arm test.

| Baseline | 5 percent lift | 10 percent | 20 percent | 50 percent | 100 percent |
|---|---|---|---|---|---|
| 1 percent | 640,000 | 160,000 | 43,000 | 7,700 | 2,300 |
| 3 percent | 210,000 | 53,000 | 14,000 | 2,500 | 750 |
| 5 percent | 120,000 | 31,000 | 8,200 | 1,500 | 430 |
| 10 percent | 58,000 | 15,000 | 3,800 | 690 | 200 |
| 20 percent | 26,000 | 6,500 | 1,700 | 290 | 82 |

Online calculators (for example Evan Miller's) give exact figures. The formula, for baseline p1 and target p2 with average p:

```
n per arm = (z_alpha/2 * sqrt(2 p (1 - p)) + z_beta * sqrt(p1 (1 - p1) + p2 (1 - p2)))^2 / (p2 - p1)^2
z_alpha/2 = 1.96 for 0.05 two-sided, z_beta = 0.84 for 80 percent power
```

Beware quick-reference tables that quote a few thousand visitors for a 5 percent lift at low baselines; they are wrong by orders of magnitude.

## Duration

Equal split:

```
days = (sample per arm x number of arms) / (daily eligible visitors x share exposed)
```

Unequal split, per arm:

```
days for an arm = sample for that arm / (daily eligible visitors x share exposed x that arm's share)
run time = the longest arm
```

Use fractions (50 percent is 0.5) and count the same unit as the sample size (randomized visitors, not repeat page views).

Examples:
- 10,000 per arm, two arms, 5,000 eligible a day, all exposed: 20,000 over 5,000 is 4 days.
- 30,000 per arm, 2,000 a day: 60,000 over 2,000 is 30 days.
- 15,000 per arm, 500 a day, half exposed: 30,000 over 250 is 120 days, too long.
- 2,000 per arm, 1,000 a day: 50/50 with full exposure takes 4 days, not 2; at half exposure 8 days; at 90/10 the small arm needs 20 days (lab-checked).

Minimum run: one full week for day-of-week swings; two business cycles for business buyers (weekday against weekend); through paydays for stores (start and end of month). Maximum: about four to eight weeks, after which novelty fades, outside events pile up and the opportunity cost grows.

Can I run it? Fill in daily eligible visitors, share exposed, number of arms and their split, baseline and minimum effect, then compute days and round up. Over 60 days, look for alternatives; over 30, acceptable only for high-impact tests; under 14, likely feasible; under 7, easy, but still run a full week.

## More than two arms

Each extra arm adds traffic and comparisons. As a rough guide, three arms need about 1.5 times the total traffic of two and four arms about twice, before correcting for multiple comparisons (for example a Bonferroni correction, or a tool that handles it). Past four arms, cut variants.

## Mistakes

- Underpowered tests that cannot detect realistic effects. Be realistic about the minimum effect, find more traffic, or do not test.
- Stopping when significance appears before the planned sample. Honor the commitment.
- The wrong baseline (site-wide instead of this page and metric).
- Planning segment analysis on a sample sized for the whole; size for the smallest segment you will read.
- Splitting traffic across too many concurrent tests.

## When the traffic is not there

1. Accept detecting only larger effects (20 percent or more).
2. Use 90 percent confidence instead of 95, and say so.
3. Test fewer variants.
4. Pool traffic across similar pages.
5. Test higher in the funnel, where traffic is larger.
6. Run longer, within the maximum.
7. Do not test: decide from qualitative research and ship the better-argued version.

## Sequential testing

If you must look before the planned sample (a risky change, a need to stop a bad variant early, a deadline), use a method built for repeated looks. Several testing platforms offer sequential or Bayesian engines. The trade: freedom to stop early in exchange for a somewhat larger expected sample and a more complex analysis. Read their outputs by their own rules, not as fixed-horizon p-values.

## Related

- [measure-ab-testing.md](measure-ab-testing.md), sample size, planning and reading the test.
- [aso-strategy.md](aso-strategy.md), statistical power, store listing tests.
- [../data-analysis/hypothesis-tests-and-power.md](../data-analysis/hypothesis-tests-and-power.md), power, the statistics with code.
- [../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md), test duration, low-traffic designs.
