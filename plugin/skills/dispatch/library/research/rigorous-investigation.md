# Rigorous investigation for high-stakes questions

The heavy method for when a wrong answer costs more than the effort: hypotheses, a written plan, parallel search, triangulation, an adversarial pass and a saved research folder that can be refreshed later.

Keywords: deep research, rigorous research, investigation, due diligence, hypothesis testing, triangulation, research plan, adversarial review, steelman, research folder, source files, refresh, update research, delta, 심층 조사, 심층 리서치, 가설 검증, 교차 검증, 조사 계획, 실사

## When to use it

- The answer feeds a strategy, a business plan, an irreversible decision, or something published.
- Comparing several institutions, products, methods or markets where the reasoning must hold up.
- Testing a hypothesis or a decision against outside data.
- Mapping how something works or what a field looks like, across a connected set of questions.

For a quick fact, answer directly. For a low-risk overview, run the standard pass in `framing-and-depth.md`. Say in the report which depth you used.

## The phases

| Phase | Do | Output |
| --- | --- | --- |
| 1. Reframe | Rewrite the question around the decision. Commit to two to four falsifiable hypotheses | Top of `plan.md` |
| 2. Genre | Pick the deliverable kind. Question and answer, explainer, decision, landscape, validation, or custom | `plan.md` |
| 3. Plan | Scope, structure of the final document, sourcing strategy per sub-topic, opposition queries, risk register, stop criteria | `plan.md` |
| 4. Capability check | List the search tools, data sources and APIs actually available. Map each sub-topic to a source, with a fallback (plain web pages) where a tool is missing | `plan.md` |
| 5. Search in rounds | Fan out searches in parallel, fetch, deduplicate, save each source to its own file. Re-plan between rounds | `sources/` |
| 6. Score and triangulate | Rate each source on credibility, recency and bias. Require at least three independent sources of different types per thesis | `sources.csv` |
| 7. Synthesize and attack | Build the document from the plan, run the adversarial pass, confirm or refute each hypothesis | Dated report |
| 8. Verify | Check citations against the saved quotes | Corrections |
| 9. Refresh targets | List what to watch for updates | `refresh_targets.md` |

For a shallow run, do phases 1, 3, 5, 6 and 7 inline without the folder. For medium and deep runs, do all of them and save the folder.

## The plan file

```markdown
# Plan: [question]
Date: [YYYY-MM-DD]. Depth: [medium or deep].

## Decision this feeds
[One sentence.]

## Hypotheses
1. [Falsifiable statement]. Would be refuted by: [evidence].
2. ...

## Scope
In: [...]. Out: [...].

## Deliverable
Genre: [decision, landscape, ...]. Sections: [list].

## Sourcing strategy
| Sub-topic | Sources to use | Fallback |
| --- | --- | --- |

## Opposition queries
- [Searches meant to find evidence against each hypothesis]

## Risk register
- [What could make this wrong: stale data, vendor bias, one dominant source, translation]

## Stop criteria
- [For example: every thesis triangulated or flagged, two rounds with no new source types]

## Changelog
- [Date]: [what changed in the plan and why]
```

## Search in rounds

- Launch searches for independent sub-topics at the same time, as parallel subagents when the environment allows. Give cheap, fast models the broad sweeps and stronger models the reasoning-heavy sub-topics and the final synthesis. See `split-work` for briefing them.
- Save each useful source to `sources/NN_slug.md` with its metadata, verbatim quotes with locations, and its scores. One source per file, so findings stay searchable and reusable.
- An empty fetch gives an empty claim. Never invent a URL or a quote to fill a gap.
- After each round, re-read the plan. Add sub-topics the round revealed, drop dead ends, and note it in the changelog.

Source file shape.

```markdown
# [NN] [Source title]
Link: [URL or DOI]. Publisher: [...]. Author: [... or not stated]. Date: [... or not stated].
Type: [primary, academic, industry, discussion]. Retrieved: [YYYY-MM-DD].
Scores: credibility [high, medium, low], recency [...], bias [...].

## Quotes
> "[Verbatim quote]" ([page or section])

## Supports or refutes
- [Hypothesis or thesis number]: [how]
```

`sources.csv` columns: id, title, link, type, date, credibility, recency, bias, theses supported.

## Triangulate

Every thesis needs at least three independent sources of at least two different types (primary records, academic work, industry reports, practitioner discussion). Fewer, or all of one type, and the thesis is marked "insufficient evidence" with what would settle it. Two pages from one company are one source. Ten articles quoting one survey are one source.

## Adversarial pass

Required for medium and deep runs. Use the strongest reasoning model available.

1. What evidence would prove each thesis wrong, and did the opposition queries look for it?
2. What is the strongest case against the conclusion? Write it as its best advocate would (steelman it).
3. Which thesis rests on the weakest or least independent sources?
4. What was not searched, and could it change the answer?

Then mark each hypothesis confirmed, refuted or under-determined, citing the source files.

## The research folder

```text
<research-root>/<slug>/
  plan.md                 scope, sourcing strategy, risk register, changelog
  sources.csv             index of every source with scores
  sources/01_<slug>.md    one file per source, metadata and verbatim quotes
  findings/F1_<short>.md  atomic, reusable theses (larger investigations)
  refresh_targets.md      what to watch on the next update
  diffs/YYYY-MM-DD_delta.md   what changed in an update run
  YYYY-MM-DD_<genre>.md   the final document
```

Put `<research-root>` where the project keeps research or docs. If there is no convention, use `docs/research/` and say so. Always write to files; the reuse value is in the folder, not the chat.

Finding file shape. One thesis in one sentence, its status (supported, contested, insufficient evidence), the source ids behind it, and the date last checked.

## Refresh later

`refresh_targets.md` lists the entities, numbers and hypotheses most likely to change, each with where to recheck and how often.

```markdown
| Target | Current value | Source id | Recheck where | Recheck when |
| --- | --- | --- | --- | --- |
| [Price of plan X] | [value, as of date] | 07 | [pricing page] | Monthly |
| [Hypothesis 2] | Supported | 03, 09, 12 | [new filings] | Quarterly |
```

On an update request, do not rerun the whole investigation. Recheck the targets, search for new entrants and new counter-evidence, and write a delta file listing new sources, changed values, hypotheses whose status moved, and anything that triggered a new adversarial check. Then update the report and the changelog.

## Stop

Done when the report is written, every thesis is triangulated or flagged, the adversarial pass is recorded, and the refresh targets are saved. Also stop when the stop criteria in the plan are met or the user calls it.

## Mistakes to avoid

- Skipping the existing-work check and re-researching something the project already has.
- Skipping the reframe because the request seemed clear.
- Building conclusions on a thin corpus or on sources of one type.
- Skipping the adversarial pass.
- Running subagents one after another when they could run at once.
- Collapsing all sources into one file.
- Using the heaviest model for every sweep.

## Related

- [framing-and-depth.md](framing-and-depth.md) shares hypothesis and depth. It decides when to escalate to this method.
- [source-evaluation.md](source-evaluation.md) shares triangulation and bias. It holds the scoring scales.
- [synthesis-and-confidence.md](synthesis-and-confidence.md) shares adversarial review. It has the same four questions in short form.
- [brief-templates.md](brief-templates.md) shares the full report. Use its template for the final document.
- [../split-work/orchestration-patterns.md](../split-work/orchestration-patterns.md) shares parallel subagents. It covers fan-out patterns.
- [../split-work/cost-and-models.md](../split-work/cost-and-models.md) shares model choice. It covers matching models to subtasks.
