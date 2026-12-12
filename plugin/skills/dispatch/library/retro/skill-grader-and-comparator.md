# Skill grader and comparator

The judging roles in a skill eval, the grader, the blind comparator, the post-hoc analyst and the benchmark analyst, with their procedures, criteria and the record shapes they read and write.

Keywords: grader, grading, blind comparison, comparator, A/B test, rubric, post-hoc analysis, benchmark analysis, assertions, evidence, claims, non-discriminating assertion, grading.json, benchmark.json, eval schema, LLM judge, 채점, 블라인드 비교, 평가 기준표, 루브릭, 벤치마크 분석, 근거, 평가 스키마

## Roles at a glance

| Role | Input | Output | Question it answers |
|---|---|---|---|
| Grader | one run's transcript and outputs, plus its assertions | pass or fail with evidence per assertion, checked claims, critique of the assertions | did this run do what the assertions require? |
| Blind comparator | two outputs labelled A and B, the task, optional assertions | a winner, rubric scores and reasons | which output is better, without knowing which version made it? |
| Post-hoc analyst | the comparison, both skills and both transcripts | strengths, weaknesses and ranked suggestions | why did the winner win, and how should the loser change? |
| Benchmark analyst | all runs' results | short factual notes | what do the averages hide? |

Give each role to a fresh subagent with only its inputs. A judge that saw the skill being written is not independent.

## Grader

The grader has two jobs, grade the outputs and critique the assertions. A pass on a weak assertion is worse than no assertion, because it creates false confidence.

### Procedure

1. Read the whole transcript. Note the task, the steps taken, the final result and any errors.
2. List and examine the output files themselves. If they are not plain text, use proper inspection tools. Never rely on what the transcript claims was produced.
3. For each assertion, look for evidence in transcript and outputs, decide, and quote or describe the evidence.
4. Pull out the implicit claims the run makes and check them. Factual claims ("the form has 12 fields") against the outputs or other sources. Process claims ("used the fill script") against the transcript. Quality claims ("all fields filled correctly") by judging whether they hold. Flag claims that cannot be checked.
5. If the run left notes about doubts, workarounds or items needing review, read them and carry the relevant ones into the grade. They can reveal problems even when every assertion passes.
6. Critique the assertions, only where there is a clear gap. Raise an assertion that would also pass for an obviously wrong output, such as a file name check with no content check. Raise an important outcome, good or bad, that no assertion covers. Raise an assertion that cannot be checked from the outputs. Keep the bar high, aiming for what the eval's author would call a good catch.
7. Copy in the run's tool-use counts and timing if they exist.
8. Write the grading record next to the run's outputs.

### Criteria

Pass only when the evidence clearly shows the assertion is true and reflects real completion, not surface compliance. The file exists and holds the right content, not only the right name.

Fail when there is no evidence, the evidence contradicts it, it cannot be checked, the evidence is superficial, or the output meets it by coincidence rather than by doing the work.

When unsure, fail. The burden of proof is on the assertion. No partial credit. Apply the same standard to every assertion, and make each failure's reason clear.

## Blind comparator

### Procedure

1. Examine both outputs fully, every relevant file if they are folders.
2. Read the task and decide what it needs, what qualities matter, such as accuracy, completeness or format, and what separates good from poor.
3. Build a rubric with two parts, each criterion scored 1 to 5.

| Part | Criterion | 1 | 3 | 5 |
|---|---|---|---|---|
| Content | Correctness | major errors | minor errors | fully correct |
| Content | Completeness | key parts missing | mostly complete | all present |
| Content | Accuracy | significant inaccuracies | minor ones | accurate throughout |
| Structure | Organisation | disorganised | reasonable | clear and logical |
| Structure | Formatting | broken or inconsistent | mostly consistent | polished |
| Structure | Usability | hard to use | usable with effort | easy to use |

Adapt the criteria to the task. A filled form might use field alignment, legibility and data placement. A document might use section structure, heading levels and flow. A data output might use schema correctness, types and completeness.

4. Score each output. The content score and the structure score are the means of their criteria. The overall score is the mean of the two, scaled to 1 to 10 (so multiply by two).
5. If assertions were given, check both outputs against them and count pass rates. Use these as secondary evidence only.
6. Decide in this order. Overall rubric score first, assertion pass rate second, a tie only when truly equal. Ties should be rare. If both fail, pick the one that fails less badly. If both are excellent, pick the marginally better one.
7. Write the result.

Stay blind. Do not try to guess which version made which output. Judge correctness and completeness over style preference, and cite specific examples for each strength and weakness.

For any comparison, randomise which version is A and which is B on each case, and keep the mapping where the judge cannot see it.

## Post-hoc analyst

Runs after a blind comparison to turn a verdict into changes.

1. Read the comparison, its winner, reasons and scores.
2. Read both skills and their key references. Note differences in clarity, scripts and tools, examples and edge-case handling.
3. Read both transcripts. How closely did each follow its skill? Which tools did each use? Where did the loser drift? Any errors and recoveries?
4. Score instruction following 1 to 10 for each, with specific issues, such as skipped template, own approach instead of step 3, missed the validate step.
5. Name what made the winner better and what held the loser back, quoting skills and transcripts.
6. Write suggestions for the losing skill, ranked by impact, each with a category and expected effect.

| Category | Covers |
|---|---|
| instructions | the prose steps |
| tools | scripts, templates, utilities to add or change |
| examples | input and output examples |
| error_handling | what to do when something fails |
| structure | how the content is organised |
| references | docs or resources to add |

Priority high means it would probably have changed the result. Medium improves quality without flipping the result. Low is marginal.

Ask of each weakness whether it actually caused the worse output or was incidental, and whether the fix would help on other cases too. Stay with what happened, without editorial comment.

## Benchmark analyst

Looks across all runs for patterns the summary numbers hide. It reports observations only. It does not suggest skill changes, judge quality subjectively, guess at causes without evidence, or repeat the summary numbers.

For each assertion across runs, check which pattern it follows.

- Passes in both configurations always. It may not measure the skill's value.
- Fails in both always. It may be broken or beyond the model.
- Passes with the skill and fails without. The skill clearly helps here.
- Fails with the skill and passes without. The skill may be hurting.
- Varies widely. A flaky assertion or a non-deterministic task.

Across cases, look for kinds of case that are consistently harder, cases with high spread, and surprises. Across time, tokens and tool calls, look for a large cost added by the skill, wide spread, and outlier runs that skew the means.

Write each note as one specific, data-grounded sentence.

```json
[
  "Assertion 'output is a PDF' passes in every run of both configurations, so it does not separate them",
  "Case 3 varies widely, 50 percent plus or minus 40, and run 2 failed in a way the others did not",
  "Runs without the skill fail every table extraction assertion",
  "The skill adds about 13 seconds per run and raises the pass rate by 50 points"
]
```

## Record shapes

Field names matter when another tool reads the files. Keep them stable across rounds. These are the shapes one eval loop uses. Adopt them unless your tooling needs others.

### Eval set, kept with the skill

```json
{
  "skill_name": "example-skill",
  "evals": [
    { "id": 1, "prompt": "task text", "expected_output": "what good looks like",
      "files": ["evals/files/sample1.pdf"], "expectations": ["The output includes X"] }
  ]
}
```

### Grading, one per run

```json
{
  "expectations": [
    { "text": "The output names John Smith as the contact", "passed": true,
      "evidence": "Transcript step 3 lists John Smith with the phone from the input" }
  ],
  "summary": { "passed": 2, "failed": 1, "total": 3, "pass_rate": 0.67 },
  "execution_metrics": { "tool_calls": { "Read": 5, "Bash": 8 }, "total_tool_calls": 13,
    "total_steps": 6, "errors_encountered": 0, "output_chars": 12450, "transcript_chars": 3200 },
  "timing": { "executor_duration_seconds": 165.0, "grader_duration_seconds": 26.0, "total_duration_seconds": 191.0 },
  "claims": [ { "claim": "The form has 12 fields", "type": "factual", "verified": true, "evidence": "12 fields in the field list" } ],
  "user_notes_summary": { "uncertainties": [], "needs_review": [], "workarounds": [] },
  "eval_feedback": { "suggestions": [ { "assertion": "The output names John Smith", "reason": "A made-up document naming him would also pass" } ],
    "overall": "Checks presence, not correctness" }
}
```

Each expectation uses exactly `text`, `passed` and `evidence`. A viewer built for this shape shows nothing if they are renamed. `eval_feedback` appears only when there is something worth raising.

### Run metrics, written by the run

`tool_calls` per tool, `total_tool_calls`, `total_steps`, `files_created`, `errors_encountered`, `output_chars` (a rough stand-in for output tokens) and `transcript_chars`.

### Timing, one per run

`total_tokens`, `duration_ms` and `total_duration_seconds`, captured as the run ends, plus start, end and duration for the run and for grading when known.

### Benchmark

```json
{
  "metadata": { "skill_name": "pdf", "executor_model": "the model id used", "timestamp": "2026-01-15T10:30:00Z",
    "evals_run": [1, 2, 3], "runs_per_configuration": 3 },
  "runs": [
    { "eval_id": 1, "eval_name": "fill-tax-form", "configuration": "with_skill", "run_number": 1,
      "result": { "pass_rate": 0.85, "passed": 6, "failed": 1, "total": 7, "time_seconds": 42.5, "tokens": 3800, "tool_calls": 18, "errors": 0 },
      "expectations": [], "notes": [] }
  ],
  "run_summary": {
    "with_skill": { "pass_rate": { "mean": 0.85, "stddev": 0.05, "min": 0.8, "max": 0.9 } },
    "without_skill": { "pass_rate": { "mean": 0.35, "stddev": 0.08, "min": 0.28, "max": 0.45 } },
    "delta": { "pass_rate": "+0.50" }
  },
  "notes": []
}
```

`configuration` is exactly `with_skill` or `without_skill` (or the old-version label you chose), and the numbers sit inside `result`, not at the top of the run. Each summary entry also carries `time_seconds` and `tokens` with the same four statistics.

### Comparison

`winner` (A, B or TIE), `reasoning`, `rubric` per side with the six criterion scores, `content_score`, `structure_score` and `overall_score`, `output_quality` per side with `score`, `strengths` and `weaknesses`, and `expectation_results` per side only when assertions were given.

### Analysis

`comparison_summary` (winner, both skill paths, the comparator's reasoning in brief), `winner_strengths`, `loser_weaknesses`, `instruction_following` per side with `score` and `issues`, `improvement_suggestions` with `priority`, `category`, `suggestion` and `expected_impact`, and `transcript_insights` with each side's execution pattern in a line.

### Version history, when improving across rounds

```json
{ "skill_name": "pdf", "current_best": "v2",
  "iterations": [
    { "version": "v0", "parent": null, "expectation_pass_rate": 0.65, "grading_result": "baseline", "is_current_best": false },
    { "version": "v2", "parent": "v1", "expectation_pass_rate": 0.85, "grading_result": "won", "is_current_best": true } ] }
```

`grading_result` is one of baseline, won, lost or tie.

## Related

- [skill-eval-loop.md](skill-eval-loop.md), eval loop, benchmark. Where each role is called.
- [skill-testing-with-subagents.md](skill-testing-with-subagents.md), subagent, fresh context. Keeping judges independent.
- [../experiment-loop.md](../experiment-loop.md), grader, eval design. Never edit the grader during a run, and measuring against noise.
- [../code-review.md](../code-review.md), evidence, severity. The same evidence-first stance for reviewing code.
- [../verify-work.md](../verify-work.md), evidence, claims. Checking claims against artifacts, not reports.
- [../experiment-loop/eval-grader-integrity.md](../experiment-loop/eval-grader-integrity.md), grader, model judge. Proving the judge can tell good from bad.
- [measuring-a-skill-change.md](measuring-a-skill-change.md), non-discriminating checks, placebo arm. Which checks to count and which arms to run.
