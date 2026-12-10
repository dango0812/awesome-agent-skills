# Evidence review and codebase exploration

Two read-only research jobs in technical work: finding where something lives in a codebase, and reviewing logs, traces or metrics to explain where cost, latency or errors come from.

Keywords: codebase exploration, code search, find in code, locate, grep, glob, file path, line numbers, evidence review, traces, logs, telemetry, cost analysis, latency, error analysis, cohort comparison, root cause evidence, 코드 탐색, 코드 검색, 코드 위치 찾기, 로그 분석, 트레이스 분석, 비용 분석, 근거 검토

## Locating code

Use this when you start cold in a repository, when the answer spans several files, or when a direct search failed. Skip it when the exact file or symbol is already named; just open it.

1. Cast a wide net in the first round, with several searches at once. Path patterns for likely file names (glob), symbol and string matches (grep), and reading the two or three most promising files. Cover different guesses at the same time instead of probing one file at a time.
2. Follow the evidence for one or two more rounds only if needed. Stop as soon as you can name the relevant places.
3. Cite only line ranges you actually read. Never estimate a range or cite past the end of a file. A precise small range beats a vague large one.

Report as a compact list, one location per line.

```text
src/router/pick.go:42-71  route selection, where a model is chosen
src/router/pick_test.go:18-40  table test covering pick()
```

If nothing relevant turns up, say "no relevant locations found". That honest answer beats a guess. When this runs as a subagent for another agent, return only the list, so the caller's context stays small. See `split-work` for briefing such a helper.

## Reviewing operational evidence

Use this when asked what the data shows about spend, latency, failures, routing or savings in a system that records traces, logs or metrics. Work read-only. Never start, approve, cancel or roll back anything from a review; propose actions instead.

### Rules

1. Keep different kinds of numbers in separate buckets and never add or relabel them. For example, measured cost, estimated or inferred savings, savings verified in a ledger, and the cost of collecting the evidence are four different things.
2. Read metadata first. Spans, timing, model or service names, token or byte counts, status codes and attribution are usually enough. Do not fetch payloads (prompts, request bodies, customer content) unless the user explicitly asks for a payload review.
3. Scope every read to the project or environment in question. Do not widen to the whole organization.
4. An empty result means no current signal. It does not mean zero cost or zero risk.
5. Cite the trace or request IDs and the exact time windows you used. Never claim a cause from an aggregate alone.

### Steps

1. Load context. Which project, which environment, which access. If login or project selection is missing, stop and say what is needed; never guess.
2. Establish the baseline. Pull the overview, cost, quality or score, per-workflow breakdown and any verified figures for the window. For a narrow question, read only what answers it. State the window and how each number is computed before reading direction into it.
3. Test the leading explanation. Search traces in a bounded window with closed filters (workflow, service, model, provider, error code, cache status, status class, cost or latency bounds). Group by workflow to find what drives cost or failures, by model to compare the mix, by session to find retries or loops, or leave ungrouped to find exact traces. Compare a suspect cohort with a control cohort or an earlier window. One expensive trace proves nothing.
4. Inspect a few high-signal traces. Request and span metadata, latency, status, counts, cache state, route. Payloads stay off.
5. Report.

```text
## Evidence review
Scope: [project], [from] to [to]
Measured: [value and how computed]
Verified: [value, kept separate]
Estimated: [range, kept separate]

Findings:
1. [Finding], [aggregate evidence], traces [ids]
2. ...

Unproven:
- [Plausible explanation that still lacks a control, a trace or a test]

Next read-only check:
- [One bounded query]

Possible action:
- [Proposal only]
```

If data is missing, name the missing signal and stop at the strongest statement the data supports. Never turn an estimate into a measured figure, or an experiment result into verified savings.

## Related

- [source-evaluation.md](source-evaluation.md) shares evidence and provenance. The same rules apply to logs as to documents.
- [synthesis-and-confidence.md](synthesis-and-confidence.md) shares confidence. It covers stating what is proven versus plausible.
- [../split-work/agent-roles-and-contracts.md](../split-work/agent-roles-and-contracts.md) shares read-only explorer. It covers helper roles and their output contracts.
- [../data-analysis/validating-an-analysis.md](../data-analysis/validating-an-analysis.md) shares cohort comparison and checks. It covers validating numbers before reporting.
