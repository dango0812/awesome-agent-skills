# Survey design and sample size

How to size a survey so it holds up for every segment you report, word questions that do not bias answers, and account for the errors a sample size cannot fix.

Keywords: survey, questionnaire, survey design, sample size, margin of error, confidence level, finite population correction, sampling frame, response rate, nonresponse bias, total survey error, leading question, double-barreled question, likert scale, pretest, cognitive interview, conjoint, maxdiff, 설문, 설문조사, 설문 설계, 표본 크기, 오차 범위, 신뢰 수준, 응답률, 유도 질문

## When to open this

- You must decide how many responses a survey needs.
- You are writing or reviewing survey questions.
- Someone reports survey results by segment and you must judge whether the sample supports it.

Reading and analyzing survey answers once they are in (distributions, segments, open-ended coding) is in [qualitative-synthesis.md](qualitative-synthesis.md). Statistical tests on the results are in `data-analysis`.

## Sample size for a proportion

To estimate a share (for example, the percent who would switch) within a margin of error e at a given confidence:

n0 = z squared times p times (1 minus p), divided by e squared

- z is 1.96 for 95 percent confidence, 1.645 for 90 percent, 2.576 for 99 percent.
- p is the expected share. Use 0.5 when unknown. It gives the largest, safest sample.
- When the sample is a real fraction of a finite population N, apply the finite population correction: n = n0 divided by (1 plus (n0 minus 1) divided by N).

Checked values (rounded up):

| Confidence | Margin | Population | n |
| --- | --- | --- | --- |
| 95 percent | 5 points | very large | 385 |
| 95 percent | 5 points | 62,000 | 382 |
| 95 percent | 5 points | 500 | 218 |
| 95 percent | 3 points | very large | 1,068 |
| 95 percent | 8 points | very large | 151 |
| 90 percent | 5 points | very large | 271 |

```python
import math
from statistics import NormalDist

def survey_n(moe, confidence=0.95, p=0.5, population=None):
    z = NormalDist().inv_cdf(1 - (1 - confidence) / 2)
    n0 = z * z * p * (1 - p) / (moe * moe)
    if population:
        n0 = n0 / (1 + (n0 - 1) / population)
    return math.ceil(n0)

print(survey_n(0.05))                    # 385
print(survey_n(0.05, population=62000))  # 382
print(survey_n(0.08))                    # 151, the floor per reported segment at 8 points
```

The n is completed responses. Divide by the expected response rate to get how many people to invite. At a 20 percent response rate, 385 completes needs about 1,925 invitations.

### Size for the segments you will report

The most common error is sizing the total and then reporting segments the sample cannot support. If you will report three segments at plus or minus 8 points, each needs about 151 completes, so the survey needs about 453 plus a margin, not 385. Set a floor per reported segment, recruit to it (quotas if needed), and do not report a segment below its floor except as "indicative, small base, n = 42".

### Defaults when nobody says

95 percent confidence, 5 point margin overall, p of 0.5, an 8 to 10 point margin per reported segment. State them in the report.

## Errors a bigger sample does not fix

Sample size only covers sampling error. The total survey error view names others that are often larger.

- Coverage error. The sampling frame leaves part of the population out. An email panel of active users misses people who left.
- Nonresponse error. People who answer differ from people who do not. Compare respondents with the frame on known traits (plan, tenure, region) and say where they differ.
- Measurement error. The questionnaire itself biases answers through wording, order and scales.

A tight margin on a biased frame is precision without accuracy. Report the frame, the mode (online panel, phone, mixed) and the response rate next to the margin. Professional survey bodies publish standard definitions for computing response rates and disclosure standards. Follow them so results can be compared and audited.

## Writing questions

- One idea per question. "Is the product fast and reliable?" is two questions.
- No leading wording. "How much do you love the new design?" assumes the answer. Ask "How would you rate the new design?" with a balanced scale.
- Neutral, concrete words. Define terms the respondent may read differently.
- Ask about past behavior where possible ("In the last 30 days, how many times did you...") rather than intentions.
- Balanced scales with a clear midpoint, labeled ends, and the same direction throughout. Offer "not applicable" or "do not know" when it is a real answer.
- Answer options that do not overlap and cover every case (for example 0, 1 to 2, 3 to 5, 6 or more).
- Watch order effects. Earlier questions prime later ones. Put general questions before specific ones, and randomize option order where the list has no natural order.
- Keep it short. Every extra minute lowers completion.
- Put sensitive and demographic questions near the end.
- Treat Likert answers as ordered categories. Report distributions and medians, not only means.

Pretest every questionnaire. Run a few cognitive interviews where people answer aloud and say how they understood each question, then a small soft launch to check timing and drop-off.

## Measuring trade-offs

Asking "how important is X" makes everything important. To learn what people would trade, use conjoint analysis (people choose between bundles of attributes, and the analysis estimates each attribute's weight) or MaxDiff, also called best-worst scaling (people pick the most and least important item from small sets). Both need careful design and specialist analysis. Mark results from a home-made version as indicative.

## Survey brief

```markdown
## Survey plan: <name>
Decision it informs: <decision and owner>
Population: <who>  Size N: <number or "large">  Sampling frame: <list or panel>
Mode: <online panel | email | phone | mixed>  Coverage risk: <who the frame misses>
Confidence: <95 percent>  Overall margin: <5 points>  Expected share p: <0.5 unless known>
Segments to report: <list>  Margin per segment: <8 points>
Completes needed: overall <n>, per segment <floor>
Expected response rate: <percent>  Invitations: <number>
Pretest: <cognitive interviews and soft launch>
Questionnaire: <link>
```

## Mistakes to avoid

- Powering the total and reporting segments anyway.
- Quoting a margin of error for an opt-in sample with no frame, as if it were random.
- Leading or double-barreled questions.
- Percentages from tiny bases without the count.
- Asking people to predict what they would buy or pay and treating it as demand.
- No pretest.

## Related

- [qualitative-synthesis.md](qualitative-synthesis.md) - survey analysis; reading the answers once collected.
- [market-sizing-and-segmentation.md](market-sizing-and-segmentation.md) - segment; sizing markets and scoring segments the survey reports on.
- [user-research-planning.md](user-research-planning.md) - sample size; method choice before deciding on a survey.
- [usability-testing.md](usability-testing.md) - system usability scale; a standard questionnaire used after tests.
- [../data-analysis/hypothesis-tests-and-power.md](../data-analysis/hypothesis-tests-and-power.md) - sample size and confidence; testing differences in the results.
- [../data-analysis/metric-frameworks.md](../data-analysis/metric-frameworks.md) - nps and survey metrics; metric definitions for survey scores.
