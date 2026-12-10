# Clinical sample size and feasibility

How to make a first sample-size estimate for means, proportions or survival, inflate it for dropout, and check whether the study can actually enroll, run and be paid for before a phase-gate decision.

Keywords: sample size, power analysis, statistical power, effect size, cohen's d, minimal clinically important difference, mcid, two proportions, survival, hazard ratio, schoenfeld, required events, dropout inflation, enrollment feasibility, recruitment, site capacity, good clinical practice, risk-based monitoring, phase gate, go no-go, 표본 크기, 검정력, 효과 크기, 최소 임상적 중요 차이, 탈락률, 피험자 모집, 임상 타당성, 단계 심사

## The stance

Every number here is an estimate with its assumptions written beside it, routed to a named biostatistician who produces the binding justification. Closed-form formulas use normal approximations. A biostatistician may instead use exact methods, simulation or an adaptive design. Print "estimate, confirm with a biostatistician" on every output.

## The hardest input is the effect size

The assumed effect drives everything and is the input most often abused. It must be clinically meaningful and justified from outside the study, never worked backward from the sample you can afford.

- Means. The effect is Cohen's d, the difference in means divided by the standard deviation. Cohen's conventions of 0.2, 0.5 and 0.8 for small, medium and large are a last resort. Prefer a published or anchor-based minimal clinically important difference.
- Proportions. Take the control and treatment rates from prior data. The absolute difference drives n.
- Survival. Take the target hazard ratio. Power depends on the number of events, not patients. Patients follow from the share expected to have an event during follow-up.

## Formulas

With z values for two-sided alpha and for power (two-sided alpha 0.05 gives 1.960, power 80 percent gives 0.842, power 90 percent gives 1.282).

Two independent means, equal arms.

```
n per arm = 2 * ((z_alpha + z_beta) / d)^2
```

With allocation ratio k (arm 2 has k times arm 1), arm 1 needs (1 + 1/k) * ((z_alpha + z_beta) / d)^2 and arm 2 needs k times that.

Two proportions, equal arms (normal approximation, p-bar is the average of p1 and p2, q is 1 minus p).

```
n per arm = [ z_alpha * sqrt(2 * pbar * qbar) + z_beta * sqrt(p1*q1 + p2*q2) ]^2 / (p1 - p2)^2
```

Survival, Schoenfeld's approximation for 1 to 1 allocation.

```
required events E = 4 * (z_alpha + z_beta)^2 / (ln HR)^2
patients n = E / P(event during follow-up)
```

Dropout inflation, for every design.

```
n inflated = n / (1 - dropout rate)
```

Always round up, per arm.

## Worked examples

Checked by computation with Python's standard library NormalDist.

| Case | Inputs | Result |
|---|---|---|
| Means | d = 0.5, two-sided alpha 0.05, power 80 percent | 62.8, so 63 per arm by the normal formula. The exact t-test answer is 64, so the normal formula runs slightly low for small samples |
| Means, 2 to 1 allocation | same, k = 2 | 47.1 and 94.2, so 48 in the smaller arm and 95 in the larger |
| Proportions | 30 percent versus 45 percent, alpha 0.05, power 80 percent | 162.3, so 163 per arm |
| Proportions with dropout | same, 15 percent dropout | 163 / 0.85 = 191.8, so 192 per arm |
| Proportions, power 90 percent | 30 versus 45 percent | 216.8, so 217 per arm |
| Survival | HR 0.7, alpha 0.05, power 80 percent | 246.8, so 247 events |
| Survival patients | 247 events, 60 percent expected to have an event | 412 patients, and 458 after 10 percent dropout |

A quick script to reproduce these.

```python
from statistics import NormalDist
import math
z = NormalDist().inv_cdf
za, zb = z(0.975), z(0.80)
print(2 * ((za + zb) / 0.5) ** 2)                      # means, about 62.8
p1, p2 = 0.30, 0.45; pb = (p1 + p2) / 2
print((za * math.sqrt(2 * pb * (1 - pb)) + zb * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2 / (p1 - p2) ** 2)  # about 162.3
print(4 * (za + zb) ** 2 / math.log(0.7) ** 2)         # events, about 246.8
```

## Feasibility, where trials really fail

Most trials that fail do so on enrollment, not science. Plans routinely assume per-site recruitment rates that turn out two to three times too optimistic. Investigators also tend to overestimate the eligible pool once a trial opens, an observation known as Lasagna's law. Patients drop out of the funnel at screening, at eligibility and at consent.

Two reality checks.

- Eligible pool ratio. The eligible population divided by the target enrollment should comfortably exceed 3, and ideally reach 10.
- Site capacity. Sites times the realistic enrollment rate per site per month times the enrollment months must reach the target. For example 18 sites at 1.2 patients a month for 12 months gives about 259, which barely covers 240 and leaves no margin. Use a conservative rate.

Operational complexity drives dropout, cost and recruitment difficulty. Visits per patient, invasive procedures, central lab logistics, imaging adjudication and the number of countries all add to it. Simpler designs score better.

Good clinical practice. ICH E6 sets the responsibilities of sponsors, investigators and monitors, informed consent, protocol adherence and the trial master file. Its third revision, E6(R3), was adopted in 2025. A design that cannot fill the required roles is not ready for a gate. Name the principal investigator, medical monitor and biostatistician first.

Risk-based monitoring. Instead of checking every data point at source, focus monitoring on the data and processes that matter most for patient safety and data integrity, using central review. FDA guidance (2013, with a 2023 question-and-answer update) and industry methods support this. Building it in lowers operational complexity.

Budget. Cost per patient varies enormously by area. A digital therapeutic study may cost a few thousand dollars per patient and a biologic study tens of thousands. These figures are rough orientation from the source practice, not verified benchmarks. Compare the planned budget with a benchmark for the area and flag a plan under about 75 percent of it as underfunded. The full program budget belongs in [rd-program-budget.md](rd-program-budget.md).

## The phase-gate read

Score the plan from 0 to 100 across five dimensions.

| Dimension | What earns a high score |
|---|---|
| Recruitment feasibility | Eligible pool ratio of 10 or more, site capacity with margin |
| Endpoint readiness | A validated primary endpoint, multiplicity planned |
| Statistical power | At least 80 percent for a sourced effect size, dropout included |
| Operational complexity (inverted) | Few visits and procedures, few countries, monitoring built in |
| Budget fit | At or above the area benchmark |

Default bands, this file's choice since the source did not publish its cutoffs. 75 or more with no blocker is go. 60 to 74, or any single fixable blocker, is go with conditions, listing each condition and its owner. 40 to 59 is redesign. Under 40, or an unvalidated surrogate as the primary endpoint, or power under 80 percent with no fix, is no-go. Return the verdict, the blockers, the top three next actions and the named owners who must sign. The verdict is a recommendation to the gate, not the decision.

Fixing a weak score is a design loop. Change one input in the study plan, rescore, and keep the change only if the score rises without breaking an assumption. The `experiment-loop` card covers running such loops.

## Common mistakes

- Treating the estimate as the final justification.
- Choosing the effect size to fit the budget.
- Forgetting dropout inflation, which undersizes the study.
- Counting patients instead of events for survival endpoints.
- Assuming optimistic recruitment rates.
- Leaving owners unnamed.

## Related

- [clinical-study-design.md](clinical-study-design.md) - clinical trial design; estimand, design, endpoints and the protocol synopsis.
- [survey-design-and-sample-size.md](survey-design-and-sample-size.md) - sample size; margin of error and sizing for surveys.
- [rd-program-budget.md](rd-program-budget.md) - budget; program budgets, indirect costs and runway.
- [problem-selection-risk-and-impact.md](problem-selection-risk-and-impact.md) - go no-go; designing the earliest decisive test.
- [grant-proposal-strategy.md](grant-proposal-strategy.md) - clinical trial; funding mechanisms that pay for trial planning.
