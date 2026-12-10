# Hypothesis tests, confidence intervals and sample size

How to decide whether a difference is real or noise, how big it is, how many observations a test needs, and how to say all of that so a decision maker can act.

Keywords: hypothesis test, significance test, statistical significance, p-value, confidence interval, effect size, z-test, t-test, welch, chi-square, mann-whitney, wilson interval, sample size, power analysis, minimum detectable effect, mde, a/b test result, multiple comparisons, bonferroni, peeking, sample ratio mismatch, 가설 검정, 유의성 검정, 통계적 유의성, 신뢰구간, 효과 크기, 표본 크기, 검정력, AB 테스트 결과, 다중 비교

## When to open this

Open it when someone asks "is this lift real", "which variant won", "how many users does the test need", "how long should it run", or "what is the margin of error", and whenever you are about to call a difference significant. Planning and running an experiment end to end (hypothesis, randomization, guardrails, rollout) belongs with product experimentation; this file covers the statistics that both share.

## Three ways in

1. Read a finished test. Confirm the metric type (rate, mean, count, category), the sample sizes and the observed values. Choose the test, run it, report p-value, interval and effect size, then decide ship, hold, extend or stop.
2. Size a test before launch. Get the baseline, the minimum detectable effect, alpha and power. Compute the sample per group, check traffic can deliver it in an acceptable time, and fix the stopping rule in writing before launch.
3. Interpret numbers someone shares. Ask for sample sizes, observed values, the baseline and the decision that depends on it. Run the test, report in the shape at the end of this file, and flag threats (peeking, many metrics, interference between users).

## The framework

1. Null hypothesis, no difference. Alternative, a difference (two-sided unless a one-sided question was fixed in advance).
2. Choose alpha before looking, usually 0.05. Lower it when a false positive is costly or irreversible.
3. Compute the test statistic and the p-value.
4. If p is below alpha, reject the null.

What a p-value is. If there were truly no difference, data at least this extreme would turn up this often. A p of 0.03 does not mean a 97 percent chance the effect is real.

| | No real effect | Real effect |
|---|---|---|
| Test says significant | false positive, rate alpha | correct, rate is power |
| Test says not significant | correct | false negative, rate beta |

Typical settings are alpha 0.05 and power 0.80 (beta 0.20).

## Choosing the test

| Scenario | Test |
|---|---|
| Two conversion rates (clicked or not) | two-proportion z-test |
| Two means (revenue per user, load time) | Welch's t-test; it does not assume equal variances and loses little when they are equal, so prefer it to Student's |
| Before and after on the same units | paired t-test |
| Three or more group means | `ANOVA` (Welch's `ANOVA` if variances differ), then pairwise tests with a correction |
| Skewed data or ranks, two groups | Mann-Whitney U |
| Two categorical variables, or several categories | chi-square |
| Small counts in a table (an expected cell under 5) | Fisher's exact test, or merge categories |
| One sample against a known value | one-sample t-test |

Assumptions to check
- Independent observations. Users inside teams, sessions inside users and stores inside regions are not independent; use the cluster as the unit or a clustered method.
- For the z-test on proportions, at least about 5 successes and 5 failures in each group.
- For mean tests, heavy tails (a few whales in revenue) make results unstable. Consider winsorizing at the 99th percentile, a log transform for positive values, or a rank test, and say which you used.
- Under about 30 per group, check the shape before trusting a t-test.

## Formulas

```
Two-proportion z-test
  pooled p  = (x1 + x2) / (n1 + n2)
  z         = (p2 - p1) / sqrt(pooled * (1 - pooled) * (1/n1 + 1/n2))
  CI of the difference uses the unpooled SE: sqrt(p1(1-p1)/n1 + p2(1-p2)/n2)
  Cohen's h = 2 asin(sqrt(p2)) - 2 asin(sqrt(p1))

Welch's t-test
  t  = (mean2 - mean1) / sqrt(s1^2/n1 + s2^2/n2)
  df = (s1^2/n1 + s2^2/n2)^2 / ((s1^2/n1)^2/(n1-1) + (s2^2/n2)^2/(n2-1))
  Cohen's d = (mean2 - mean1) / s_pooled,
  s_pooled  = sqrt(((n1-1) s1^2 + (n2-1) s2^2) / (n1 + n2 - 2))

Chi-square
  chi2 = sum((observed - expected)^2 / expected)
  df   = k - 1 for goodness of fit, (rows - 1)(cols - 1) for a table
  Cramer's V = sqrt(chi2 / (n * (min(rows, cols) - 1)))

Wilson interval for one proportion
  center = (p + z^2/2n) / (1 + z^2/n)
  margin = z / (1 + z^2/n) * sqrt(p(1-p)/n + z^2/4n^2)
```

Use the Wilson interval (or Clopper-Pearson) for a single proportion. The textbook interval p plus or minus z times the standard error can fall below 0 or above 1, and with zero successes it collapses to a width of zero. In a lab, 0 successes out of 20 gave a Wilson interval of 0 to 16.1 percent, against a meaningless 0 to 0 from the textbook formula.

## Code

Run on Python 3.12 with SciPy 1.18 and statsmodels 0.15 in a lab. The numbers in the comments are the lab outputs.

```python
import math
from scipy import stats
from statsmodels.stats.proportion import proportions_ztest, proportion_confint
from statsmodels.stats.multitest import multipletests

# Two proportions: control 250 of 5000, variant 310 of 5000
x1, n1, x2, n2 = 250, 5000, 310, 5000
p1, p2 = x1 / n1, x2 / n2
z, p_value = proportions_ztest([x2, x1], [n2, n1])            # z 2.61, p 0.0091
se = math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2)
diff = p2 - p1
ci = (diff - 1.96 * se, diff + 1.96 * se)                     # +1.2 pp, CI 0.3 to 2.1 pp
h = 2 * math.asin(math.sqrt(p2)) - 2 * math.asin(math.sqrt(p1))   # 0.052, negligible by the table below

# One proportion with Wilson interval: 96 of 1200
proportion_confint(96, 1200, method="wilson")                 # 6.6 to 9.7 percent

# Welch's t-test from summary statistics
stats.ttest_ind_from_stats(42.3, 18.1, 800, 46.1, 19.4, 820, equal_var=False)   # p about 0.00005, d 0.20

# Chi-square on a contingency table, with Cramer's V
table = [[120, 80, 50], [100, 100, 50]]
chi2, p, dof, expected = stats.chi2_contingency(table)       # p 0.13, V 0.09
v = math.sqrt(chi2 / (sum(map(sum, table)) * (min(len(table), len(table[0])) - 1)))

# Rank test for skewed data
stats.mannwhitneyu(a, b, alternative="two-sided")

# Correct several p-values at once
reject_bonf = multipletests(pvals, alpha=0.05, method="bonferroni")[0]
reject_bh   = multipletests(pvals, alpha=0.05, method="fdr_bh")[0]
```

## Effect size

Statistical significance says a difference is unlikely to be chance. Practical significance says it is big enough to matter. With large samples, tiny useless differences become significant. Always report both.

| Measure | Negligible | Small | Medium | Large |
|---|---|---|---|---|
| Cohen's d (means) | under 0.2 | 0.2 to 0.5 | 0.5 to 0.8 | over 0.8 |
| Cohen's h (proportions) | under 0.2 | 0.2 to 0.5 | 0.5 to 0.8 | over 0.8 |
| Cramer's V (one degree of freedom) | under 0.1 | 0.1 to 0.3 | 0.3 to 0.5 | over 0.5 |

These labels are general conventions. In product work, translate the effect into money or users instead; a "negligible" 1.2 point conversion lift can be worth a lot at scale.

Always report
- the effect in natural units, such as "plus 1.2 percentage points" or "plus 3.80 per user",
- the confidence interval, the range of plausible true effects,
- the business impact, in revenue, users or time.

## Sample size and duration

```
per group, proportions:  n = (z_alpha/2 + z_beta)^2 * (p1(1-p1) + p2(1-p2)) / (p2 - p1)^2
per group, means:        n = (z_alpha/2 + z_beta)^2 * 2 * sd^2 / delta^2
z_alpha/2 = 1.96 for alpha 0.05 two-sided, z_beta = 0.84 for power 0.80
duration in days = n per group * number of groups / eligible daily traffic
```

Lab results, alpha 0.05 and power 0.80.
- Baseline 5 percent, detect 6 percent (a 20 percent relative lift): 8,155 per group. statsmodels with the arcsine effect size gives 8,143.
- Baseline 10 percent, detect 10.5 percent (a 5 percent relative lift): 57,760 per group.
- Mean with standard deviation 18.1, detect a change of 4.23: 288 per group.

Levers. A larger sample gives more power or a smaller detectable effect. A larger minimum effect needs fewer users but misses smaller real effects. A looser alpha needs fewer users but raises false positives. More power needs more users.

Rules of thumb
- Fix the hypothesis, the primary metric, the minimum effect worth detecting and the sample size before starting.
- Randomize at the user level, not the session, so one person does not see both versions.
- Run at least one full business cycle, usually one to two whole weeks, even if the sample arrives sooner, so weekday effects balance.
- With few events (a common floor is about 30 per group, and far more for small effects), say plainly that the test can only detect large effects: "with 200 per group we can only detect effects larger than X".
- A non-significant result from an underpowered test says nothing either way. Compute power for the observed sample before concluding "no effect".

## Threats to validity

- Peeking. Checking results repeatedly and stopping at the first significant look inflates false positives. In a lab simulation of 20,000 A/A tests with three equally spaced looks at alpha 0.05, 10.7 percent were declared significant, against 4.8 percent with one look. Fix the stopping rule in advance, or use a sequential method built for repeated looks, or split alpha across the planned looks.
- Many metrics or many segments. The chance of at least one false positive across k independent tests at 0.05 is 1 minus 0.95 to the power k.

| Tests | Chance of at least one false positive |
|---|---|
| 1 | 5 percent |
| 3 | 14 percent |
| 5 | 23 percent |
| 10 | 40 percent |
| 20 | 64 percent |

  Bonferroni (alpha divided by k) controls the chance of any false positive and is conservative. Benjamini-Hochberg controls the share of false discoveries and suits many tests where several effects are expected to be real. Flag any readout that looks at more than about three metrics. Segment results found after the fact are leads for a new test, not findings.
- Sample ratio mismatch. If the split was meant to be 50/50, test the observed counts with a chi-square goodness-of-fit test. A very small p-value (a common threshold is 0.001) means assignment or logging is broken and the result cannot be trusted. In a lab, 50,600 against 49,400 gave p of 0.00015, a mismatch.

```python
stats.chisquare([50_600, 49_400], [50_000, 50_000])
```

- Interference between units. If users in different groups affect each other (social features, shared inventory, two-sided marketplaces), the independence assumption breaks. Randomize by cluster (team, city, region) or use a holdout design.
- Novelty and learning effects. Early lifts in UX tests often fade. Re-measure after the novelty period.
- Simpson's paradox. When segment results are available, check that the aggregate does not reverse within segments.

## Decide

| p-value | Effect | Practical impact | Decision |
|---|---|---|---|
| below alpha | medium or large | meaningful | ship |
| below alpha | small | negligible | hold; significant but not worth the cost or complexity |
| at or above alpha | any | any | extend if underpowered, otherwise stop |
| below alpha | any | harms experience or a guardrail metric | stop regardless |

Ask every time: if the effect is exactly as measured, would the business care? If not, do not ship on significance alone.

## How sure you are

- Verified. Assumptions met, enough sample, no validity threats.
- Likely. Minor assumption problems; read the result as a direction.
- Inconclusive. Underpowered, peeked, or a data problem. Do not act on it.

## Say it

1. Bottom line in one sentence. "The variant raised conversion by 1.2 percentage points (95 percent interval 0.3 to 2.1). The result is significant (p of 0.009); the effect is small in standardized terms but worth about [x] a month. Recommend shipping."
2. What. Rates or means, the difference, p-value, interval, effect size, sample sizes.
3. Why it matters. The business translation.
4. How to act. Ship, hold, extend or stop, with the reason.

| Request | Deliverable |
|---|---|
| Did the test win | significance, interval, effect size, verdict, caveats |
| How big should the test be | sample per group and duration, with a table of power against detectable effect |
| What is the interval for X | the interval, the margin of error and what it means |
| Is this difference real | the test and a plain-language conclusion |
| We tested five things | results with corrected thresholds |

Bayesian readouts, bandits and sequential designs are valid alternatives with their own rules. When a team uses them, follow their method and do not mix in the fixed-sample rules above.

## Related

- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md) shares statistics and confidence. Describing metrics before testing them.
- [modeling-and-causal-inference.md](modeling-and-causal-inference.md) shares causal inference. When no randomized test is possible.
- [validating-an-analysis.md](validating-an-analysis.md) shares multiple comparisons and small samples. The review checklist.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md) shares noise and repeated runs. Telling a real speedup or score change from noise.
- [../experiment-loop/eval-preregistration.md](../experiment-loop/eval-preregistration.md) shares preregistration and stopping rule. Fixing the plan before results arrive.
- [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md) shares conversion rate. Campaign results that often need a significance check.
