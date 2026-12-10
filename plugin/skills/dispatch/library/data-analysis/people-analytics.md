# People analytics

Produces headcount, attrition, diversity, engagement and org health reports from HR data with exact definitions, small-group privacy protection and careful wording about cause.

Keywords: people analytics, hr analytics, workforce analytics, headcount report, attrition rate, turnover rate, regrettable attrition, retention, tenure, diversity metrics, representation, promotion rate, enps, engagement survey, span of control, org health, revenue per employee, 인사 분석, 인력 현황, 퇴사율, 이직률, 재직 기간, 다양성 지표, 승진율, 직원 몰입도, 관리 범위, 조직 건강도

People data is sensitive. Keep results in the conversation or the place the requester names, never post individual-level data to shared channels, and say in the report that it contains personal information.

## When to open this

- Leadership wants a headcount snapshot by team, location, level or tenure.
- Someone asks why people are leaving, or which teams lose the most people.
- A diversity, promotion or pay-equity view is needed.
- Survey results or eNPS need summarizing.
- Someone asks about span of control, management layers or team sizes.

Pay benchmarking and bands are in [compensation-analysis.md](compensation-analysis.md). The general method (profiling, cleaning, a second check) is in the hub card `data-analysis`.

## Procedure

1. Pin the question and the decision. "Why is engineering attrition up" and "how many people do we have" need different cuts.
2. Get the data. An export or a connected HR system. Useful fields: employee id, department, team, title, level, location, manager id, start date, end date, termination type (voluntary or involuntary), regrettable flag, employment type (full time, part time, contractor), and only if the question needs them, pay and demographics.
3. Profile it. One row per person or per person per change? Duplicate ids, rehires with two records, missing end dates, future start dates, contractors mixed with employees, managers whose id is not in the file.
4. Write the definitions (below) into the report before computing.
5. Compute, with the population and period beside every number.
6. Protect small groups (below) before anything leaves your working notes.
7. Interpret with care. Patterns in people data have many causes. Say what the data shows, not what it proves.
8. Recommend specific actions tied to the findings, and list the caveats.

## Definitions

All examples recomputed.

### Headcount

- Headcount counts people active on a date. Full-time equivalents (FTE) weight part-time people by their hours. Say which.
- State whether contractors, interns and people on leave are in or out. Default: employees only, people on leave included, contractors excluded.
- Use a snapshot date, usually the last day of the period.

### Attrition

```
Attrition rate = separations in the period / average headcount in the period
Average headcount = (headcount at start + headcount at end) / 2, or the average of monthly counts
Annualized from a month = monthly rate x 12 (simple), or 1 - (1 - monthly rate)^12 (compounded); say which
```

Example. 200 people at the start of the year, 210 at the end, 24 left. Average 205, so annual attrition is 11.7 percent.

Splits that matter.

- Voluntary (the person chose to leave) and involuntary (the company ended it).
- Regrettable (people the company wanted to keep, by the company's own flag) and non-regrettable.
- First-year attrition = leavers with under 12 months of tenure / people hired in the comparison window. High first-year attrition points at hiring or onboarding.
- By team, manager, level, location, tenure band and performance rating, each with its group size.

### Tenure

Average and median tenure of current employees, and tenure at exit for leavers. The median resists a few long-tenure founders.

### Representation and movement

```
Representation = people in a group at a level / all people at that level
Promotion rate = promotions in the period / average headcount of the group
Hiring funnel rate = candidates advancing from one stage to the next / candidates entering the stage, by group
```

Compare promotion rates and funnel pass-through across groups with the counts shown. A difference on small numbers can be chance.

### Engagement

```
eNPS = percent promoters (scores 9 or 10) - percent detractors (scores 0 to 6)
```

Range -100 to +100. Example: 100 answers, 40 promoters, 35 passives, 25 detractors gives +15. Always give the response rate. A 30 percent response rate means the respondents may not represent the whole.

Open-text answers: group into themes, count how many comments fall in each, and quote short anonymized examples. Never quote text that identifies a person.

### Org health

- Span of control = direct reports per manager. Show the distribution, not only the average. Managers with one or two reports and managers with fifteen or more both deserve a look.
- Layers = levels from the top to the front line, by function.
- Team size distribution.
- Revenue per employee = revenue / average FTE for the same period.
- Time to productivity for new hires, if the company defines and tracks it.

## Privacy and small groups

- Suppress any cell with fewer than 5 people, and also suppress any cell that would let a reader subtract their way to a hidden cell. Five is a common floor. Some organizations use 10. Default 5 and state it.
- Never show demographic data alongside names or ids.
- Flight risk scoring of named individuals is sensitive. Report risk factors at group level unless the requester owns that process and asks for individual views.
- Only use demographic or pay data when the question needs it.

## Reading the results

- Attrition by manager often mixes team size, role and timing. With teams under about 10, one departure swings the rate a lot. Show counts.
- Compare like periods. A spike after a reorganization or a layoff is not the same signal as steady voluntary loss.
- Exit survey reasons are what people chose to say. Treat them as one input.
- Correlation is not cause. "People with low survey scores leave more" does not prove the survey score caused it.
- Seasonality. Many companies see departures cluster after bonus payouts or review cycles.

## Report template

```markdown
# People report: [type], [date]

Population: [who is in and out]. Period: [..]. Data as of [..]. Small groups under [5] suppressed.
Contains personal information; handle as confidential.

## Summary
[Two or three findings.]

## Key metrics
| Metric | Value | Group size | Trend | Definition |
|---|---|---|---|---|

## Detail
[Tables or charts for the report type: headcount by team, attrition by team and type,
representation by level, eNPS and themes, span of control distribution.]

## Recommendations
- [Action tied to a finding, with an owner if known]

## Method and caveats
[Formulas, exclusions, suppression rule, response rates, anything not checked.]
```

## Cases to cover

- Rehires. Decide whether a rehire is a new record or a continuation, and keep tenure logic consistent.
- Transfers between teams count as an exit for one team and a hire for the other only if the question is about team movement. Company attrition excludes them.
- Reorganizations rename teams. Map old team names to new before trending.
- Acquired staff join in one step. Note the jump in headcount and the tenure reset.
- Missing termination type. Report as "unknown" rather than guessing.
- Part-time and full-time mix. Use FTE for cost and productivity, headcount for people counts.

## Check

- Each rate shows its numerator, denominator, population and period.
- Small cells are suppressed and complementary cells cannot reveal them.
- Response rates are shown beside survey results.
- No individual is identifiable in anything shared.

## Related

- [compensation-analysis.md](compensation-analysis.md): pay equity, bands. Pay questions that come out of people reports.
- [finance-variance-analysis.md](finance-variance-analysis.md): headcount variance. People cost against budget.
- [data-rights-and-assets.md](data-rights-and-assets.md): personal data, anonymization. Rules for handling personal data.
- [../research/survey-design-and-sample-size.md](../research/survey-design-and-sample-size.md): survey, response rate. Engagement survey design and nonresponse.
- [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md): significance, sample size. Whether a gap between groups is more than chance.
