# Answering data questions, from quick lookups to formal write-ups

How to size a data question as a quick answer, a full analysis or a formal write-up, get the data whatever form it comes in, and present the result so a reader can act on it.

Keywords: data analysis, analyze data, data question, quick answer, full analysis, formal report, executive summary, findings, insight, recommendation, methodology, caveats, confidence, bottom line, follow-up questions, what is driving, why did it drop, 데이터 분석, 분석 보고서, 분석 결과, 인사이트, 요약 보고, 원인 분석, 지표 하락, 결론 먼저

## When to open this

Open it at the start of any data question, to choose the depth and the output, and again at the end, to write the answer. The step-by-step procedure, cases and checks are in the hub card `data-analysis`; this file adds the detail for each depth and the write-up shapes.

## Choose the depth

| Depth | Typical question | Output |
|---|---|---|
| Quick answer | "How many users signed up last week?" A single metric, a simple filter, a lookup | the number with its context in one or two sentences, plus the query |
| Full analysis | "What is driving the drop in conversion?" Several dimensions, a trend, a comparison | lead finding, supporting table or chart, method notes, caveats, follow-up questions |
| Formal write-up | "Prepare a quarterly review of subscription metrics." A decision for leadership | executive summary, method, detailed findings, limitations and data quality notes, recommendations, next steps |

When the request does not say, pick the smallest depth that answers the decision it feeds, state the choice in one line, and offer the next depth up. Also decide the format the reader needs (a number, a table, a chart, a narrative or a mix) and which tables, metrics, dimensions and time range it requires.

Break a complex question into sub-questions and answer each. "Why did conversion drop?" becomes: did traffic mix change, did one channel or device drop, did one funnel step drop, did tracking change, did the definition change, did anything ship that week.

## Get the data

- A connected database. Explore the schema, find the relevant tables, write the query, run it. If it fails, check column names, table references and the dialect's syntax, then retry. If results look odd, run sanity checks before going further. See [sql-writing-and-patterns.md](sql-writing-and-patterns.md).
- A file (CSV, Excel, Parquet, JSON). Load it into pandas or DuckDB, profile it, and keep the original untouched.
- Pasted query results. Parse them into a table and confirm the row count matches what the person pasted.
- Only a schema description. Write the queries for the person to run, with the dialect named, and say what result shape you expect back.
- Nothing, and nobody to ask. Search the workspace for likely data, say what you used, and do not invent sample data for a real answer. Sample data is acceptable only for a template or a demo, and must be labeled as sample everywhere it appears.

## Analyze

- Compute metrics, aggregations and comparisons in code or formulas.
- Look for patterns, trends, outliers and anomalies across time, segments and categories.
- Validate before presenting. Row counts make sense, nulls are not skewing results, magnitudes are plausible, the time series has no unexplained gaps, subtotals add up. If anything is off, investigate and note it. The full review is in [validating-an-analysis.md](validating-an-analysis.md).
- Chart when a chart says it faster than a table. See [charts-and-visualization.md](charts-and-visualization.md).

## Write it up

### The shape every answer shares

1. Bottom line. One or two sentences with the number and its comparison. "Trial to paid conversion fell from 12.4 percent in May to 9.8 percent in June (about 4,100 trials each month), almost all of it on Android."
2. What. The evidence, as a small table or a chart.
3. Why it matters. The effect in money, users or the decision at stake.
4. How to act. One recommendation argued from the stated goal, and the next question the data raised.

Then the method and the limits, kept short.

### Quick answer

```markdown
**[Answer with number and comparison.]** [One sentence of context, such as period, definition or filter.]

Query
    SELECT ...
```

Put the query in a code block after the answer, or in a collapsible block where the reader's tool renders one.

### Full analysis

```markdown
## [Finding stated as a sentence]

[Two or three sentences: the answer, the size of the effect, how sure you are.]

### Evidence
[Table or chart. Each with a title that states the finding.]

### Method
- Data: [tables or files, as-of dates]
- Definitions: [metric = numerator / denominator, inclusions]
- Filters: [each with rows removed]
- Period and time zone: [...]

### Caveats
- [...]

### Next questions
1. [...]
```

### Formal write-up

```markdown
# [Title]

## Executive summary
- [Key takeaway 1 with number]
- [Key takeaway 2]
- [Recommendation and the decision needed, with owner and date]

## Method
[Approach, sources and as-of dates, definitions, filters with row counts, time zone, currency]

## Findings
### 1. [Finding as a sentence]
[Evidence, chart, interpretation]

## Limitations and data quality
[What could change the conclusion, and how likely]

## Recommendations and next steps
[Ordered, each with owner and date where known]

## Appendix
[Queries, code, extra tables]
```

Write the executive summary last, from the findings, and check it reads alone. The prose of any write-up goes through `plain-writing`; a document with styles and a cover is `document`.

## Confidence

Give one of three ratings with every non-trivial answer, and say why.

| Rating | When |
|---|---|
| Ready to share | method sound, numbers checked a second way, caveats noted |
| Share with these caveats | correct within stated limits; list them |
| Needs more work | open data problems or untested assumptions; say what is missing |

Wording follows the evidence. "Caused" needs an experiment or a causal design. "Is associated with" is the honest phrase for a correlation. Give ranges instead of false precision; "about 5 percent" is often more honest than "4.73 percent".

## Recommending next steps

End with three to five concrete follow-ups when the data raised them, for example
- the same trend split by the one dimension that moved most,
- a deep dive on the segment that drove the change,
- a data quality fix that would remove the biggest caveat,
- an experiment that would turn a correlation into evidence of cause.

## Common mistakes

- Starting to query before the metric is defined in writing.
- Reporting a number without its comparison, its count or its period.
- Burying the answer under the method.
- A chart title that names the metric ("Revenue by month") instead of the finding ("Revenue grew 23 percent year over year").
- Leaving out the query or code, so nobody can rerun it.
- Presenting sample or placeholder data as if it were real.

## Related

- [validating-an-analysis.md](validating-an-analysis.md) shares confidence rating and caveats. The checks to run before writing up.
- [profiling-and-exploration.md](profiling-and-exploration.md) shares explore data. The first step on unfamiliar data.
- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md) shares trend analysis. Methods for "what is driving the change".
- [metric-frameworks.md](metric-frameworks.md) shares metric definition and kpi. Choosing and defining the metrics being analyzed.
- [../spreadsheet/charts.md](../spreadsheet/charts.md) shares charts. When the answer ships as a workbook.
- [../plain-writing/sentences-and-words.md](../plain-writing/sentences-and-words.md) shares plain sentences. Editing the write-up so a busy reader gets it in one pass.
- [../work-writing/briefings-and-digests.md](../work-writing/briefings-and-digests.md) shares summary for leadership. Sending the finding as an update.
