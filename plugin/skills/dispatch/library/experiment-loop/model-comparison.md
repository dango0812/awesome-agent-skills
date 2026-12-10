# Comparing AI models on the same task

How to run one prompt or skill through several AI models and compare speed, cost and output quality fairly, without leaking data or spending by surprise.

Keywords: model comparison, compare models, cross model benchmark, which model should I use, llm benchmark, claude vs gpt vs gemini, latency, token cost, output quality, llm judge, quality score, provider, api key, dry run, model drift, saved benchmark, 모델 비교, 모델 선택, 어떤 모델, LLM 벤치마크, 응답 속도, 토큰 비용, 품질 평가, 모델 성능 비교

## When to use this, and when to use a full eval

This is a quick, informal comparison. One prompt or one task, two or three models, a table of speed, cost and an optional quality score. It answers "which model feels best for this job" and catches drift when a provider updates a model.

When the result will be published, decides a large spend, or ships a cut, use a preregistered eval instead (see `eval-preregistration.md`). One prompt is a single sample. It can show a big difference, not a small one.

## Step 1. Choose the task

| Option | Value |
|---|---|
| A real skill or task file from the project | Best. It exercises tool use and multi step behavior, not only raw text generation |
| An inline prompt | Good for a narrow question |
| A prompt file on disk | Same, and easy to rerun |

Write the prompt into a file with your file writing tool, exactly as it should appear. Never paste prompt text into a shell command, heredoc or quoted argument, because quotes, `$` and backticks in it can break the command or run code. Use a file path without quotes, `$`, backticks or backslashes. If a path has them, copy the file to a safe path first. Keep temporary prompt files in a private folder ignored by git, for example listed in `.git/info/exclude`.

## Step 2. Check which providers can run, before spending

Do a dry run that only checks availability and credentials. Show which providers are ready and which are not, with how to fix each (sign in to the provider's CLI, or set its API key variable).

- If no provider is ready, stop. A benchmark with no models produces nothing.
- An unready provider is skipped. It does not abort the others.
- If a provider routes through a third party (a model router or aggregator), say before including it that the prompt and any files the model reads are sent to that third party and the model vendor.
- Never read or print the credentials themselves. Check only whether a variable is set.

## Step 3. Choose the models

- Default to every ready provider. More models give a richer comparison.
- Only one model gives no comparison. Say so.
- Never hardcode model names in the run. Take them from the owner's choice or the project's model policy, because names change and old ones retire.

## Step 4. Decide on a quality judge

A judge model scores each output, for example 0 to 10. It costs money on every run, so it is opt in, never added by default. Recommend it when quality matters more than speed and cost.

- The judge should come from a different model family than the models it grades, or it may favor its own family.
- Give the judge anonymized outputs (A, B, C), not model names.
- One judge score on one prompt is a hint. For a decision, calibrate the judge against human labels (see `eval-grader-integrity.md`).
- When a judge or helper agent is started, set its model and reasoning effort explicitly. Left unset, it may inherit the parent's highest setting and cost several times more.

## Step 5. Run

Run each model on the same input with the same tools and limits. Expect anything from half a minute to several minutes per provider. Stream progress if you can. Show the cost per provider in the results table, so the owner sees it before the next run.

## Step 6. Read the results

Summarize four things.

- **Fastest.** Lowest latency.
- **Cheapest.** Lowest cost.
- **Highest quality.** Highest judge score, if a judge ran.
- **Best overall.** With a judge, weight by quality. Without one, state the trade-off the owner has to make.

Call out every provider error (authentication, timeout, rate limit) with the fix. An error is not a slow result.

Same caveats as any benchmark (see `vet-the-number.md`). Latency varies with load and region, so one run per model is a ballpark. Run several times and give the median before claiming one model is faster.

## Step 7. Save for later

Save the results as JSON with a dated name, such as `benchmarks/2026-12-09-release-notes-skill.json`. Providers update models, so a saved run is the baseline that catches a quality regression later. Print the path so the next run can be diffed against it.

## Related

- [eval-preregistration.md](eval-preregistration.md), shared keyword llm benchmark, the formal version for decisions and publication.
- [eval-grader-integrity.md](eval-grader-integrity.md), shared keyword llm judge, checking a judge before trusting it.
- [eval-pilot-and-spend.md](eval-pilot-and-spend.md), shared keyword token cost, pricing runs before spending.
- [../split-work/cost-and-models.md](../split-work/cost-and-models.md), shared keyword model selection, picking the cheapest model that can do each role.
- [../retro/skill-eval-loop.md](../retro/skill-eval-loop.md), shared keyword benchmark, comparing runs with and without a skill.
