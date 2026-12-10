# Clinical study design

How to shape a prospective clinical study before the protocol, from the estimand through design, randomization, blinding, multiplicity and endpoint choice, ending in a protocol synopsis that named experts sign.

Keywords: clinical trial design, clinical study design, protocol synopsis, estimand, ich e9, intercurrent events, randomized controlled trial, rct, crossover, adaptive design, single-arm, randomization, stratification, blinding, multiplicity, primary endpoint, secondary endpoint, surrogate endpoint, patient-reported outcome, consort, spirit, 임상시험 설계, 임상 연구, 프로토콜, 무작위 배정, 눈가림, 일차 평가변수, 대리 평가변수, 다중성

## The stance

Everything here is a first-pass estimate and a recommendation, never clinical fact and never a final protocol. Every output names the people who must sign it. A principal investigator, a medical monitor, a biostatistician and a regulatory owner, by name, not by role. The agent never gives clinical advice as fact and never stands in for a biostatistician or regulatory affairs.

Use this for choosing endpoints, a first sample-size estimate for a synopsis, and a feasibility read before a phase-gate review. It is not for writing a regulatory submission, finding a grant (see [grant-funding-search.md](grant-funding-search.md)), or a product A/B test, which is `data-analysis` or `experiment-loop` work.

## Forcing questions

Ask one at a time, with a recommended answer each time. Settle the first two before opening the rest, because each answer feeds the next (endpoint, then power, then feasibility).

1. Is the primary endpoint a clinical outcome or a surrogate, and if a surrogate, is it validated for this indication? Recommended. A clinical outcome unless the surrogate is validated for this use.
2. What minimal clinically important difference is the study powered for, and where does that number come from? Recommended. A published or anchor-based difference, cited. Never the effect size that fits the affordable sample.
3. What dropout rate is assumed, and is the sample inflated for it? Recommended. A justified rate, with n inflated by dividing by one minus the rate.
4. One primary endpoint or several, and if several, how is the type I error controlled? Recommended. Pre-specify the alpha allocation.
5. Who, by name, signs as biostatistician, medical monitor and regulatory owner? Recommended. Name them now.

Headless default. Proceed with the recommended answers, mark every assumption as unverified in the assumptions register, and list the open questions for the named owners.

## Step 1. Define the estimand first

Before choosing an endpoint or a sample size, define exactly which treatment effect the study will estimate. ICH E9(R1), the estimands addendum, names five attributes.

1. Population. Who the effect is about.
2. Treatment. The intervention and the comparator.
3. Variable (endpoint). What is measured in each patient.
4. Intercurrent events and the strategy for each. Events after randomization that change how the endpoint is read, such as stopping treatment, rescue medication or death.
5. Population-level summary. For example a difference in means, a risk ratio or a hazard ratio.

Strategies for intercurrent events.

| Strategy | Meaning |
|---|---|
| Treatment policy | Use the value whatever happened, as in intention to treat |
| Hypothetical | Estimate what would have happened had the event not occurred |
| Composite variable | Make the event part of the outcome, such as counting rescue use as failure |
| While on treatment | Use the response only up to the event |
| Principal stratum | Estimate the effect in the subgroup who would not have the event |

Skipping the estimand is the most common reason a study "succeeds" statistically but answers the wrong question.

## Step 2. Choose the design

| Design | When it fits |
|---|---|
| Parallel-group randomized trial | The default for confirmatory efficacy. Two or more arms, concurrent controls |
| Crossover | Each person is their own control. Only for chronic, stable, reversible conditions with an adequate washout |
| Adaptive | Pre-planned changes such as sample-size re-estimation, dropping arms, or a seamless phase 2 and 3. Needs simulation and early agreement with regulators |
| Single-arm | Only with a well-characterized natural history or external control, as in some rare-disease and early oncology work |

## Step 3. Randomize and blind

- Randomization removes selection bias. Stratify on strong prognostic factors, and on site in any multicenter study.
- Blinding (single, double or triple) removes bias in assessing and analyzing outcomes.
- Write the unblinding plan, and a data monitoring committee charter for any interim look.

## Step 4. Control multiplicity

More than one primary endpoint, more than two arms, or interim analyses each inflate the chance of a false positive across the study. Pre-specify the control. Hierarchical (fixed-sequence) testing, Bonferroni or Holm, or a graphical approach. The FDA guidance on multiple endpoints (2022) is the working reference.

## Step 5. Choose and rank the endpoints

Endpoint types, strongest first.

- Clinical outcome. Directly measures how a patient feels, functions or survives. Mortality, stroke, symptom resolution. Strongest regulatory standing.
- Surrogate. A biomarker standing in for a clinical outcome, such as LDL cholesterol, viral load or tumor response. Acceptable only if validated for this indication. FDA publishes a table of surrogate endpoints that have supported approvals, and the FDA and NIH BEST glossary describes the evidence levels (candidate, reasonably likely, validated).
- Patient-reported outcome. Measured from the patient with a validated instrument. FDA's 2009 PRO guidance set the bar for validity, reliability and content validity, and its patient-focused drug development guidances extend it.

Score each candidate endpoint from 1 to 5 on five dimensions.

| Dimension | Question |
|---|---|
| Clinical relevance | Does it reflect how patients feel, function or survive? |
| Measurability | Can it be measured reliably and consistently across sites? |
| Regulatory acceptance | Has it supported decisions for this kind of product and indication? |
| Sensitivity to change | Will it move within the study period if the treatment works? |
| Burden | How hard is it on patients and sites? Score low burden high |

Default weighting, this file's choice. Equal weights, then adjust by product type, since regulatory norms differ for drugs, devices, biologics, diagnostics and digital therapeutics. Indication-specific precedent overrides any default.

Classify each as primary, key secondary or exploratory. An unvalidated surrogate can never be primary. If more than one ends up primary, go back to step 4.

## Step 6. Size the study and check feasibility

Covered in [clinical-sample-size-and-feasibility.md](clinical-sample-size-and-feasibility.md).

## Use the reporting standards as design checklists

`SPIRIT` lists what a protocol must contain and `CONSORT` lists what a trial report must contain. Both were updated in 2025. Used early, they work as design checklists. If you cannot fill a `SPIRIT` item, the design has a gap.

## Protocol synopsis template

Fill this before estimating anything. Each section ends with an owner.

```
1. Study identification
   Study ID / Sponsor or department / Phase (1, 2, 3, 4)
   Product type (drug, device, biologic, diagnostic, digital therapeutic)
2. Objectives
   Primary objective / Secondary objectives
   Estimand (population, treatment, endpoint, intercurrent-event strategy, summary measure)
3. Design
   Type (parallel, crossover, adaptive, single-arm)
   Arms and allocation ratio / Randomization and stratification / Blinding
4. Population
   Indication / Key inclusion / Key exclusion
   Estimated eligible population / Sites and countries
5. Endpoints
   | Endpoint | Type (clinical, surrogate, PRO) | Validated? | Class (primary, key secondary, exploratory) |
   Multiplicity control (if more than one primary)
6. Statistical plan (placeholder, the biostatistician owns the final)
   Sample-size design (means, proportions, survival)
   Effect size, difference or hazard ratio, with its source citation
   Alpha (two-sided) / Power / Dropout
   Estimated n
7. Feasibility and budget
   Target enrollment and months / Visits per patient and invasive procedures
   Planned budget / Phase-gate verdict
8. Owners who sign (names)
   Principal investigator / Medical monitor / Biostatistician / Regulatory owner
9. Assumptions register
   Every assumption behind the effect size, dropout, eligible pool and budget,
   each traced to a source or flagged as an unverified planning assumption.
```

## Common mistakes

- Presenting a power estimate as fact.
- Powering for a convenient effect size.
- Anchoring the primary endpoint on an unvalidated surrogate.
- Several primary endpoints with no multiplicity plan.
- No estimand, so the analysis answers a different question than intended.
- Owners named as roles, not people.

## Related

- [clinical-sample-size-and-feasibility.md](clinical-sample-size-and-feasibility.md) - sample size; power formulas, dropout, enrollment feasibility and the phase gate.
- [grant-proposal-strategy.md](grant-proposal-strategy.md) - clinical trial; funding mechanisms for trial planning and trials.
- [rd-program-budget.md](rd-program-budget.md) - trial budget; program budgets, indirect costs and runway.
- [problem-selection-risk-and-impact.md](problem-selection-risk-and-impact.md) - risk; assumption analysis and go or no-go tests before committing.
- [survey-design-and-sample-size.md](survey-design-and-sample-size.md) - sample size; sizing surveys rather than trials.
